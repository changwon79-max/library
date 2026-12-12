#!/usr/bin/env python3
"""Rule-based layout pass for a story's code/data.json (sizes and stage positions).

Usage:
    python3 stories/reader/tools/tune_layout.py stories/c08-elephant-leopard-and-tortoise [...]

It only touches layout values the reader lets you hand-tune (actors.<id>.size,
cast[].at, move cue targets). Story text, cues and picture file names are not changed.

Sizes: renderer draws an actor `size` x background height tall; sprites fill their picture
almost to the edges, so `size` is the visible height. Values follow real-world proportions
(elephant > adult > child > hare > tortoise), calibrated on the hand-tuned D series
(adult 0.45, child 0.37, small child 0.30, dog 0.24).
Positions: the box is kept inside the frame (head not cut off, feet not below the bottom).
"""
import json
import os
import re
import sys

from PIL import Image

# visible height as a fraction of the background height
BIG = {"elephant": 0.50, "giraffe": 0.60, "monster": 0.55, "ogre": 0.52, "untombinde": 0.52, "buffalo": 0.46,
       "ox": 0.44, "cow": 0.44, "horse": 0.48, "lion": 0.36, "lioness": 0.36, "leopard": 0.30, "hyena": 0.28,
       "hyenas": 0.30, "bouki": 0.28, "ape": 0.36, "monkey": 0.26, "antelope": 0.36, "goat": 0.28, "python": 0.22,
       "shark": 0.30, "snake": 0.20, "king-of-the-snakes": 0.40, "hare": 0.26, "rabbit": 0.26, "kalulu": 0.26,
       "leuk": 0.26, "mouse": 0.15, "ant": 0.10, "mosquito": 0.10, "tortoise": 0.22, "turtle": 0.22, "ijapa": 0.24,
       "ajapa": 0.24, "spider": 0.26, "anansi": 0.30, "bat": 0.20, "bird": 0.16, "birds": 0.22, "little-bird": 0.14,
       "rooster": 0.20, "scorpion": 0.14, "fish": 0.14, "bees": 0.14, "hornets": 0.14, "kaggen": 0.18,
       "ear": 0.20, "mmoatia": 0.20, "fairy": 0.24, "moon": 0.28, "sun": 0.28, "sky": 0.40, "water": 0.40,
       "animals": 0.34, "farm-animals": 0.34, "pumpkins": 0.18, "monyohe": 0.34, "nyame": 0.46}
CHILD = {"boy", "girl", "child", "son", "herd-boy", "mbe", "nyasha", "manyara", "epeito", "kipat", "apuu"}
GROUP = {"children", "sons", "sisters", "five-girls", "three-friends", "villagers", "people", "elders", "workmen"}
PROP = {"house": 0.50, "roof": 0.30, "well": 0.30, "door": 0.42, "window": 0.28, "ladder": 0.42, "golden-tree": 0.60,
        "magical-tree": 0.55, "moss-covered-rock": 0.28, "water-hole": 0.22, "waterhole": 0.22, "rock-crack": 0.30,
        "beehive": 0.18, "pot": 0.16, "water-pots": 0.20, "drum": 0.18, "sack": 0.16, "fire": 0.16, "net": 0.22}
DEFAULT_ADULT = 0.46
DEFAULT_PROP = 0.14
GROUND_TOP, GROUND_BOTTOM = 0.74, 0.88
BG_ASPECT = 1.5  # backgrounds are 3:2 (some 4:3); the frame shows 4:3 of it


def target(name, kind):
    k = name.lower().replace(" ", "-")
    if kind == "prop":
        return PROP.get(k, DEFAULT_PROP)
    if k in BIG:
        return BIG[k]
    if k in CHILD:
        return 0.38
    if k in GROUP:
        return 0.42
    return DEFAULT_ADULT


def aspect(design, poses):
    r = []
    for fn in poses.values():
        try:
            w, h = Image.open(os.path.join(design, fn)).size
            r.append(w / h)
        except OSError:
            pass
    r.sort()
    return r[len(r) // 2] if r else 1.0


def tune(folder):
    path = os.path.join(folder, "code", "data.json")
    design = os.path.join(folder, "design")
    data = json.load(open(path, encoding="utf-8"))
    asp = {}
    for aid, a in data["actors"].items():
        asp[aid] = aspect(design, a["poses"])
        t = target(a["name"], a["kind"])
        group = a["name"].lower().replace(" ", "-") in GROUP | {"animals", "farm-animals", "hyenas", "birds", "bees"}
        cap = (0.75 if group else 0.45) * BG_ASPECT / max(asp[aid], 0.1)  # widest allowed picture, as a share of bg width
        a["size"] = round(max(0.10, min(t, cap)), 2)

    def margin(sc):
        """Backgrounds wider than 4:3 are cropped left/right on the 4:3 stage."""
        try:
            w, h = Image.open(os.path.join(design, sc["background"])).size
        except OSError:
            return 0.0
        return max(0.0, (1 - (4 / 3) / (w / h)) / 2)

    def clamp(aid, at, mg):
        s = data["actors"][aid]["size"]
        half_w = s * asp[aid] / BG_ASPECT / 2
        x = min(max(at[0], mg + half_w + 0.01), 1 - mg - half_w - 0.01)
        y = at[1]
        if y >= 0.45:  # on the ground: feet sit on the near ground band, depth order kept
            y = GROUND_TOP + (min(y, 0.9) - 0.45) / 0.45 * (GROUND_BOTTOM - GROUND_TOP)
        y = min(max(y, s + 0.03), 0.93)  # keep the head inside the frame
        return [round(x, 3), round(y, 3)]

    for sc in data["scenes"]:
        for c in sc["cast"]:
            if c.get("at") and c["actor"] in data["actors"]:
                c["at"] = clamp(c["actor"], c["at"], margin(sc))
        for cue in sc["cues"].values():
            if cue.get("do") == "move" and cue.get("to") and cue.get("actor") in data["actors"]:
                cue["to"] = clamp(cue["actor"], cue["to"], margin(sc))
    json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    return {a["name"]: a["size"] for a in data["actors"].values()}


if __name__ == "__main__":
    for f in sys.argv[1:]:
        print(f, tune(f.rstrip("/")))
