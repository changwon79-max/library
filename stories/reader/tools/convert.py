#!/usr/bin/env python3
"""manuscript.json + guide.md  ->  code/data.json  (Production Guide §8)

Usage:
    python3 stories/reader/tools/convert.py stories/a01-tortoise-hare [--size hare=0.36 ...]

Rules this script follows (from the task brief):
- Sentence text comes from manuscript.json only, character for character.
- Scenes, cues, camera and interactions come from guide.md only.
  Nothing that is not in guide.md is added.
- Every image file name is checked against the real design/ folder.
- The script refuses to write data.json when any check fails.

`size` is a layout value for the reader (side of the actor's square box,
as a fraction of the background height). It is not story content; it can
be passed with --size, otherwise a default is used.
"""
import json
import os
import re
import sys

LEVELS = ["starter", "easy", "middle1", "middle2"]
LEVEL_LABEL = {"Starter": "starter", "Easy": "easy", "Int1": "middle1", "Int2": "middle2"}
DEFAULT_SIZE = 0.3
DEFAULT_PROP_SIZE = 0.18
CUE_TYPES = ["enter", "exit", "move", "pose", "emphasise", "react", "fx", "idle"]


class ConvertError(Exception):
    pass


def num_list(text):
    return [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", text)]


def parse_header(guide):
    m = re.search(r"^\*교훈: (.*?) · Interaction Level: (\d+) · 장면 (\d+)개", guide, re.M)
    if not m:
        raise ConvertError("guide header (교훈 / Interaction Level) not found")
    return m.group(1).strip(), int(m.group(2)), int(m.group(3))


def parse_sheet(guide, heading):
    """'## 캐릭터 시트' / '## 사물 시트' -> {name: [poses]}"""
    m = re.search(r"^## " + heading + r"\n(.*?)(?=^## )", guide, re.M | re.S)
    out = {}
    if not m:
        return out
    for line in m.group(1).splitlines():
        line = line.strip()
        if not line.startswith("- ") or line == "- 없음":
            continue
        name = line[2:].split(" — ")[0].strip()
        pm = re.search(r"(?:포즈|상태): (.*)$", line)
        poses = [p.strip() for p in re.split(r",|→", pm.group(1)) if p.strip()] if pm else []
        out[name] = poses
    return out


def match_actor(text, names):
    """Return (name, rest) where name is the longest known actor at the start of text."""
    for name in sorted(names, key=len, reverse=True):
        if text == name or text.startswith(name + " ") or text.startswith(name + ","):
            return name, text[len(name):].strip(" ,")
    raise ConvertError("unknown actor in: " + text)


def parse_place(text, names):
    """'hare idle [0.3, 0.7]' -> (name, pose, [x, y])"""
    m = re.match(r"(.*?)\s*\[([^\]]*)\]\s*$", text.strip())
    if not m:
        raise ConvertError("bad placement: " + text)
    name, pose = match_actor(m.group(1).strip(), names)
    xy = num_list(m.group(2))
    if len(xy) != 2:
        raise ConvertError("bad coordinates: " + text)
    return name, pose, xy


def parse_camera(spec, names):
    """'k1 zoom-in tortoise 1.0x → 1.3x 1500ms' / 'k1 pan right 0.3'"""
    spec = spec.strip()
    m = re.match(r"(k\d+)\s+(pan|zoom-in|zoom-out|focus)\s*(.*)$", spec)
    if not m:
        raise ConvertError("bad camera: " + spec)
    cid, kind, rest = m.groups()
    cue = {"camera": kind, "source": spec[len(cid):].strip()}
    ms = re.search(r"(\d+)\s*ms", rest)
    if ms:
        cue["ms"] = int(ms.group(1))
        rest = rest.replace(ms.group(0), "").strip()
    if kind == "pan":
        pm = re.match(r"(left|right|up|down)\s+(\d+(?:\.\d+)?)", rest)
        if not pm:
            raise ConvertError("bad pan: " + spec)
        cue["dir"] = pm.group(1)
        cue["amount"] = float(pm.group(2))
    else:
        sm = re.search(r"(\d+(?:\.\d+)?)x\s*→\s*(\d+(?:\.\d+)?)x", rest)
        if sm:
            cue["from"] = float(sm.group(1))
            cue["to"] = float(sm.group(2))
            rest = rest.replace(sm.group(0), "").strip()
        else:
            one = re.search(r"(\d+(?:\.\d+)?)x\b", rest)
            if one:
                cue["to"] = float(one.group(1))
                rest = rest.replace(one.group(0), "").strip()
        if rest:
            name, extra = match_actor(rest, names)
            if extra:
                raise ConvertError("bad camera target: " + spec)
            cue["focus"] = name
        if cue.get("to", 1.0) > 1.5 or cue.get("from", 1.0) > 1.5:
            raise ConvertError("camera scale above 1.5: " + spec)
    return cid, cue


def parse_cue(cid, text, names):
    text = text.strip()
    kind = text.split(" ", 1)[0]
    if kind not in CUE_TYPES:
        raise ConvertError("unknown cue type: " + text)
    body = text[len(kind):].strip()
    cue = {"do": kind, "source": text}
    if kind == "fx":
        cue["fx"] = body
        return cue
    parts = [p.strip() for p in re.split(r",(?![^\[]*\])", body)]
    name, rest = match_actor(parts[0], names)
    cue["actor"] = name
    if kind == "enter" or kind == "exit":
        fm = re.match(r"(?:from|to)\s+(\S+)", rest)
        if fm:
            cue["from" if kind == "enter" else "to"] = fm.group(1)
        elif rest:
            raise ConvertError("bad %s cue: %s" % (kind, text))
    elif kind == "move":
        tm = re.match(r"to\s*\[([^\]]*)\]", rest)
        if not tm:
            raise ConvertError("bad move cue: " + text)
        cue["to"] = num_list(tm.group(1))
    elif kind in ("pose", "react", "idle", "emphasise"):
        if rest:
            cue["pose"] = rest
    for p in parts[1:]:
        pm = re.match(r"pose\s+(.+)$", p)
        if pm:
            cue["pose"] = pm.group(1).strip()
        elif p:
            raise ConvertError("unparsed cue part '%s' in: %s" % (p, text))
    return cue


def parse_links(text):
    """'1→c1, c2 · 2→c1' -> [['c1','c2'], ['c1']]"""
    out = {}
    for part in text.split("·"):
        part = part.strip()
        if not part:
            continue
        m = re.match(r"(\d+)\s*→\s*(.*)$", part)
        if not m:
            raise ConvertError("bad link: " + part)
        out[int(m.group(1))] = [c.strip() for c in m.group(2).split(",") if c.strip()]
    if sorted(out) != list(range(1, len(out) + 1)):
        raise ConvertError("link numbers not 1..n: " + text)
    return [out[i] for i in range(1, len(out) + 1)]


def parse_scenes(guide, names):
    blocks = re.split(r"^## (s\d+[a-z]?) — (.*)$", guide, flags=re.M)
    scenes = []
    for i in range(1, len(blocks), 3):
        sid, title, body = blocks[i], blocks[i + 1].strip(), blocks[i + 2]
        body = re.split(r"^## ", body, flags=re.M)[0]
        sc = {"id": sid, "title": title, "cast": [], "cameraCues": {}, "cues": {}, "links": {}}
        bg = re.search(r"^- 배경: (\S+)", body, re.M)
        if not bg:
            raise ConvertError(sid + ": 배경 missing")
        sc["bg"] = bg.group(1)
        cast = re.search(r"^- 등장: (.*)$", body, re.M)
        if cast:
            for item in cast.group(1).split(";"):
                if item.strip():
                    sc["cast"].append(parse_place(item, names))
        cam = re.search(r"^- 카메라: (.*)$", body, re.M)
        if cam:
            for item in cam.group(1).split(";"):
                if item.strip():
                    cid, cue = parse_camera(item, names)
                    sc["cameraCues"][cid] = cue
        for cm in re.finditer(r"^\s+- (c\d+): (.*)$", body, re.M):
            sc["cues"][cm.group(1)] = parse_cue(cm.group(1), cm.group(2), names)
        int1 = []
        for sm in re.finditer(r'^\s+\d+\. "(.*)" — (.*)$', body, re.M):
            int1.append((sm.group(1), [c.strip() for c in sm.group(2).split(",")]))
        sc["links"]["middle1"] = [c for _, c in int1]
        sc["int1Text"] = [t for t, _ in int1]
        for lm in re.finditer(r"^- (Starter|Easy|Int2) 연결: (.*)$", body, re.M):
            sc["links"][LEVEL_LABEL[lm.group(1)]] = parse_links(lm.group(2))
        scenes.append(sc)
    return scenes


def parse_interactions(guide, names):
    m = re.search(r"^## 인터랙션.*?\n(.*?)(?=^## |\Z)", guide, re.M | re.S)
    out = []
    if not m:
        return out
    for line in m.group(1).splitlines():
        im = re.match(r"^- (i\d+): ([a-z-]+), after (s\d+[a-z]?) — '(.*?)'(?: · (.*))?$", line.strip())
        if not im:
            if line.strip():
                raise ConvertError("bad interaction line: " + line)
            continue
        iid, itype, after, prompt, rest = im.groups()
        it = {"id": iid, "type": itype, "afterScene": after, "prompt": prompt, "source": line.strip()[2:]}
        fields = {}
        for f in (rest or "").split(" · "):
            if ": " in f:
                k, v = f.split(": ", 1)
                fields[k.strip()] = v.strip()
        if itype in ("predict", "quiz"):
            it["level"] = 2
            opts = split_options(fields.get("선택지", ""))
            if len(opts) < 2:
                raise ConvertError(iid + ": options missing")
            it["options"] = opts
            ans = fields.get("정답")
            if ans not in opts and ans in regroup_options(opts):
                opts = regroup_options(opts)
                it["options"] = opts
            if ans not in opts:
                raise ConvertError(iid + ": answer '%s' not in options" % ans)
            it["answer"] = opts.index(ans)
            if "힌트" in fields:
                it["hint"] = fields["힌트"]
        elif itype == "tap":
            it["level"] = 1
            target, extra = match_actor(fields.get("대상", ""), names)
            if extra:
                raise ConvertError(iid + ": bad target")
            it["target"] = target
            rm = re.match(r"(\S+)\s+react$", fields.get("반응", ""))
            if not rm:
                raise ConvertError(iid + ": bad reaction")
            it["reaction"] = {"do": "react", "pose": rm.group(1)}
        elif itype == "choose-path":
            # e.g. D50 "선택지: Listen to Akello, Keep talking · 합류: s5" — no separate branch scenes,
            # so every option goes on to the rejoin scene (Guide §8 options [{label, goto}], rejoinAt)
            it["level"] = 3
            opts = split_options(fields.get("선택지", ""))
            join = fields.get("합류", "").strip()
            if len(opts) < 2 or not join:
                raise ConvertError(iid + ": choose-path needs options and 합류")
            it["options"] = [{"label": o, "goto": join} for o in opts]
            it["rejoinAt"] = join
        else:
            raise ConvertError(iid + ": interaction type not supported yet: " + itype)
        out.append(it)
    return out


def split_options(text):
    # options are comma separated; quoted options may contain commas
    if text.startswith("'"):
        # quoted options are kept exactly as written in the guide, quotes included
        return ["'%s'" % o for o in re.findall(r"'(.*?)'(?:,\s*|$)", text)]
    if " / " in text:
        # options that contain commas are separated with " / " (e.g. B48)
        return [o.strip() for o in text.split(" / ") if o.strip()]
    return [o.strip() for o in text.split(",") if o.strip()]


def regroup_options(opts):
    # options written with inner commas and no quotes (e.g. B47 "Two ears, one mouth, One ear, two mouths"):
    # a new option starts at a piece beginning with a capital letter
    out = []
    for o in opts:
        if out and o[:1].islower():
            out[-1] += ", " + o
        else:
            out.append(o)
    return out


def norm_name(text):
    return re.sub(r"[-_ '\u2019]", "", text).lower()


def convert(folder, sizes):
    folder = folder.rstrip("/")
    m = json.load(open(os.path.join(folder, "manuscript.json"), encoding="utf-8"))["story"]
    guide = open(os.path.join(folder, "guide.md"), encoding="utf-8").read()
    files = set(os.listdir(os.path.join(folder, "design")))
    errors = []

    moral, ilevel, nscenes = parse_header(guide)
    if moral != m["moral"]:
        errors.append("moral differs: guide %r / manuscript %r" % (moral, m["moral"]))
    if ilevel != m["interactionLevel"]:
        errors.append("interactionLevel differs")

    chars = parse_sheet(guide, "캐릭터 시트")
    props = parse_sheet(guide, "사물 시트")
    names = list(chars) + list(props)

    def fname(name, pose):
        f = "%s_%s.webp" % (name.replace(" ", "-"), pose)
        if f not in files and f.lower() in files:
            f = f.lower()  # design/ uses the lower-case file name (e.g. rabbi-akiva_idle.webp)
        if f not in files:
            # same name written differently: case, apostrophes, "-" / "_" / spaces
            # (physician's-son -> physicians-son_*, magical-tree -> magical_tree_*)
            for drop in ("", "the", "num"):  # king-of-the-snakes -> king-of-snakes_*
                base = name
                if drop == "the":
                    base = name.replace("-the-", "-").replace(" the ", " ")
                elif drop == "num":  # five-girls -> girls_*
                    base = re.sub(r"^(one|two|three|four|five|six|seven|eight|nine|ten)[- ]", "", name)
                want = norm_name(base + pose)
                for real in files:
                    if real.endswith(".webp") and norm_name(real[:-5]) == want:
                        return real
        return f

    actors = {}
    missing_notes = []
    for kind, sheet in (("character", chars), ("prop", props)):
        for name, poses in sheet.items():
            pd = {}
            for p in poses:
                f = fname(name, p)
                if f not in files:
                    # a state in the sheet with no picture: the reader keeps the picture it has
                    missing_notes.append("%s %s: 그림 %s 없음 → 이 포즈가 나오는 cue에서는 앞 포즈 그림을 그대로 둠" % (name, p, f))
                    continue
                pd[p] = f
            actors[name.replace(" ", "-")] = {
                "name": name, "kind": kind, "size": sizes.get(name, DEFAULT_SIZE if kind == "character" else DEFAULT_PROP_SIZE), "poses": pd}

    def aid(name):
        return name.replace(" ", "-")

    def need_pose(sid, name, pose):
        sheet_poses = (chars.get(name) or props.get(name) or chars.get(name.replace("-", " ")) or props.get(name.replace("-", " ")) or [])
        if pose and pose not in actors[aid(name)]["poses"] and pose not in sheet_poses:
            errors.append("%s: pose %s/%s not in sheet" % (sid, name, pose))

    gscenes = parse_scenes(guide, names)
    if len(gscenes) != nscenes or len(gscenes) != len(m["scenes"]):
        errors.append("scene count: header %d, guide %d, manuscript %d" % (nscenes, len(gscenes), len(m["scenes"])))

    scenes = []
    inset_notes = []
    for gs, ms in zip(gscenes, m["scenes"]):
        sid = gs["id"]
        if sid != ms["id"]:
            errors.append("scene id order %s/%s" % (sid, ms["id"]))
        bgf = gs["bg"] + ".webp"
        if bgf not in files:
            errors.append(sid + ": missing background " + bgf)
        if gs["int1Text"] != ms["sentences"]["middle1"]:
            errors.append(sid + ": guide Int1 sentences differ from manuscript middle1")
        cast = []
        for name, pose, xy in gs["cast"]:
            need_pose(sid, name, pose)
            cast.append({"actor": aid(name), "pose": pose, "at": xy})
        cues = {}
        for cid, c in gs["cues"].items():
            c = dict(c)
            if "actor" in c:
                need_pose(sid, c["actor"], c.get("pose"))
                if not any(x["actor"] == aid(c["actor"]) for x in cast):
                    # used by a cue but has no position in 등장: the reader shows it in a small
                    # picture box in the corner of the stage (no position is made up)
                    first = c.get("pose") or (chars.get(c["actor"]) or props.get(c["actor"]) or [None])[0]
                    cast.append({"actor": aid(c["actor"]), "pose": first, "at": None})
                    inset_notes.append("%s: %s는 등장 좌표가 없음 → 연출(%s)에 나올 때 무대 구석 그림 칸에 보여 줌" % (sid, c["actor"], cid))
                c["actor"] = aid(c["actor"])
            cues[cid] = c
        for kid, k in gs["cameraCues"].items():
            k = dict(k)
            if "focus" in k:
                k["focus"] = aid(k["focus"])
            cues[kid] = k
        ncam = len(gs["cameraCues"])
        if ncam > 2:
            errors.append(sid + ": more than 2 camera cues")
        sentences = {}
        for lv in LEVELS:
            texts = ms["sentences"].get(lv, [])
            links = gs["links"].get(lv)
            if links is None:
                errors.append("%s: no cue links for %s" % (sid, lv))
                continue
            if len(links) != len(texts):
                errors.append("%s %s: %d sentences but %d links" % (sid, lv, len(texts), len(links)))
                continue
            rows = []
            for t, cl in zip(texts, links):
                for c in cl:
                    if c not in cues:
                        errors.append("%s %s: unknown cue %s" % (sid, lv, c))
                if not 1 <= len(cl) <= 3:
                    errors.append("%s %s: %d cues on a sentence" % (sid, lv, len(cl)))
                rows.append({"text": t, "cues": cl})
            sentences[lv] = rows
        scenes.append({
            "id": sid,
            "title": gs["title"],
            "background": bgf,
            "alt": ms["background"],
            "camera": {"scale": 1.0, "focus": [0.5, 0.5]},
            "cast": cast,
            "cues": cues,
            "sentences": sentences,
        })

    # audio slots (Guide §6): storyid_level_s03.mp3, sentences numbered per level through the story
    for lv in LEVELS:
        n = 0
        for sc in scenes:
            for row in sc["sentences"].get(lv, []):
                n += 1
                row["audio"] = "%s_%s_s%02d.mp3" % (m["id"], lv, n)

    interactions = parse_interactions(guide, names)
    scene_ids = [s["id"] for s in scenes]
    for it in interactions:
        if it["afterScene"] not in scene_ids:
            errors.append(it["id"] + ": afterScene not found")
        if it["type"] == "tap":
            it["target"] = aid(it["target"])
            pose = it["reaction"]["pose"]
            if pose not in actors[it["target"]]["poses"]:
                # e.g. "Tap the grain to see the grasshopper eat" · 대상: grain · 반응: eat react:
                # the reaction pose belongs to the actor named in the prompt
                owners = [k for k, a in actors.items() if pose in a["poses"]
                          and (a["name"] in it["prompt"] or a["name"].rstrip("s") in it["prompt"])]
                if len(owners) == 1:
                    it["reaction"]["actor"] = owners[0]
                elif not actors[it["target"]]["poses"]:
                    pass  # handled below: the target has no picture at all
                else:
                    # no picture for the reaction pose: the reader keeps the current picture and plays the react bounce
                    inset_notes.append("%s: 반응 포즈 그림 %s_%s.webp 없음 → 탭하면 지금 그림 그대로 반응(통통 튐)만" % (it["id"], actors[it["target"]]["name"], pose))
    for it in [it for it in interactions if it["type"] == "tap" and not actors[it["target"]]["poses"]]:
        # nothing to tap: design/ has no picture of the target (e.g. D07 pencil, drawn inside other pictures)
        interactions.remove(it)
        inset_notes.append("%s: 탭 대상 %s 그림이 design/에 하나도 없음 → 탭할 것이 없어 이 인터랙션은 리더에서 뺌" % (it["id"], actors[it["target"]]["name"]))
    by_id = {s["id"]: s for s in scenes}
    for it in interactions:
        if it["type"] != "tap" or it["afterScene"] not in by_id:
            continue
        sc = by_id[it["afterScene"]]
        for who in {it["target"], it["reaction"].get("actor", it["target"])}:
            if not any(c["actor"] == who for c in sc["cast"]):
                pose = it["reaction"]["pose"] if it["reaction"]["pose"] in actors[who]["poses"] else list(actors[who]["poses"])[0]
                sc["cast"].append({"actor": who, "pose": pose, "at": None})
                inset_notes.append("%s: 탭 대상 %s가 %s 등장에 없음 → 인터랙션 때 무대 구석 그림 칸에 보여 줌" % (it["id"], who, sc["id"]))
    if sum(1 for it in interactions if it["type"] == "predict") > 1:
        errors.append("more than one predict")

    if errors:
        raise ConvertError("\n".join(errors))

    # notes: things the guide leaves open; the reader handles them, nothing is invented
    notes = list(missing_notes) + list(inset_notes)
    for sc in scenes:
        for cid, c in sc["cues"].items():
            if c.get("do") == "enter":
                for lv in LEVELS:
                    if not any(cid in r["cues"] for r in sc["sentences"].get(lv, [])):
                        notes.append("%s %s(%s 등장)이 %s 수준 문장에 연결되지 않음 → 리더는 그 수준에서 %s를 장면 시작부터 보여 줌"
                                     % (sc["id"], cid, c["actor"], lv, c["actor"]))
    per_scene = {}
    for it in interactions:
        per_scene.setdefault(it["afterScene"], []).append(it["id"])
    for s, ids in per_scene.items():
        if len(ids) > 1:
            notes.append("인터랙션 %s가 모두 %s 뒤에 있음 (가이드 §5.3: 한 장면에 하나)" % (", ".join(ids), s))
    if interactions and any(it["afterScene"] == scenes[0]["id"] for it in interactions):
        notes.append("첫 장면(%s) 뒤 인터랙션 있음: %s" % (scenes[0]["id"], ", ".join(
            it["id"] for it in interactions if it["afterScene"] == scenes[0]["id"])))
    if not 3 <= len(interactions) <= 6:
        notes.append("인터랙션 %d개 (규정 3~6개)" % len(interactions))
    convert.notes = notes

    data = {
        "id": m["id"],
        "title": m["title"],
        "moral": m["moral"],
        "interactionLevel": m["interactionLevel"],
        "targetWords": m["targetWords"],
        "actors": actors,
        "scenes": scenes,
        "interactions": interactions,
    }
    return data


def keep_layout(data, old):
    """Re-running the converter keeps layout tuned by hand in the old data.json
    (actor size/facing, cast position/heading/layer, move targets). --fresh drops it."""
    for k, a in data["actors"].items():
        o = old.get("actors", {}).get(k)
        if o:
            for f in ("size", "facing"):
                if f in o:
                    a[f] = o[f]
    olds = {s["id"]: s for s in old.get("scenes", [])}
    for sc in data["scenes"]:
        o = olds.get(sc["id"])
        if not o:
            continue
        ocast = {c["actor"]: c for c in o.get("cast", [])}
        for c in sc["cast"]:
            oc = ocast.get(c["actor"])
            if oc and oc.get("at") and c.get("at"):
                c["at"] = oc["at"]
                if "heading" in oc:
                    c["heading"] = oc["heading"]
                if "layer" in oc:
                    c["layer"] = oc["layer"]
        for cid, cue in sc["cues"].items():
            oc = o.get("cues", {}).get(cid)
            if oc and cue.get("do") == "move" and oc.get("do") == "move" and oc.get("actor") == cue.get("actor"):
                cue["to"] = oc["to"]


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 2
    folder = argv[1]
    sizes = {}
    fresh = False
    i = 2
    while i < len(argv):
        if argv[i] == "--fresh":
            fresh = True
            i += 1
        elif argv[i] == "--size":
            k, v = argv[i + 1].rsplit("=", 1)
            sizes[k] = float(v)
            i += 2
        else:
            raise SystemExit("unknown argument " + argv[i])
    try:
        data = convert(folder, sizes)
    except ConvertError as e:
        print("FAILED " + folder + "\n" + str(e))
        return 1
    out = os.path.join(folder, "code", "data.json")
    if os.path.exists(out) and not fresh:
        keep_layout(data, json.load(open(out, encoding="utf-8")))
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
        f.write("\n")
    print("wrote " + out)
    for n in getattr(convert, "notes", []):
        print("NOTE " + n)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
