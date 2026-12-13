#!/usr/bin/env python3
"""Turn the Bible stories of the Bible app (repo grace39237-sys/bible-stories-for-kids, stories 1-39) into reader stories: the F series.
(The E series is the library's own 70 Bible stories, made from manuscript + guide; this is a different set.)

Usage:  python3 stories/reader/tools/convert_bible.py <path to that repo> [story numbers ...]

For every story n it writes stories/f<NN>-<slug>/ with
  design/   the pictures that story uses (backgrounds + cut-out characters, copied as they are)
  audio/    one mp3 per sentence (the original has one mp3 per paragraph; each is cut at the pause nearest to
            where the sentence should end, see cut_audio)
  code/data.json   what stories/reader/ plays (same format as the A-D books)
and it writes books/storybooks-f.js (the shelf entries for the library app) and books/covers/sb-fNN.webp.

Two reading levels are made: KG -> "starter", Elementary -> "middle1". The two versions of a story have their own
pages (different count, different pictures), so every page belongs to one level only (the reader skips the others).

Movement is made from the story text, so it is repeatable: a character walks in (or drops in, or flies in) when the
sentence names it, reacts when named again, walks a few steps when a sentence says it walked/ran/came, and the camera
zooms in on the first character, pans, and pulls back out. Nothing is invented that the text does not say.
Run again to rebuild everything; it overwrites stories/f*/ and the two generated book files.
"""
import json
import os
import re
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
STORIES = os.path.dirname(os.path.dirname(HERE))
ROOT = os.path.dirname(STORIES)
LEVEL_OF = {"kg": "starter", "el": "middle1"}
BG_ASPECT = 1280 / 853.0

# ---------------------------------------------------------------- reading the original

def load_data(repo):
    s = open(os.path.join(repo, "dist/story/stories-data.js"), encoding="utf-8").read()
    return json.loads(s[s.index("{"):s.rindex("}") + 1])


def slug(title):
    t = re.sub(r"[^a-z0-9]+", "-", title.lower().replace("'", "")).strip("-")
    return t[:40].strip("-")


def split_sentences(par):
    """Split a paragraph into sentences. Speech inside quotation marks stays in one piece unless it is long."""
    par = par.replace("“", '"').replace("”", '"').replace("’", "'")
    out, cur, inq = [], "", False
    i = 0
    while i < len(par):
        ch = par[i]
        cur += ch
        if ch == '"':
            inq = not inq
        if ch in ".!?":
            j = i + 1
            while j < len(par) and par[j] in "\"')":
                cur += par[j]
                if par[j] == '"':
                    inq = not inq
                j += 1
            i = j - 1
            nxt = par[i + 1:].lstrip()
            if (par[i + 1:i + 2] in (" ", "") and (not inq or len(cur) > 160)) and cur.strip():
                if re.match(r"^[A-Z\"']", nxt) or not nxt:
                    out.append(cur.strip())
                    cur = ""
        i += 1
    if cur.strip():
        out.append(cur.strip())
    # join a lone short tail such as 'Amen.' back? keep as is; merge pieces with no letters
    merged = []
    for s in out:
        if merged and len(re.sub(r"[^A-Za-z]", "", s)) < 3:
            merged[-1] += " " + s
        else:
            merged.append(s)
    return merged


def cut_name(src):
    m = re.match(r"cut-(?:s?\d+-)?(.+)\.(?:webp|png)$", os.path.basename(src))
    return m.group(1) if m else os.path.splitext(os.path.basename(src))[0]


# ---------------------------------------------------------------- audio

def read_pcm(path, rate=16000):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(rate), "-f", "s16le", "-"],
                       capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.int16).astype(np.float32) / 32768.0


