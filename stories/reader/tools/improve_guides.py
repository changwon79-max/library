#!/usr/bin/env python3
"""Add the staging that the E-series guides are missing. Only guide.md changes; manuscript.json is never touched.

Usage:  python3 stories/reader/tools/improve_guides.py [stories/e01-in-the-beginning ...]   (default: every stories/e??-*)

What it adds (and only when it is missing, so running it twice changes nothing the second time):
  1. a character or object that the text names but the page never shows  -> put on the page, enters when the text names it
  2. a camera move on a page that has none (zoom in on the lead, pan, zoom back out; the kind changes from page to page)
  3. a reaction by the lead character on a page where characters only appear and never move or react
Every new cue is linked into the Int1 sentence line and into the Starter / Easy / Int2 link lines, the way the
existing ones are, so convert.py reads the guide exactly as before. Run review_guides.py afterwards.
"""
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import convert as cv  # noqa: E402

STORIES = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LEVEL_KEY = {"Starter": "starter", "Easy": "easy", "Int2": "middle2"}
# things that are part of the background picture rather than something that appears
SCENERY = {"river", "temple", "mountain", "tower", "wall", "well", "storm", "tree", "furnace", "water", "sea", "city", "house", "wind", "rain"}


def first_mention(texts, name):
    word = name.replace("-", " ").lower()
    for i, t in enumerate(texts):
        if re.search(r"\b" + re.escape(word) + r"s?\b", t.lower()):
            return i + 1
    return None


