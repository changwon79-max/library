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
SERIES = sys.argv[1] if len(sys.argv) == 2 and sys.argv[1] in ("e", "g") else ""   # python3 tools/build_storybooks.py e|g -> only that series, into books/storybooks-<e|g>.js
ONLY_E = bool(SERIES)
OUT_JS = os.path.join(ROOT, "books", "storybooks-%s.js" % SERIES if SERIES else "books/storybooks.js")
COVERS = os.path.join(ROOT, "books", "covers")
LEVELS = ["starter", "easy", "middle1", "middle2"]
MAX_W, MAX_H = 0.28, 0.40          # an actor fits inside this share of the background (width, height)
COVER_W = 520

def design_done(folder):
    """A story is on the app's shelf once the story reader (stories/reader/) can play it:
    code/data.json exists (made by stories/reader/tools/convert.py) and the pictures are there.
    Opening the book in the app opens stories/reader/ at that story (v1.4.0)."""
    design = os.path.join(STORIES, folder, "design")
    return (os.path.exists(os.path.join(STORIES, folder, "code", "data.json"))
            and bool(glob.glob(os.path.join(design, "*.webp"))))

def folders(span=None):
    out = []
    for d in sorted(os.listdir(STORIES)):
        m = re.match(r"([%s])(\d\d)-" % SERIES if ONLY_E else r"([abcd])(\d\d)-", d)   # a = Aesop's Fables, b = Talmud, c = African folk tales, d = Everyday (Akello)
        if not m:
            continue
        n = int(m.group(2))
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
        cue_lines = re.findall(r"(?m)^  - (c\d+): (.+)$", block)
        cam = re.search(r"- 카메라: (.+)", block)
        scenes[sid] = {"title": title, "bg": bg.group(1) if bg else "bg-01", "actors": actors,
                       "cue_lines": cue_lines, "cam_line": cam.group(1) if cam else "", "links": parse_links(block)}
    return scenes

def split_cue_target(text, names):
    """'country mouse eat' -> ('country mouse', 'eat'); the actor is the longest known name the text starts with."""
    for n in sorted(names, key=len, reverse=True):
        if text == n or text.startswith(n + " "):
            return n, text[len(n):].strip()
    return None, text

def parse_cue(text, names):
    """One '연출' line of the guide -> a cue dict, or None for something we cannot play (reported by the caller)."""
    text = text.strip()
    m = re.match(r"enter (.+?) from (left|right|top|bottom|fade|pop)(?:, pose (\S+))?$", text)
    if m:   # no pose given: the actor keeps the pose it has in the scene's cast
        return {"t": "enter", "a": m.group(1), "from": m.group(2), "pose": m.group(3) or ""}
    m = re.match(r"move (.+?) to \[([\d.]+), ?([\d.]+)\](?:, pose (\S+))?$", text)
    if m:
        return {"t": "move", "a": m.group(1), "x": float(m.group(2)), "y": float(m.group(3)), "pose": m.group(4) or ""}
    m = re.match(r"exit (.+?) to (left|right|top|bottom|fade)$", text)
    if m:
        return {"t": "exit", "a": m.group(1), "to": m.group(2)}
    m = re.match(r"fx (.+)$", text)
    if m:
        return {"t": "fx", "text": m.group(1).strip()}
    m = re.match(r"(pose|react|emphasise|idle) (.+)$", text)
    if m:
        a, rest = split_cue_target(m.group(2), names)
        if a is None:
            return {"t": m.group(1), "a": None, "pose": m.group(2).split()[-1] if m.group(2).split() else ""}
        return {"t": m.group(1), "a": a, "pose": rest}
    return None

def parse_camera(text):
    m = re.match(r"(k\d+) (zoom-in|zoom-out) (.+?) ([\d.]+)x → ([\d.]+)x (\d+)ms$", text.strip())
    if m:
        return m.group(1), {"t": "cam", "kind": m.group(2), "a": m.group(3), "from": float(m.group(4)), "to": float(m.group(5)), "ms": int(m.group(6))}
    m = re.match(r"(k\d+) pan (right|left|up|down) ([\d.]+)$", text.strip())
    if m:
        return m.group(1), {"t": "cam", "kind": "pan", "dir": m.group(2), "d": float(m.group(3))}
    m = re.match(r"(k\d+) focus (.+)$", text.strip())
    if m:
        return m.group(1), {"t": "cam", "kind": "focus", "a": m.group(2)}
    return None, None

