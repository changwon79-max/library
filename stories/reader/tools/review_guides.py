#!/usr/bin/env python3
"""Check the staging (guide.md) of the E series against its manuscript (manuscript.json) and report what is weak.

Usage:  python3 stories/reader/tools/review_guides.py [stories/e01-in-the-beginning ...]   (default: every stories/e??-*)

It never changes a file. The script is the manuscript's: this only looks at guide.md.
Checks:  every guide sentence equals the manuscript's Int1 sentence; every level link list has one entry per
manuscript sentence and names only cues that exist; poses used by cues exist on the character sheet;
what a scene shows (cast, camera, movement variety); sentences that have no cue at all; characters or objects
the text names that the scene never shows; things the E series forbids (a halo, a person drawn as God).
"""
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import convert as cv  # noqa: E402

LEVELS = ["starter", "easy", "middle1", "middle2"]
STORIES = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def review(folder):
    out = {"errors": [], "weak": [], "stats": {}}
    try:
        m = json.load(open(os.path.join(folder, "manuscript.json"), encoding="utf-8"))["story"]
        guide = open(os.path.join(folder, "guide.md"), encoding="utf-8").read()
        chars = cv.parse_sheet(guide, "캐릭터 시트")
        props = cv.parse_sheet(guide, "사물 시트")
        names = list(chars) + list(props)
        scenes = cv.parse_scenes(guide, names)
    except Exception as e:  # noqa: BLE001
        out["errors"].append("cannot read: %s" % e)
        return out
    ms = m["scenes"]
    if len(ms) != len(scenes):
        out["errors"].append("scene count: manuscript %d / guide %d" % (len(ms), len(scenes)))
    ncam = nmove = nreact = nenter = ncues = 0
    for i, sc in enumerate(scenes):
        if i >= len(ms):
            break
        msc = ms[i]
        sid = sc["id"]
        cues = sc["cues"]
        cams = sc["cameraCues"]
        # text equals manuscript
        if sc["int1Text"] != msc["sentences"]["middle1"]:
            out["errors"].append("%s: guide Int1 text differs from manuscript" % sid)
        # links
        for lv in LEVELS:
            links = sc["links"].get(lv)
            n = len(msc["sentences"][lv])
            if links is None:
                out["errors"].append("%s: no %s link line" % (sid, lv))
                continue
            if len(links) != n:
                out["errors"].append("%s: %s has %d sentences, link list has %d" % (sid, lv, n, len(links)))
            for lst in links:
                for c in lst:
                    if c not in cues and c not in cams:
                        out["errors"].append("%s: %s link uses missing cue %s" % (sid, lv, c))
        # cues
        kinds = [c.get("do") for c in cues.values()]
        ncues += len(kinds)
        nmove += kinds.count("move")
        nreact += kinds.count("react")
        nenter += kinds.count("enter")
        ncam += len(cams)
        for c in cues.values():
            a = c.get("actor")
            pose = c.get("pose")
            if a and pose:
                sheet = chars.get(a) or props.get(a) or []
                if pose not in sheet:
                    out["errors"].append("%s: %s has no pose/state %r" % (sid, a, pose))
        # weak points
        shown = {c[0] for c in sc["cast"]} | {c.get("actor") for c in cues.values() if c.get("actor") and c.get("do") == "enter"}
        if not shown:
            out["weak"].append("%s: nothing is shown on the page" % sid)
        if not cams:
            out["weak"].append("%s: no camera move" % sid)
        for lv in ("starter", "middle1"):
            links = sc["links"].get(lv, [])
            idle_sents = [k + 1 for k, lst in enumerate(links) if not lst]
            if len(idle_sents) > max(1, len(links) // 2):
                out["weak"].append("%s: %s has %d of %d sentences with nothing happening" % (sid, lv, len(idle_sents), len(links)))
        text = " ".join(msc["sentences"]["middle2"]).lower()
        for a in names:
            word = a.replace("-", " ").lower()
            if re.search(r"\b" + re.escape(word) + r"s?\b", text) and a not in shown:
                out["weak"].append("%s: the text names '%s' but it is never shown here" % (sid, a))
        if not any(k in ("move", "react", "pose", "idle") for k in kinds) and shown:
            out["weak"].append("%s: only enters/emphasis, no character movement or reaction" % sid)
        for sent in msc["sentences"]["middle2"]:
            if re.search(r"\bblood\b|\bbled\b|\bhalo\b", sent.lower()):
                out["weak"].append("%s: check wording (blood/halo): %s" % (sid, sent[:60]))
    for a, poses in chars.items():
        # e52 (the Prodigal Son) has a human father in the parable; he is a person, not God
        if re.search(r"\bgod\b|lord|father", a.lower()) and not (a.lower() == "father" and "e52" in folder):
            out["errors"].append("character sheet has '%s' (God is shown only as light)" % a)
    if re.search(r"후광(?! 없음)", guide):
        out["errors"].append("halo mentioned")
    out["stats"] = {"scenes": len(scenes), "cues": ncues, "camera": ncam, "move": nmove, "react": nreact, "enter": nenter,
                    "sentences": sum(len(s["int1Text"]) for s in scenes)}
    return out


def main():
    folders = sys.argv[1:] or sorted(glob.glob(os.path.join(STORIES, "e[0-9][0-9]-*")))
    tot_e = tot_w = 0
    for f in folders:
        r = review(f)
        tot_e += len(r["errors"])
        tot_w += len(r["weak"])
        name = os.path.basename(f.rstrip("/"))
        st = r["stats"]
        head = "%s  scenes %s cues %s cam %s move %s react %s" % (name, st.get("scenes"), st.get("cues"), st.get("camera"), st.get("move"), st.get("react"))
        print(head + ("   ERRORS %d WEAK %d" % (len(r["errors"]), len(r["weak"])) if r["errors"] or r["weak"] else "   ok"))
        for x in r["errors"]:
            print("    ERROR", x)
        for x in r["weak"]:
            print("    weak ", x)
    print("total: %d errors, %d weak points in %d stories" % (tot_e, tot_w, len(folders)))


if __name__ == "__main__":
    main()