def pick(n, where):
    return 1 if where == "first" else (n if where == "last" else max(1, (n + 1) // 2))


def add_cue_to_links(lines, level_sizes, where_by_level, cue_id):
    """lines: block lines. where_by_level: {level: 1-based sentence number or None}. Edits Int1 line + link lines."""
    out = []
    in_sentences = False
    for ln in lines:
        m = re.match(r'^(\s+)(\d+)\. "(.*)" — (.*)$', ln)
        if m and where_by_level.get("middle1") == int(m.group(2)):
            ln = '%s%s. "%s" — %s, %s' % (m.group(1), m.group(2), m.group(3), m.group(4), cue_id)
        lm = re.match(r"^- (Starter|Easy|Int2) 연결: (.*)$", ln)
        if lm:
            lv = LEVEL_KEY[lm.group(1)]
            at = where_by_level.get(lv)
            if at:
                parts = [p.strip() for p in lm.group(2).split("·")]
                for k, p in enumerate(parts):
                    pm = re.match(r"(\d+)\s*→\s*(.*)$", p)
                    if pm and int(pm.group(1)) == at:
                        parts[k] = "%s→%s, %s" % (pm.group(1), pm.group(2).strip(), cue_id) if pm.group(2).strip() else "%s→%s" % (pm.group(1), cue_id)
                ln = "- %s 연결: %s" % (lm.group(1), " · ".join(parts))
        out.append(ln)
    return out


def improve(folder):
    mpath = os.path.join(folder, "manuscript.json")
    gpath = os.path.join(folder, "guide.md")
    m = json.load(open(mpath, encoding="utf-8"))["story"]
    guide = open(gpath, encoding="utf-8").read()
    chars = cv.parse_sheet(guide, "캐릭터 시트")
    props = cv.parse_sheet(guide, "사물 시트")
    names = list(chars) + list(props)
    parts = re.split(r"(?m)^(?=## )", guide)
    changes = []
    si = -1
    for pi, part in enumerate(parts):
        hm = re.match(r"## (s\d+[a-z]?) — ", part)
        if not hm:
            continue
        si += 1
        sid = hm.group(1)
        msc = m["scenes"][si]
        sents = msc["sentences"]
        n = {lv: len(sents[lv]) for lv in sents}
        lines = part.rstrip("\n").split("\n")
        body = "\n".join(lines)
        sc = cv.parse_scenes("## %s — x\n%s" % (sid, "\n".join(lines[1:])), names)[0]
        cast_names = [c[0] for c in sc["cast"]]
        cue_ids = [int(c[1:]) for c in sc["cues"]]
        next_c = max(cue_ids + [0]) + 1
        shown = set(cast_names) | {c.get("actor") for c in sc["cues"].values() if c.get("do") == "enter"}
        text_all = " ".join(sents["middle2"] + sents["middle1"])
        # ---- 1. named but never shown
        for a in names:
            if a in shown or a.lower() in SCENERY:
                continue
            word = a.replace("-", " ").lower()
            if not re.search(r"\b" + re.escape(word) + r"s?\b", text_all.lower()):
                continue
            where = {lv: first_mention(sents[lv], a) for lv in sents}
            if not any(where.values()):
                continue
            is_char = a in chars
            xs = [c[2][0] for c in sc["cast"]]
            best = max([0.2, 0.8, 0.5, 0.35, 0.65, 0.12, 0.88], key=lambda x: min([abs(x - y) for y in xs] + [1.0]))
            ys = [c[2][1] for c in sc["cast"] if c[0] in chars]
            y = round(sum(ys) / len(ys), 2) if (ys and is_char) else (0.78 if is_char else 0.8)
            poses = (chars.get(a) or props.get(a) or [])
            pose = "idle" if "idle" in poses else (poses[0] if poses else "")
            cid = "c%d" % next_c
            next_c += 1
            frm = ("left" if best < 0.5 else "right") if is_char else "fade"
            cue_text = "enter %s from %s" % (a, frm) + (", pose %s" % pose if (is_char and pose) else "")
            # cast line
            for k, ln in enumerate(lines):
                if ln.startswith("- 등장:"):
                    add = "%s%s [%s, %s]" % (a, (" " + pose) if pose else "", ("%g" % best), ("%g" % y))
                    lines[k] = ln.rstrip() + "; " + add if ln[len("- 등장:"):].strip() else "- 등장: " + add
                    break
            else:
                raise SystemExit("%s %s: no 등장 line" % (folder, sid))
            # cue line after the last cue
            last = max(k for k, ln in enumerate(lines) if re.match(r"^\s+- c\d+: ", ln))
            lines.insert(last + 1, "  - %s: %s" % (cid, cue_text))
            lines = add_cue_to_links(lines, n, {lv: w for lv, w in where.items() if w}, cid)
            shown.add(a)
            cast_names.append(a)
            sc["cast"].append((a, pose, [best, y]))
            changes.append("%s: %s now shown (%s)" % (sid, a, cue_text))
        # ---- 2. camera
        has_cam = any(ln.startswith("- 카메라:") for ln in lines)
        lead = next((c for c in cast_names if c in chars), cast_names[0] if cast_names else None)
        if not has_cam:
            kind = si % 4
            spec, where_c = None, None
            if kind == 0:
                spec = "zoom-in %s1.0x → 1.3x 1800ms" % (lead + " " if lead else "")
                where_c = "first"
            elif kind == 1:
                spec = "pan right 0.25 2400ms"
                where_c = "mid"
            elif kind == 2:
                spec = "zoom-out %s1.3x → 1.0x 2000ms" % (lead + " " if lead else "")
                where_c = "last"
            else:
                spec = "pan left 0.25 2400ms"
                where_c = "first"
            for k, ln in enumerate(lines):
                if ln.startswith("- 연출:"):
                    lines.insert(k, "- 카메라: k1 " + spec)
                    break
            lines = add_cue_to_links(lines, n, {lv: pick(n[lv], where_c) for lv in n}, "k1")
            changes.append("%s: camera k1 %s" % (sid, spec))
        # ---- 3. a reaction when nothing moves
        sc2 = cv.parse_scenes("## %s — x\n%s" % (sid, "\n".join(lines[1:])), names)[0]
        kinds = [c.get("do") for c in sc2["cues"].values()]
        char_shown = [c for c in cast_names if c in chars]
        if char_shown and not any(k in ("move", "react", "pose", "idle") for k in kinds):
            lead = char_shown[0]
            cid = "c%d" % (max(int(c[1:]) for c in sc2["cues"]) + 1)
            last = max(k for k, ln in enumerate(lines) if re.match(r"^\s+- c\d+: ", ln))
            lines.insert(last + 1, "  - %s: react %s" % (cid, lead))
            lines = add_cue_to_links(lines, n, {lv: pick(n[lv], "last") for lv in n}, cid)
            changes.append("%s: %s reacts" % (sid, lead))
        parts[pi] = "\n".join(lines) + "\n" + ("\n" if part.endswith("\n\n") else "")
    new = "".join(parts)
    if new != guide:
        # the guide must still read and keep the manuscript's text
        scenes = cv.parse_scenes(new, names)
        for sc, msc in zip(scenes, m["scenes"]):
            assert sc["int1Text"] == msc["sentences"]["middle1"], folder
        open(gpath, "w", encoding="utf-8").write(new)
    return changes


def main():
    folders = sys.argv[1:] or sorted(glob.glob(os.path.join(STORIES, "e[0-9][0-9]-*")))
    total = 0
    for f in folders:
        ch = improve(f)
        total += len(ch)
        print("%s: %d changes" % (os.path.basename(f.rstrip("/")), len(ch)))
        for c in ch:
            print("    " + c)
    print("total changes:", total)


if __name__ == "__main__":
    main()
