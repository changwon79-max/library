#!/usr/bin/env python3
"""Storybook data compiler.

Reads, for each story folder under stories/ that has manuscript.json, guide.md
and design/ images:

  manuscript.json  -> title, moral, target words, sentences of every level
  guide.md         -> scenes, actor positions, cues, camera, interactions
  design/*.webp    -> actors/poses/backgrounds that really exist

and writes stories/<folder>/code/data.json (structure of Story_Book_Production_Guide
section 8) plus storybook/books.json (the shelf index used by the player).

Nothing is guessed silently: every problem is printed and the story is
skipped (exit code 1) so a broken guide never reaches the player.

Usage:  python3 tools/build-storybook.py            # all stories that are ready
        python3 tools/build-storybook.py a01 a05    # only these folder prefixes
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image  # image sizes, so the player can size actors before they load

ROOT = Path(__file__).resolve().parent.parent
STORIES = ROOT / "stories"
LEVELS = ["starter", "easy", "middle1", "middle2"]
LEVEL_LABEL = {"starter": "Starter", "easy": "Easy", "middle1": "Intermediate 1", "middle2": "Intermediate 2"}
LEVEL_ALIAS = {"Starter": "starter", "Easy": "easy", "Int1": "middle1", "Int2": "middle2"}


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.strip().lower()).strip("-")


class Report:
    def __init__(self, folder):
        self.folder, self.errors, self.notes = folder, [], []

    def err(self, msg):
        self.errors.append(msg)

    def note(self, msg):
        self.notes.append(msg)


def parse_sheet(lines):
    """'## 캐릭터 시트' / '## 사물 시트' blocks -> {actor: {label, kind, poses[]}}"""
    actors = {}
    for ln in lines:
        m = re.match(r"- ([a-z0-9 -]+?) — 외형: (.*?) · 포즈: (.+)$", ln)
        if m:
            actors[slug(m.group(1))] = {"label": m.group(1), "kind": "character",
                                        "poses": [p.strip() for p in m.group(3).split(",")]}
            continue
        m = re.match(r"- ([a-z0-9 -]+?) — 상태: (.+)$", ln)
        if m:
            actors[slug(m.group(1))] = {"label": m.group(1), "kind": "object",
                                        "poses": [p.strip() for p in re.split(r"→|,", m.group(2)) if p.strip()]}
    return actors


def split_sections(text):
    """Split guide.md into {heading: [lines]} keeping order."""
    out, cur = [], None
    for ln in text.splitlines():
        if ln.startswith("## "):
            cur = [ln[3:].strip(), []]
            out.append(cur)
        elif cur is not None:
            cur[1].append(ln.rstrip())
    return out


def known_actor(token_text, actors):
    """Longest actor label that begins the text, e.g. 'country mouse to [..]'."""
    best = None
    for key, a in actors.items():
        lab = a["label"]
        if token_text == lab or token_text.startswith(lab + " "):
            if best is None or len(lab) > len(best[1]):
                best = (key, lab)
    return best


def parse_pos(s):
    m = re.search(r"\[\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\]", s)
    return [float(m.group(1)), float(m.group(2))] if m else None


def parse_cue(body, actors, rep, where):
    """'enter hare from left, pose idle' etc. -> dict."""
    verb, _, rest = body.partition(" ")
    rest = rest.strip()
    if verb == "fx":
        return {"do": "fx", "text": rest}
    hit = known_actor(rest, actors)
    if not hit:
        rep.err(f"{where}: unknown actor in cue '{body}'")
        return None
    key, lab = hit
    tail = rest[len(lab):].strip()
    cue = {"do": verb, "actor": key}
    if verb == "enter":
        m = re.match(r"from (left|right|top|bottom|fade|pop)(?:, pose ([a-z0-9-]+))?$", tail)
        if not m:
            rep.err(f"{where}: cannot read enter cue '{body}'")
            return None
        cue["from"] = m.group(1)
        if m.group(2):
            cue["pose"] = m.group(2)
    elif verb == "exit":
        m = re.match(r"to (left|right|top|bottom|fade)$", tail)
        if not m:
            rep.err(f"{where}: cannot read exit cue '{body}'")
            return None
        cue["to"] = m.group(1)
    elif verb == "move":
        m = re.match(r"to (\[[^\]]+\])(?:, pose ([a-z0-9-]+))?$", tail)
        if not m:
            rep.err(f"{where}: cannot read move cue '{body}'")
            return None
        cue["to"] = parse_pos(m.group(1))
        if m.group(2):
            cue["pose"] = m.group(2)
    elif verb in ("pose", "react", "emphasise"):
        if not re.match(r"^[a-z0-9-]+$", tail):
            rep.err(f"{where}: cannot read {verb} cue '{body}'")
            return None
        cue["pose"] = tail
    else:
        rep.err(f"{where}: unknown cue verb '{verb}'")
        return None
    return cue


def parse_camera(line, actors, rep, where):
    """'k1 zoom-in tortoise 1.0x → 1.3x 1500ms; k2 focus crack 1.2x 1500ms'"""
    cams = {}
    for part in line.split(";"):
        part = part.strip()
        m = re.match(r"(k\d+) pan (left|right|up|down) ([0-9.]+)$", part)
        if m:
            cams[m.group(1)] = {"do": "pan", "dir": m.group(2), "amount": float(m.group(3)), "ms": 2500}
            continue
        m = re.match(r"(k\d+) (zoom-in|zoom-out) (.+?) ([0-9.]+)x → ([0-9.]+)x (\d+)ms$", part)
        if m:
            cams[m.group(1)] = {"do": m.group(2), "focus": slug(m.group(3)), "from": float(m.group(4)),
                                "to": float(m.group(5)), "ms": int(m.group(6))}
            continue
        m = re.match(r"(k\d+) focus (.+?) ([0-9.]+)x (\d+)ms$", part)
        if m:
            cams[m.group(1)] = {"do": "focus", "focus": slug(m.group(2)), "to": float(m.group(3)),
                                "ms": int(m.group(4))}
            continue
        rep.err(f"{where}: cannot read camera '{part}'")
    return cams


def parse_links(line):
    """'Starter 연결: 1→c1 · 2→c2' / '1→c1, c2 · 2→c1' -> {sentenceIndex(1-based): [ids]}"""
    body = line.split(":", 1)[1]
    out = {}
    for part in body.split("·"):
        m = re.match(r"\s*(\d+)\s*→\s*(.+)$", part)
        if m:
            out[int(m.group(1))] = [x.strip() for x in m.group(2).split(",") if x.strip()]
    return out


def parse_scene(title, lines, actors, rep):
    sid = re.match(r"(s\d+)", title).group(1)
    where = f"{rep.folder}/{sid}"
    sc = {"id": sid, "title": title.split("—", 1)[1].strip() if "—" in title else sid,
          "stage": [], "cues": {}, "camera": {}, "sentences": {}}
    int1, links = [], {}
    mode = None
    for ln in lines:
        s = ln.strip()
        if s.startswith("- 배경:"):
            sc["background"] = s.split(":", 1)[1].strip()
        elif s.startswith("- 등장:"):
            for part in s.split(":", 1)[1].split(";"):
                part = part.strip()
                if not part:
                    continue
                pos = parse_pos(part)
                head = re.sub(r"\s*\[.*$", "", part)
                hit = known_actor(head, actors)
                if not hit or not pos:
                    rep.err(f"{where}: cannot read stage entry '{part}'")
                    continue
                key, lab = hit
                sc["stage"].append({"actor": key, "pose": head[len(lab):].strip() or None, "at": pos})
        elif s.startswith("- 카메라:"):
            sc["camera"] = parse_camera(s.split(":", 1)[1].strip(), actors, rep, where)
        elif s.startswith("- 연출:"):
            mode = "cues"
        elif s.startswith("- 문장"):
            mode = "sent"
        elif mode == "cues":
            m = re.match(r"- (c\d+): (.+)$", s)
            if m:
                c = parse_cue(m.group(2), actors, rep, f"{where}/{m.group(1)}")
                if c:
                    sc["cues"][m.group(1)] = c
        elif mode == "sent":
            m = re.match(r'(\d+)\. "(.*)" — (.+)$', s)
            if m:
                int1.append((int(m.group(1)), m.group(2), [x.strip() for x in m.group(3).split(",")]))
            m = re.match(r"-?\s*(Starter|Easy|Int2) 연결:", s)
            if m:
                links[LEVEL_ALIAS[m.group(1)]] = parse_links(s)
    sc["_int1"], sc["_links"] = int1, links
    return sc


def build_sentences(sc, ms_scene, rep):
    """Attach cues to the manuscript sentences of every level."""
    where = f"{rep.folder}/{sc['id']}"
    all_ids = set(sc["cues"]) | set(sc["camera"])
    int1 = {i: (t, ids) for i, t, ids in sc.pop("_int1")}
    links = sc.pop("_links")
    for lv in LEVELS:
        texts = ms_scene["sentences"].get(lv)
        if not texts:
            rep.err(f"{where}: manuscript has no '{lv}' sentences")
            continue
        out, last = [], []
        for i, text in enumerate(texts, 1):
            if lv == "middle1":
                ids = int1.get(i, (None, []))[1]
                if i in int1 and int1[i][0].strip() != text.strip():
                    rep.note(f"{where}: guide Int1 sentence {i} differs from manuscript (manuscript used)")
            else:
                ids = links.get(lv, {}).get(i)
                if ids is None:  # "nearest sentence" rule
                    ids = last
            if not ids:
                rep.err(f"{where}: {lv} sentence {i} has no cue")
            for x in ids:
                if x not in all_ids:
                    rep.err(f"{where}: {lv} sentence {i} uses unknown cue '{x}'")
            if len(ids) > 3:
                rep.err(f"{where}: {lv} sentence {i} has {len(ids)} cues (max 3)")
            last = ids
            out.append({"text": text, "cues": ids})
        sc["sentences"][lv] = out


def parse_interactions(lines, actors, scene_ids, rep):
    out = []
    for ln in lines:
        m = re.match(r"- (i\d+): ([a-z-]+), after (s\d+) — '(.*?)'(.*)$", ln.strip())
        if not m:
            continue
        iid, typ, after, prompt, rest = m.groups()
        it = {"id": iid, "type": typ, "afterScene": after, "prompt": prompt}
        if after not in scene_ids:
            rep.err(f"{rep.folder}/{iid}: afterScene '{after}' not found")
        fields = {}
        for part in rest.split(" · "):
            part = part.strip()
            if ":" in part:
                k, v = part.split(":", 1)
                fields[k.strip()] = v.strip()
        if typ in ("predict", "quiz"):
            opts_raw = fields.get("선택지", "")
            ans = fields.get("정답", "")
            opts = None
            # options are comma separated; an option may itself contain a comma,
            # so accept the split only when the answer matches exactly one option.
            cand = [o.strip() for o in opts_raw.split(", ")]
            if ans in cand:
                opts = cand
            else:
                rep.err(f"{rep.folder}/{iid}: answer '{ans}' is not one of the options {cand}")
                continue
            it.update({"options": opts, "answer": opts.index(ans), "hint": fields.get("힌트", "")})
        elif typ == "tap":
            target = slug(fields.get("대상", ""))
            if target not in actors:
                rep.err(f"{rep.folder}/{iid}: tap target '{target}' is not an actor")
            reaction = fields.get("반응", "")
            mm = re.match(r"([a-z0-9-]+) react$", reaction)
            it.update({"target": target, "pose": mm.group(1) if mm else None, "reaction": reaction})
        else:
            rep.err(f"{rep.folder}/{iid}: unknown interaction type '{typ}'")
            continue
        out.append(it)
    return out


def build_story(folder, shelf):
    rep = Report(folder.name)
    ms = json.loads((folder / "manuscript.json").read_text(encoding="utf8"))["story"]
    guide = (folder / "guide.md").read_text(encoding="utf8")
    design = folder / "design"
    files = {p.name for p in design.glob("*.webp")}
    sizes = {}
    for fn in files:
        with Image.open(design / fn) as im:
            sizes[fn] = list(im.size)
    secs = split_sections(guide)
    actors = {}
    for head, lines in secs:
        if head in ("캐릭터 시트", "사물 시트"):
            actors.update(parse_sheet(lines))
    # attach files to poses
    for key, a in actors.items():
        a["files"] = {}
        for p in a["poses"]:
            fn = f"{key}_{p}.webp"
            if fn in files:
                a["files"][p] = fn
            else:
                rep.err(f"{folder.name}: image missing for {key} pose '{p}' ({fn})")
    ms_scenes = {s["id"]: s for s in ms["scenes"]}
    scenes = []
    for head, lines in secs:
        if re.match(r"s\d+ ", head) or re.match(r"s\d+$", head):
            sc = parse_scene(head, lines, actors, rep)
            if sc["id"] not in ms_scenes:
                rep.err(f"{folder.name}/{sc['id']}: scene not in manuscript")
                continue
            if f"{sc.get('background', '')}.webp" not in files:
                rep.err(f"{folder.name}/{sc['id']}: background '{sc.get('background')}' missing")
            # validate poses used
            for st in sc["stage"]:
                if st["pose"] and st["pose"] not in actors[st["actor"]]["files"]:
                    rep.err(f"{folder.name}/{sc['id']}: stage pose {st['actor']}:{st['pose']} has no image")
            for cid, c in sc["cues"].items():
                if c.get("pose") and c.get("actor") and c["pose"] not in actors[c["actor"]]["files"]:
                    rep.err(f"{folder.name}/{sc['id']}/{cid}: pose {c['actor']}:{c['pose']} has no image")
            build_sentences(sc, ms_scenes[sc["id"]], rep)
            scenes.append(sc)
    if len(scenes) != len(ms["scenes"]):
        rep.err(f"{folder.name}: guide has {len(scenes)} scenes, manuscript has {len(ms['scenes'])}")
    inter = []
    for head, lines in secs:
        if head.startswith("인터랙션"):
            inter = parse_interactions(lines, actors, {s["id"] for s in scenes}, rep)
    # cue actors that are objects/characters but have no stage position
    for sc in scenes:
        staged = {s["actor"] for s in sc["stage"]}
        for cid, c in sc["cues"].items():
            a = c.get("actor")
            if a and a not in staged and c["do"] in ("pose", "react", "emphasise", "exit"):
                rep.note(f"{folder.name}/{sc['id']}/{cid}: {a} is not in the stage list (position by layout rules)")
    data = {
        "id": ms["id"],
        "folder": folder.name,
        "title": ms["title"],
        "moral": ms["moral"],
        "interactionLevel": ms.get("interactionLevel"),
        "targetWords": ms.get("targetWords", {}),
        "actors": {k: {"label": a["label"], "kind": a["kind"],
                       "poses": {p: {"file": fn, "w": sizes[fn][0], "h": sizes[fn][1]} for p, fn in a["files"].items()}}
                   for k, a in actors.items()},
        "backgrounds": {f[:-5]: {"file": f, "w": sizes[f][0], "h": sizes[f][1]} for f in sorted(files) if f.startswith("bg-")},
        "scenes": scenes,
        "interactions": inter,
    }
    layout = folder / "code" / "layout.json"
    if layout.exists():
        data["layout"] = json.loads(layout.read_text(encoding="utf8"))
    return data, rep


def main():
    prefixes = [a.lower() for a in sys.argv[1:]]
    shelf, bad = [], 0
    for folder in sorted(STORIES.iterdir()):
        if not folder.is_dir() or not (folder / "manuscript.json").exists() or not (folder / "guide.md").exists():
            continue
        if not list((folder / "design").glob("*.webp")):
            continue  # design not done yet
        if prefixes and not any(folder.name.startswith(p) for p in prefixes):
            continue
        data, rep = build_story(folder, shelf)
        for n in rep.notes:
            print("  note:", n)
        if rep.errors:
            bad += 1
            print(f"FAIL {folder.name}")
            for e in rep.errors:
                print("   -", e)
            continue
        out = folder / "code" / "data.json"
        out.parent.mkdir(exist_ok=True)
        out.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf8")
        first_bg = data["scenes"][0]["background"]
        shelf.append({"id": data["id"], "folder": folder.name, "title": data["title"], "moral": data["moral"],
                      "cover": f"{first_bg}.webp", "interactionLevel": data["interactionLevel"],
                      "scenes": len(data["scenes"]), "genre": "aesop" if folder.name.startswith("a") else "other"})
        print(f"ok   {folder.name}: {len(data['scenes'])} scenes, {len(data['actors'])} actors, {len(data['interactions'])} interactions")
    if shelf and not prefixes:
        (ROOT / "storybook").mkdir(exist_ok=True)
        (ROOT / "storybook" / "books.json").write_text(json.dumps({"books": shelf}, ensure_ascii=False, indent=1) + "\n", encoding="utf8")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