def parse_links(block):
    """Which cues each sentence of each reading level fires (guide: 문장 / Starter·Easy·Int2 연결)."""
    links = {}
    int1 = {}
    for m in re.finditer(r'(?m)^\s+(\d+)\. ".*" — (.+)$', block):
        int1[int(m.group(1))] = [c.strip() for c in m.group(2).split(",")]
    links["middle1"] = [int1[i] for i in sorted(int1)]
    for key, label in (("starter", "Starter"), ("easy", "Easy"), ("middle2", "Int2")):
        m = re.search(r"- " + label + r" 연결: (.+)", block)
        row = {}
        if m:
            for part in m.group(1).split("·"):
                q = re.match(r"\s*(\d+)→(.+)$", part)
                if q:
                    row[int(q.group(1))] = [c.strip() for c in q.group(2).split(",")]
        links[key] = [row[i] for i in sorted(row)]
    return links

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
    only_e = ONLY_E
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
            names = [a["name"] for a in g["actors"]]
            # cues (c1, c2 ...) and camera moves (k1 ...)
            cues = {}
            for cid, line in g["cue_lines"]:
                c = parse_cue(line, names)
                if c is None:
                    problems.append(f"{d} {sc['id']} {cid}: cannot read cue '{line}'"); continue
                cues[cid] = c
            if g["cam_line"]:
                for part in g["cam_line"].split(";"):
                    kid, kc = parse_camera(part)
                    if kc:
                        cues[kid] = kc
                    elif part.strip():
                        problems.append(f"{d} {sc['id']}: cannot read camera '{part.strip()}'")
            # who is on stage and every pose picture each one needs here
            wanted = {a["name"]: {a["pose"]} for a in g["actors"]}
            for c in cues.values():
                if c.get("a") in wanted and c.get("pose"):
                    wanted[c["a"]].add(c["pose"])
            cast = []
            for a in g["actors"]:
                poses = {}
                for pose in sorted(wanted[a["name"]]):
                    fn = actor_file(a["name"], pose)
                    if not os.path.exists(os.path.join(design, fn)):
                        if pose == a["pose"]:
                            problems.append(f"{d} {sc['id']}: missing {fn}")
                        continue                      # a pose with no picture: the player keeps the picture it has
                    wp, hp, bw, bh = fit_percent(design, g["bg"], fn)
                    poses[pose] = {"img": fn, "w": wp, "h": hp}
                if a["pose"] in poses:
                    cast.append({"id": a["name"], "x": a["x"], "y": a["y"], "pose": a["pose"], "poses": poses})
            ids = {c["id"] for c in cast}
            skipped = sum(1 for c in cues.values() if c.get("a") and c["a"] not in ids)
            cues = {k: c for k, c in cues.items() if not c.get("a") or c["a"] in ids}
            # sentences -> cues, per reading level (the guide numbers sentences from 1)
            links = {}
            for lv in LEVELS:
                n = len(sc["sentences"].get(lv, []))
                row = [[x for x in l if x in cues] for l in g["links"].get(lv, [])]
                if len(row) != n:
                    problems.append(f"{d} {sc['id']} {lv}: {n} sentences but {len(row)} cue links")
                    row = (row + [[] for _ in range(n)])[:n]
                links[lv] = row
                if not sc["sentences"].get(lv):
                    problems.append(f"{d} {sc['id']}: no {lv} sentences")
            bw, bh = Image.open(os.path.join(design, g["bg"] + ".webp")).size
            scenes.append({"id": sc["id"], "title": g["title"], "bg": g["bg"] + ".webp", "ar": f"{bw}/{bh}", "alt": sc.get("background", ""),
                           "cast": cast, "cues": cues, "links": links,
                           "text": {lv: sc["sentences"].get(lv, []) for lv in LEVELS}, "_skipped": skipped,
                           "actors": [{"name": c["id"], "pose": c["pose"], "x": c["x"], "y": c["y"]} for c in cast]})
        mm = re.match(r"([abcdeg])(\d\d)", d)
        letter, num = mm.group(1), mm.group(2)
        sid = "sb-" + letter + num
        # the cover is the scene with the most characters in it (the earliest one if several tie)
        pool = scenes[:5] if letter == "g" else scenes   # G: s6 (find) and s7 (Cheer) are full of floating props, so take a story scene
        best = max(pool, key=lambda sc: (len(sc["actors"]), -scenes.index(sc)))
        cover = paint(design, guide[best["id"]], COVER_W)
        cover.save(os.path.join(COVERS, sid + ".webp"), "WEBP", quality=72, method=6)
        books.append({"id": sid, "folder": d, "reader": "stories/reader/index.html#story=" + d + "&from=app", "no": letter.upper() + num, "collection": {"a": "aesop", "b": "talmud", "c": "african", "d": "everyday", "e": "gospel", "g": "alphabet"}[letter], "title": story["title"], "moral": story["moral"], "cast": story.get("actors", []),
                      "words": story.get("targetWords", {}), "scenes": scenes})
    skipped = sum(sc.pop("_skipped", 0) for b in books for sc in b["scenes"])
    for b in books:
        for sc in b["scenes"]:
            sc.pop("actors", None)
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("/* Generated by tools/build_storybooks.py from stories/ — do not edit by hand. */\n")
        f.write("window.AMEN = window.AMEN || {};\nAMEN.STORYBOOKS = " + ("(AMEN.STORYBOOKS || []).concat(" if ONLY_E else ""))
        json.dump(books, f, ensure_ascii=False, separators=(",", ":"))
        f.write(");\n" if ONLY_E else ";\n")
    print(len(books), "storybooks;", sum(len(b["scenes"]) for b in books), "scenes;", os.path.getsize(OUT_JS) // 1024, "KB js")
    for p in problems:
        print("PROBLEM:", p)
    print("cues for things that have no picture (left out):", skipped)
    print("problems:", len(problems))

if __name__ == "__main__":
    main()