def boundaries(path, sentences):
    """Times (seconds) where each sentence but the last should end, plus the total length.
    Speech is first trimmed; the cut for sentence k is placed at the quietest moment (smoothed energy)
    near the point where k sentences' worth of text (letters + a little for each comma/stop) has been spoken."""
    rate = 16000
    x = read_pcm(path, rate)
    hop = rate // 100
    n = len(x) // hop
    e = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(axis=1) + 1e-12)
    thr = max(e.max() * 0.03, 1e-4)
    voiced = np.where(e > thr)[0]
    start = int(voiced[0]) if len(voiced) else 0
    end = int(voiced[-1]) + 1 if len(voiced) else n
    k = 3
    sm = np.convolve(e, np.ones(k) / k, mode="same")
    weights = []
    for s in sentences:
        weights.append(len(re.sub(r"[^A-Za-z]", "", s)) + 4 * len(re.findall(r"[,;:]", s)) + 8)
    total = float(sum(weights))
    span = end - start
    # real pauses: stretches where the smoothed energy is far below the speech level (commas, full stops)
    med = float(np.median(e[start:end][e[start:end] > thr])) if end > start else 1.0
    quiet = sm < med * 0.06
    cands, i = [], start + 10
    while i < end - 10:
        if quiet[i]:
            j = i
            while j < end - 10 and quiet[j]:
                j += 1
            if j - i >= 10:                      # at least 0.1 s of near silence
                cands.append(((i + j) / 2.0, 0.0))
            i = j
        else:
            i += 1
    guesses, acc = [], 0.0
    for w in weights[:-1]:
        acc += w
        guesses.append(start + span * acc / total)
    # a fallback for each guess: the quietest point in a window around it
    for g in guesses:
        win = max(25, int(span * 0.09))
        lo, hi = int(max(start + 20, g - win)), int(min(end - 20, g + win))
        if hi > lo:
            seg = sm[lo:hi]
            dist = np.abs(np.arange(lo, hi) - g) / float(win)
            cands.append((lo + int(np.argmin(seg / (seg.max() + 1e-9) + 0.12 * dist)), 0.35))
    cands.sort()
    m, K = len(cands), len(guesses)
    INF = 1e18
    best = [[INF] * m for _ in range(K)]
    back = [[-1] * m for _ in range(K)]
    for c in range(m):
        best[0][c] = abs(cands[c][0] - guesses[0]) / span + cands[c][1]
    for k in range(1, K):
        for c in range(m):
            cost = abs(cands[c][0] - guesses[k]) / span + cands[c][1]
            for q in range(c):
                if cands[c][0] - cands[q][0] < 40 or best[k - 1][q] >= INF:
                    continue
                v = best[k - 1][q] + cost
                if v < best[k][c]:
                    best[k][c], back[k][c] = v, q
    cuts = []
    if K and m:
        c = int(np.argmin(best[K - 1]))
        if best[K - 1][c] < INF:
            for k in range(K - 1, -1, -1):
                cuts.append(cands[c][0] / 100.0)
                c = back[k][c]
            cuts.reverse()
    if len(cuts) != K:
        cuts = [g / 100.0 for g in guesses]
    # keep the cuts in order with at least 0.4 s per sentence
    for i in range(1, len(cuts)):
        cuts[i] = max(cuts[i], cuts[i - 1] + 0.4)
    return cuts, start / 100.0, end / 100.0, n / 100.0


def cut_audio(src, sentences, out_paths):
    if len(sentences) == 1:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", out_paths[0]], check=True)
        return
    cuts, t0, t1, total = boundaries(src, sentences)
    edges = [max(0.0, t0 - 0.12)] + [c for c in cuts] + [min(total, t1 + 0.2)]
    for i, out in enumerate(out_paths):
        a, b = edges[i], edges[i + 1]
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "%.3f" % a, "-to", "%.3f" % b, "-i", src, "-ac", "1",
                        "-c:a", "libmp3lame", "-b:a", "64k", out], check=True)


# ---------------------------------------------------------------- what a character is

BIRDS = {"dove", "raven", "bird", "birds", "eagle", "eagles", "quail", "sparrow", "sparrows", "rooster", "owl", "ravens", "doves", "bat"}
SWIMMERS = {"fish", "whale", "bigfish", "big-fish", "fishes", "dolphin"}
LIGHTS = {"mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune", "splash", "fire", "flame", "flames", "lamp", "lamps", "star", "stars", "sun", "moon", "rainbow", "cloud", "pillar", "light", "bush", "torch", "candle", "lightning"}
OBJECTS = {"ark", "basket", "stone", "stones", "tablets", "tablet", "altar", "boat", "bread", "cross", "coat", "table", "wall", "walls", "tree", "trees",
           "jar", "jars", "pot", "pots", "cup", "scroll", "staff", "rod", "water", "net", "nets", "tent", "tents", "door", "gate", "stable", "manger",
           "ladder", "crown", "sword", "sling", "harp", "tomb", "grave", "boxes", "box", "chest", "bowl", "city", "house", "temple", "tower", "bricks"}
