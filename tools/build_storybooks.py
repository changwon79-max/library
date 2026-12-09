#!/usr/bin/env python3
"""Build the app's storybook data from the stories/ work area.

Reads, for each Aesop story whose design stage is finished (design/design.md and the
pictures exist), or for a range given as two numbers, e.g.  python3 tools/build_storybooks.py 1 19:
  stories/<folder>/manuscript.json   -> title, moral, sentences per reading level
  stories/<folder>/guide.md          -> which background and which actors (pose, position) each scene uses
  stories/<folder>/design/*.webp     -> the pictures

Writes:
  books/storybooks.js                -> window.AMEN.STORYBOOKS (loaded by index.html)
  books/covers/<id>.webp             -> a small cover picture (the scene with the most characters, painted together)

Nothing in stories/ is changed. Run from the repository root:  python3 tools/build_storybooks.py
"""
import json, re, sys, glob, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORIES = os.path.join(ROOT, "stories")
OUT_JS = os.path.join(ROOT, "books", "storybooks.js")
COVERS = os.path.join(ROOT, "books", "covers")
LEVELS = ["starter", "easy", "middle1", "middle2"]
MAX_W, MAX_H = 0.28, 0.40          # an actor fits inside this share of the background (width, height)
COVER_W = 520

def design_done(folder):
    """A story is connected once its design stage is finished: design/design.md exists (the designer
    writes it last, see stories/WORKLOG.md) and the pictures are there."""
    design = os.path.join(STORIES, folder, "design")
    return os.path.exists(os.path.join(design, "design.md")) and bool(glob.glob(os.path.join(design, "*.webp")))

def folders(span=None):
    out = []
    for d in sorted(os.listdir(STORIES)):
        m = re.match(r"a(\d\d)-", d)
        if not m:
            continue
        n = int(m.group(1))
        if span:
            if span[0] <= n <= span[1]:
                out.append(d)
        elif design_done(d):
            out.append(d)
    return out

def parse_guide(path):
    text = open(path, encoding="utf-8").read()
    scenes = {}
    for block in re.split(r"(?m)^## ", text)[1:]:
        m = re.match(r"(s\d+) — (.*)", block)
        if not m:
            continue
        sid, title = m.group(1), m.group(2).strip()
        bg = re.search(r"- 배경: (bg-\d+)", block)
        cast = re.search(r"- 등장: (.*)", block)
        actors = []
        if cast:
            for part in cast.group(1).split(";"):
                a = re.match(r"\s*(.+?) ([\w-]+) \[([\d.]+), ?([\d.]+)\]\s*$", part)
                if a:
                    actors.append({"name": a.group(1).strip(), "pose": a.group(2),
                                   "x": float(a.group(3)), "y": float(a.group(4))})
        scenes[sid] = {"title": title, "bg": bg.group(1) if bg else "bg-01", "actors": actors}
    return scenes

def actor_file(name, pose):
    return name.replace(" ", "-") + "_" + pose + ".webp"

def fit_percent(design_dir, scene_bg, file):
    """Display size of an actor as a share (%) of the background's width and height."""
    bw, bh = Image.open(os.path.join(design_dir, scene_bg + ".webp")).size
    w, h = Image.open(os.path.join(design_dir, file)).size
    s = min(MAX_W * bw / w, MAX_H * bh / h)
    return round(w * s / bw * 100, 2), round(h * s / bh * 100, 2), bw, bh

def fit(sprite, bg_size):
    w, h = sprite.size
    bw, bh = bg_size
    s = min(MAX_W * bw / w, MAX_H * bh / h)
    return max(1, round(w * s)), max(1, round(h * s))

def paint(design_dir, scene, size_w):
    bg = Image.open(os.path.join(design_dir, scene["bg"] + ".webp")).convert("RGB")
    k = size_w / bg.width
    bg = bg.resize((size_w, round(bg.height * k)), Image.LANCZOS).convert("RGBA")
    for a in scene["actors"]:
        f = os.path.join(design_dir, actor_file(a["name"], a["pose"]))
        if not os.path.exists(f):
            continue
        sp = Image.open(f).convert("RGBA")
        w, h = fit(sp, bg.size)
        sp = sp.resize((w, h), Image.LANCZOS)
        bg.alpha_composite(sp, (round(a["x"] * bg.width - w / 2), round(a["y"] * bg.height - h / 2)))
    return bg.convert("RGB")

def main():
    span = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) == 3 else None
    books, problems = [], []
    os.makedirs(COVERS, exist_ok=True)
    for d in folders(span):
        story = json.load(open(os.path.join(STORIES, d, "manuscript.json"), encoding="utf-8"))["story"]
        guide = parse_guide(os.path.join(STORIES, d, "guide.md"))
        design = os.path.join(STORIES, d, "design")
        scenes = []
        for sc in story["scenes"]:
            g = guide.get(sc["id"])
            if not g:
                problems.append(f"{d} {sc['id']}: not in guide.md"); continue
            if not os.path.exists(os.path.join(design, g["bg"] + ".webp")):
                problems.append(f"{d} {sc['id']}: missing {g['bg']}.webp")
            actors = []
            for a in g["actors"]:
                fn = actor_file(a["name"], a["pose"])
                if not os.path.exists(os.path.join(design, fn)):
                    problems.append(f"{d} {sc['id']}: missing {fn}"); continue
                wp, hp, bw, bh = fit_percent(design, g["bg"], fn)
                actors.append({"img": fn, "x": a["x"], "y": a["y"], "w": wp, "h": hp, "name": a["name"]})
            for lv in LEVELS:
                if not sc["sentences"].get(lv):
                    problems.append(f"{d} {sc['id']}: no {lv} sentences")
            bw, bh = Image.open(os.path.join(design, g["bg"] + ".webp")).size
            scenes.append({"id": sc["id"], "title": g["title"], "bg": g["bg"] + ".webp", "ar": f"{bw}/{bh}", "alt": sc.get("background", ""),
                           "actors": actors, "text": {lv: sc["sentences"].get(lv, []) for lv in LEVELS}})
        num = re.match(r"a(\d\d)", d).group(1)
        sid = "sb-a" + num
        # the cover is the scene with the most characters in it (the earliest one if several tie)
        best = max(scenes, key=lambda sc: (len(sc["actors"]), -scenes.index(sc)))
        cover = paint(design, guide[best["id"]], COVER_W)
        cover.save(os.path.join(COVERS, sid + ".webp"), "WEBP", quality=72, method=6)
        books.append({"id": sid, "folder": d, "no": "A" + num, "title": story["title"], "moral": story["moral"], "cast": story.get("actors", []),
                      "words": story.get("targetWords", {}), "scenes": scenes})
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("/* Generated by tools/build_storybooks.py from stories/ — do not edit by hand. */\n")
        f.write("window.AMEN = window.AMEN || {};\nAMEN.STORYBOOKS = ")
        json.dump(books, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")
    print(len(books), "storybooks;", sum(len(b["scenes"]) for b in books), "scenes;", os.path.getsize(OUT_JS) // 1024, "KB js")
    for p in problems:
        print("PROBLEM:", p)
    print("problems:", len(problems))

if __name__ == "__main__":
    main()