ANIMALS = {"crab", "oyster", "turtle", "otter", "rabbit", "hippo", "adam-tiger", "lion", "lions", "sheep", "lamb", "lambs", "ox", "oxen", "donkey", "camel", "camels", "serpent", "snake", "elephant", "elephants", "goat", "goats",
           "dog", "dogs", "horse", "horses", "cow", "cows", "bull", "pig", "pigs", "frog", "frogs", "locust", "locusts", "bear", "bears", "giraffe", "monkey",
           "rhino", "ram", "calf", "bulls", "mule", "wolf", "fox", "foxes", "lizard", "gnats", "flies", "animals", "animal", "cattle", "herd", "flock"}
GODLY = {"angel", "angels"}
ALIAS = {"man": {"men", "man"}, "woman": {"women", "woman"}, "girl": {"girls", "girl"}, "boy": {"boys", "boy"}, "child": {"children", "child"},
         "soldier": {"soldiers", "soldier"}, "baby": {"baby", "babies"}, "wife": {"wife", "wives"}, "people": {"people", "crowd", "everyone"},
         "bigfish": {"fish"}, "big-fish": {"fish"}, "goliath": {"goliath", "giant"}, "jesus": {"jesus", "lord", "teacher"},
         "angel": {"angel", "angels"}, "shepherds": {"shepherd", "shepherds"}, "disciples": {"disciples", "friends"}}


def tokens(name):
    return [t for t in re.split(r"[-_]", re.sub(r"\d+$", "", name.lower())) if t]


def kind_of(name):
    toks = set(tokens(name)) | {re.sub(r"\d+$", "", name.lower())}
    if toks & GODLY: return "angel"
    if toks & BIRDS: return "bird"
    if toks & SWIMMERS: return "fish"
    if toks & LIGHTS: return "light"
    if toks & OBJECTS: return "object"
    if toks & ANIMALS: return "animal"
    return "person"


def words_of(sentence):
    return set(re.findall(r"[a-z']+", sentence.lower()))


def mentions(name, sentence):
    ws = words_of(sentence)
    for t in tokens(name):
        if len(t) < 3:
            continue
        forms = {t, t + "s", t + "es", t.rstrip("s")}
        if t.endswith("y"):
            forms.add(t[:-1] + "ies")
        forms |= ALIAS.get(t, set())
        if forms & ws:
            return True
    return False


MOVE_VERBS = re.compile(r"\b(walk|walked|walking|ran|run|running|came|come|coming|went|go|going|marched|march|followed|follow|climbed|climb|hurried|"
                        r"rushed|crossed|cross|raced|travelled|traveled|journey|approached|returned|arrived|stepped|danced|jumped)\b", re.I)
EMPHASIS_VERBS = re.compile(r"\b(shouted|cried|called|prayed|sang|praised|raised|lifted|held|threw|struck|stood|bowed|knelt|worshipped|laughed|cheered)\b", re.I)
HIDE_VERBS = re.compile(r"\b(hid|hide|hiding|disappeared|vanished)\b", re.I)
LEFT_WORDS = re.compile(r"\b(left|west)\b", re.I)
RIGHT_WORDS = re.compile(r"\b(right|east)\b", re.I)


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


# ---------------------------------------------------------------- one scene

def build_scene(sid, level, par_text, bg_file, cut_list, design_dir, img_dir, camera_style, story_no):
    """cut_list: Bible cutouts of this page. Returns (scene dict, actors dict to add)."""
    sents = par_text if isinstance(par_text, list) else split_sentences(par_text)
    bgw, bgh = Image.open(os.path.join(design_dir, bg_file)).size
    aspect = bgw / float(bgh)
    actors, cast = {}, []
    infos = []
    for c in cut_list:
        base = os.path.basename(c["src"])
        name = c.get("name") or cut_name(base)
        aid = re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_") + "_" + sid
        w, h = Image.open(os.path.join(design_dir, base)).size
        wfrac = float(c["w"])
        hfrac = wfrac * aspect * h / w                    # height as a share of the background height
        cx, cy = float(c["x"]), float(c["y"])
        feet = clamp(cy + hfrac / 2, 0.1, 0.97)
        size = round(clamp(hfrac, 0.04, 0.95), 3)
        kind = kind_of(name)
        label = re.sub(r"\d+$", "", name).replace("-", " ").replace("_", " ").strip().capitalize() or name
        actors[aid] = {"name": label, "kind": "prop" if kind in ("object", "light") else "character", "size": size,
                       "poses": {"idle": base}}
        infos.append({"id": aid, "name": name, "kind": kind, "x": round(clamp(cx, 0.04, 0.96), 3), "y": round(feet, 3),
                      "action": c.get("action", ""), "w": wfrac, "size": size})
    cues, rows = {}, []
    n_c = [0]

    def new_cue(cue):
        n_c[0] += 1
        key = "c%d" % n_c[0]
        cue["source"] = cue.get("source", "")
        cues[key] = cue
        return key

    seen, moved, entered = {}, {}, set()
    main_actor = None
    for i, text in enumerate(sents):
        keys = []
        named = [a for a in infos if mentions(a["name"], text)]
        if words_of(text) & {"animals", "creatures"}:      # "the animals": every animal on the page
            named += [a for a in infos if a["kind"] in ("animal", "bird", "fish") and a not in named]
        if not main_actor and named:
            main_actor = next((a for a in named if a["kind"] in ("person", "animal")), named[0])
        for a in named:
            aid = a["id"]
            if aid not in seen:
                seen[aid] = i
                if a["kind"] in ("person", "animal") and a["w"] < 0.45:
                    frm = "left" if a["x"] < 0.5 else "right"
                    keys.append(new_cue({"do": "enter", "actor": aid, "from": frm, "pose": "idle", "source": "walks in: first named"}))
                elif a["kind"] in ("bird", "angel"):
                    keys.append(new_cue({"do": "enter", "actor": aid, "from": "top", "pose": "idle", "source": "comes down: first named"}))
                elif a["kind"] in ("light", "object", "fish"):
                    keys.append(new_cue({"do": "enter", "actor": aid, "from": "pop", "pose": "idle", "source": "pops in: first named"}))
                else:
                    keys.append(new_cue({"do": "enter", "actor": aid, "from": "fade", "pose": "idle", "source": "appears: first named"}))
                entered.add(aid)
            else:
                if a["kind"] in ("object", "light"):
                    keys.append(new_cue({"do": "emphasise", "actor": aid, "source": "named again"}))
                elif EMPHASIS_VERBS.search(text):
                    keys.append(new_cue({"do": "emphasise", "actor": aid, "source": "strong verb"}))
                else:
                    keys.append(new_cue({"do": "react", "actor": aid, "pose": "idle", "source": "named again"}))
            # walking: a person or animal that is named with a movement verb takes a few steps (once per sentence)
            if a["kind"] in ("person", "animal") and MOVE_VERBS.search(text) and seen[aid] != i and moved.get(aid, 0) < 2:
                d = 0.09
                if LEFT_WORDS.search(text) and not RIGHT_WORDS.search(text): dx = -d
                elif RIGHT_WORDS.search(text) and not LEFT_WORDS.search(text): dx = d
                else: dx = d if a["x"] < 0.5 else -d
                nx = round(clamp(a["x"] + dx, 0.08, 0.92), 3)
                keys.append(new_cue({"do": "move", "actor": aid, "to": [nx, a["y"]], "pose": "idle", "source": "takes steps"}))
                a["x"] = nx
                moved[aid] = moved.get(aid, 0) + 1
            if HIDE_VERBS.search(text) and a["kind"] in ("person", "animal") and seen[aid] != i:
                keys.append(new_cue({"do": "exit", "actor": aid, "to": "left" if a["x"] < 0.5 else "right", "source": "goes away"}))
        rows.append({"text": text, "cues": keys})
    # the characters never named in the text are simply there when the page opens (they carry no enter cue)
    for a in infos:
        a["x0"] = a["x"]
    # camera: slow moves that fit the page (kept to the first, middle and last sentences)
    cam_keys = {}
    ids = [a["id"] for a in infos if a["kind"] in ("person", "animal", "bird", "angel")]
    focus = (main_actor["id"] if main_actor else (ids[0] if ids else None))
    second = next((i for i in ids if i != focus), None)
    n = len(rows)
    n_k = [0]

    def cam(cue):
        n_k[0] += 1
        k = "k%d" % n_k[0]
        cam_keys[k] = cue
        return k

    style = camera_style % 4
    plan = []
    if focus:
        if style == 0:
            plan = [(0, {"camera": "zoom-in", "focus": focus, "from": 1.0, "to": 1.3, "ms": 2400}),
                    (n // 2, {"camera": "pan", "dir": "right", "amount": 0.12, "ms": 2600}),
                    (n - 1, {"camera": "zoom-out", "from": 1.3, "to": 1.0, "ms": 2200})]
        elif style == 1:
            plan = [(0, {"camera": "pan", "dir": "left", "amount": 0.14, "ms": 3000}),
                    (n // 2, {"camera": "zoom-in", "focus": second or focus, "from": 1.0, "to": 1.35, "ms": 2200}),
                    (n - 1, {"camera": "pan", "dir": "right", "amount": 0.1, "ms": 2200})]
        elif style == 2:
            plan = [(0, {"camera": "zoom-in", "focus": second or focus, "from": 1.0, "to": 1.25, "ms": 2200}),
                    (max(1, n - 2), {"camera": "zoom-in", "focus": focus, "from": 1.25, "to": 1.4, "ms": 2000})]
        else:
            plan = [(0, {"camera": "zoom-out", "focus": focus, "from": 1.35, "to": 1.0, "ms": 2600}),
                    (n // 2, {"camera": "pan", "dir": "left", "amount": 0.1, "ms": 2600})]
    else:  # a view without characters: drift across the landscape, then settle
        plan = [(0, {"camera": "pan", "dir": "right" if camera_style % 2 == 0 else "left", "amount": 0.2, "ms": 3800}),
                (n - 1, {"camera": "zoom-in", "from": 1.0, "to": 1.22, "ms": 2600})]
    used = set()
    for at, cue in plan:
        at = min(at, n - 1)
        if n == 1 and at in used:
            continue
        if at in used and len(plan) > 1 and n > 1:
            # one camera move per sentence
            continue
        used.add(at)
        cue["source"] = "camera plan"
        rows[at]["cues"].append(cam(cue))
    for k, c in cam_keys.items():
        cues[k] = c
    scene = {"id": sid, "title": "", "background": bg_file, "alt": (sents[0] if sents else "")[:140],
             "camera": {"scale": 1.0, "focus": [0.5, 0.5]},
             "cast": [{"actor": a["id"], "pose": "idle", "at": [a["x0"], a["y"]]} for a in infos],
             "cues": cues, "sentences": {level: rows}}
    return scene, actors


# ---------------------------------------------------------------- one story

def convert(repo, n, st, camera_offset):
    dist = os.path.join(repo, "dist")
    folder = "f%02d-%s" % (n, slug(st["title"]))
    out = os.path.join(STORIES, folder)
    if os.path.exists(out):
        shutil.rmtree(out)
    for sub in ("design", "audio", "code"):
        os.makedirs(os.path.join(out, sub))
    imgdir = os.path.join(dist, "assets/images/story-%d" % n)
    copied = set()

    def take(src):
        base = os.path.basename(src)
        if base not in copied:
            shutil.copy(os.path.join(imgdir, base), os.path.join(out, "design", base))
            copied.add(base)
        return base

    sid = "f%02d-%s" % (n, slug(st["title"]))
    scenes, actors, quiz_after = [], {}, {}
    audio_n = {}
    for lv_key, paras, bgs, cuts in (("kg", st["kg"], st["scenes"], st["cutouts"]), ("el", st["el"], st["scenesEl"], st["cutoutsEl"])):
        level = LEVEL_OF[lv_key]
        count = min(len(paras), len(bgs), len(cuts))
        sent_no = 0
        lv_scenes = []
        for i in range(count):
            bg = take(bgs[i])
            for c in cuts[i]:
                take(c["src"])
            scene_id = "%s%d" % ("k" if lv_key == "kg" else "e", i + 1)
            sc, act = build_scene(scene_id, level, paras[i], bg, cuts[i], os.path.join(out, "design"), imgdir, camera_offset + i, n)
            sc["title"] = "Page %d" % (i + 1)
            src_audio = os.path.join(dist, "assets/audio/story%d/s%d-p%d-%s.mp3" % (n, n, i + 1, lv_key))
            rows = sc["sentences"][level]
            names = []
            for r in rows:
                sent_no += 1
                names.append("%s_%s_s%02d.mp3" % (sid, level, sent_no))
            if os.path.exists(src_audio):
                cut_audio(src_audio, [r["text"] for r in rows], [os.path.join(out, "audio", f) for f in names])
                for r, f in zip(rows, names):
                    r["audio"] = f
            else:
                for r, f in zip(rows, names):
                    r["audio"] = f      # no recording: the reader shows text only for a missing file
            actors.update(act)
            lv_scenes.append(sc)
        scenes.extend(lv_scenes)
        audio_n[level] = sent_no
    # the three quiz questions, after pages spread through the story, once per level
    interactions = []
    q = st.get("quiz") or []
    for lv_key in ("kg", "el"):
        lv_sc = [s for s in scenes if s["id"][0] == ("k" if lv_key == "kg" else "e")]
        if not lv_sc:
            continue
        for j, item in enumerate(q):
            at = lv_sc[min(len(lv_sc) - 1, int(round((j + 1) * len(lv_sc) / (len(q) + 1.0))) - 1 if len(lv_sc) > len(q) else j)]
            interactions.append({"id": "q%d%s" % (j + 1, lv_key[0]), "type": "quiz", "afterScene": at["id"], "prompt": item["q"],
                                 "source": "Bible app quiz", "level": 2, "options": item["options"], "answer": item["answer"],
                                 "hint": "Think about what happened in the story."})
    data = {"id": sid, "title": st["title"], "moral": "You can read this story in the Bible: %s." % st["reference"],
            "interactionLevel": 2, "targetWords": {"starter": [], "middle1": []}, "actors": actors, "scenes": scenes,
            "interactions": interactions, "reference": st["reference"], "testament": st.get("testament", "")}
    json.dump(data, open(os.path.join(out, "code", "data.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open(os.path.join(out, "code", "README.md"), "w", encoding="utf-8").write(
        "# %s\n\nMade by stories/reader/tools/convert_bible.py from the Bible stories repo (story %d). Do not edit by hand; run the tool again.\n" % (st["title"], n))
    return folder, data


def convert_creation(repo):
    """Story 1 (Creation) has its own reader in the Bible app: 9 pages, one set of pictures, a sentence-level recording for
    each sentence of both versions. Here the two versions are the same pages with their own sentences."""
    dist = os.path.join(repo, "dist")
    js = ("const fs=require('fs');let s=fs.readFileSync(process.argv[1],'utf8');const i=s.indexOf('const STORY1');"
          "const j=s.indexOf('\\n};',i)+3;const o=eval('('+s.slice(s.indexOf('{',i),j-1).replace(/;\\s*$/,'')+')');process.stdout.write(JSON.stringify(o));")
    o = json.loads(subprocess.run(["node", "-e", js, os.path.join(dist, "story/story1/story1.js")], capture_output=True, check=True).stdout)
    folder = "f01-creation-of-the-world"
    out = os.path.join(STORIES, folder)
    if os.path.exists(out):
        shutil.rmtree(out)
    for sub in ("design", "audio", "code"):
        os.makedirs(os.path.join(out, sub))
    imgdir = os.path.join(dist, "assets/images/story-1")
    copied = set()

    def take(name):
        if name not in copied:
            shutil.copy(os.path.join(imgdir, name), os.path.join(out, "design", name))
            copied.add(name)
        return name

    pages = [p for p in o["pages"] if p["id"].startswith("scene")]
    scenes, actors, count = [], {}, {"starter": 0, "middle1": 0}
    for lv_key, level in (("sentences", "starter"), ("sentencesOld", "middle1")):
        pre = "k" if level == "starter" else "e"
        pn = 0
        for page in pages:
            n = int(page["id"][5:])
            old = level == "middle1" and bool(page.get(lv_key))      # the opening page has only one version
            sents = page[lv_key] if old else page["sentences"]
            audio_names = ["s%d-old-%d.mp3" % (n, i + 1) if old else "s%d-%d.mp3" % (n, i + 1) for i in range(len(sents))]
            parts = [(page["bg"], sents, audio_names, page["layers"])]
            if page.get("bgAlt"):            # Day 1: dark first, then the light comes
                cut = 1 if level == "starter" else 2
                parts = [(page["bgAlt"], sents[:cut], audio_names[:cut], []), (page["bg"], sents[cut:], audio_names[cut:], [])]
            for bgp, ss, an, layers in parts:
                pn += 1
                bg = take(os.path.basename(bgp))
                cuts = []
                for l in layers:
                    base = take(os.path.basename(l["src"]))
                    w, h = Image.open(os.path.join(out, "design", base)).size
                    bgw, bgh = Image.open(os.path.join(out, "design", bg)).size
                    wf = float(l["width"].rstrip("%")) / 100.0
                    hf = wf * (bgw / float(bgh)) * h / w
                    cx = (float(l["left"].rstrip("%")) / 100.0 + wf / 2) if "left" in l else (1 - float(l["right"].rstrip("%")) / 100.0 - wf / 2)
                    cy = (1 - float(l["bottom"].rstrip("%")) / 100.0 - hf / 2) if "bottom" in l else (float(l["top"].rstrip("%")) / 100.0 + hf / 2)
                    # the stage shows the middle 3/4 of a wide picture, so the group is drawn a little closer together
                    cuts.append({"src": base, "name": l["id"], "x": 0.14 + cx * 0.72, "y": cy, "w": wf * 0.9})
                sc, act = build_scene("%s%d" % (pre, pn), level, ss, bg, cuts, os.path.join(out, "design"), imgdir, n * 2 + (1 if level == "starter" else 0), 1)
                sc["title"] = "Page %d" % pn
                rows = sc["sentences"][level]
                for r, a in zip(rows, an):
                    count[level] += 1
                    f = "f01-creation-of-the-world_%s_s%02d.mp3" % (level, count[level])
                    src = os.path.join(dist, "assets/audio/story1/sentences", a)
                    if os.path.exists(src):
                        shutil.copy(src, os.path.join(out, "audio", f))
                    r["audio"] = f
                actors.update(act)
                scenes.append(sc)
    q = []
    last = {lv: [s for s in scenes if s["id"][0] == lv][-1]["id"] for lv in ("k", "e")}
    mid = {lv: [s for s in scenes if s["id"][0] == lv] for lv in ("k", "e")}
    for lv in ("k", "e"):
        L = mid[lv]
        for j, t in enumerate(o["trivia"]):
            opts = [x["label"] for x in t["options"]]
            ans = [x["correct"] for x in t["options"]].index(True)
            at = [L[1]["id"], L[-2]["id"], L[-1]["id"]][j]
            q.append({"id": "q%d%s" % (j + 1, lv), "type": "quiz", "afterScene": at, "prompt": t["question"], "source": "Bible app quiz",
                      "level": 2, "options": opts, "answer": ans, "hint": "Think about what happened in the story."})
    data = {"id": folder, "title": "Creation of the World", "moral": "You can read this story in the Bible: Genesis 1\u20132.",
            "interactionLevel": 2, "targetWords": {"starter": [], "middle1": []}, "actors": actors, "scenes": scenes,
            "interactions": q, "reference": "Genesis 1\u20132", "testament": "old"}
    json.dump(data, open(os.path.join(out, "code", "data.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open(os.path.join(out, "code", "README.md"), "w", encoding="utf-8").write(
        "# Creation of the World\n\nMade by stories/reader/tools/convert_bible.py (story 1) from the Bible stories repo. Do not edit by hand.\n")
    return folder, data


def paint_cover(folder, data, out_path, width=520):
    design = os.path.join(STORIES, folder, "design")
    best = max(data["scenes"][:max(1, len([s for s in data["scenes"] if s["id"][0] == "k"]))], key=lambda s: len(s["cast"]))
    bg = Image.open(os.path.join(design, best["background"])).convert("RGBA")
    k = width / float(bg.width)
    bg = bg.resize((width, round(bg.height * k)), Image.LANCZOS)
    for c in best["cast"]:
        a = data["actors"][c["actor"]]
        im = Image.open(os.path.join(design, a["poses"]["idle"])).convert("RGBA")
        h = round(a["size"] * bg.height)
        w = round(im.width * h / float(im.height))
        im = im.resize((max(1, w), max(1, h)), Image.LANCZOS)
        bg.alpha_composite(im, (round(c["at"][0] * bg.width - w / 2), round(c["at"][1] * bg.height - h)))
    bg.convert("RGB").save(out_path, "WEBP", quality=72, method=6)


def shelf_entry(folder, data, no):
    """Entry for the library app's shelf (books/storybooks-f.js). Pages are the KG pages; the text of the
    other levels fills in when they exist."""
    kg = [s for s in data["scenes"] if s["id"][0] == "k"]
    el = [s for s in data["scenes"] if s["id"][0] == "e"]
    scenes = []
    for i, sc in enumerate(kg):
        k_txt = [r["text"] for r in sc["sentences"]["starter"]]
        e_txt = [r["text"] for r in el[i]["sentences"]["middle1"]] if i < len(el) else k_txt
        bw, bh = Image.open(os.path.join(STORIES, folder, "design", sc["background"])).size
        scenes.append({"id": sc["id"], "title": sc["title"], "bg": sc["background"], "ar": "%d/%d" % (bw, bh), "alt": sc["alt"],
                       "cast": [], "cues": {}, "links": {}, "text": {"starter": k_txt, "easy": k_txt, "middle1": e_txt, "middle2": e_txt}})
    return {"id": "sb-f%02d" % no, "folder": folder, "reader": "stories/reader/index.html#story=%s&from=app" % folder, "no": "F%02d" % no,
            "collection": "bible", "levels": ["starter", "middle1"], "title": data["title"], "moral": data["moral"], "cast": [], "words": {}, "scenes": scenes}


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    repo = sys.argv[1]
    only = [int(a) for a in sys.argv[2:]]
    data = load_data(repo)
    books = []
    covers = os.path.join(ROOT, "books", "covers")
    os.makedirs(covers, exist_ok=True)
    if not only or 1 in only:
        folder, d = convert_creation(repo)
        paint_cover(folder, d, os.path.join(covers, "sb-f01.webp"))
        books.append(shelf_entry(folder, d, 1))
        print("f01 %s: %d pages" % (d["title"], len(d["scenes"])))
    for key in sorted(data, key=int):
        n = int(key)
        if only and n not in only:
            continue
        folder, d = convert(repo, n, data[key], n)
        paint_cover(folder, d, os.path.join(covers, "sb-f%02d.webp" % n))
        books.append(shelf_entry(folder, d, n))
        print("f%02d %s: %d pages, %d sentences" % (n, d["title"], len(d["scenes"]),
                                                    sum(len(r) for s in d["scenes"] for r in s["sentences"].values())))
    if not only:
        with open(os.path.join(ROOT, "books", "storybooks-f.js"), "w", encoding="utf-8") as f:
            f.write("/* Generated by stories/reader/tools/convert_bible.py - do not edit by hand. */\nwindow.AMEN = window.AMEN || {};\n")
            f.write("AMEN.STORYBOOKS = (AMEN.STORYBOOKS || []).concat(")
            json.dump(books, f, ensure_ascii=False, separators=(",", ":"))
            f.write(");\n")


if __name__ == "__main__":
    main()
