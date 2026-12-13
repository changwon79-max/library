"""Check G-series (alphabet) manuscripts: stories/g*/manuscript.json
usage: python3 stories/reader/tools/verify_alpha.py [folder ...]
Checks per level: total words, words per sentence, sentences per scene (s7 Cheer exempt),
refrain at least 3 times, target words in text and on the letter, letter density
(content words starting with the letter: 50%, q/x/z 40%; x counts words containing x),
American spellings, 7 scenes.
"""
import json, os, re, sys, importlib.util

LIMITS = {  # words total (min,max), max words per sentence, sentences per scene (min,max)
    "starter": ((35, 65), 8, (1, 2)),
    "easy": ((70, 130), 12, (1, 3)),
    "middle1": ((120, 170), 14, (2, 3)),
    "middle2": ((170, 260), 20, (2, 4)),
}
TW = {"starter": (3, 4), "easy": (4, 6), "middle1": (6, 8), "middle2": (8, 10)}
LV = ["starter", "easy", "middle1", "middle2"]
STOP = set("""a an the and but so or because is are was were be been am i you he she it we they me him her us them my your his its our their
to of in on at for with from up down out off over under into by as if then than that this these those there here what who how when where why
not no yes do does did can could will would shall should may must has have had very too also just all some any one two three four five six seven eight nine ten
oh look said says say says get got go goes went come came see sees saw let lets let's now day today again said""".split())
AMERICAN = re.compile(r"\b(color|favorite|neighbor|mom|candy|cookie|cookies|flavor|honor|center|gray|yogurt|traveled|realize|organize|apologize|mom's)\b", re.I)


def words(s):
    return re.findall(r"[A-Za-z][A-Za-z'’-]*", s)


def starts(w, letter):
    w = w.lower().strip("'’")
    if letter == "x":
        return "x" in w
    if letter == "q":
        return w.startswith("qu")
    return w.startswith(letter)


def check(st):
    errs, notes = [], []
    L = st["letter"].lower()
    for lv in LV:
        (lo, hi), maxw, (smin, smax) = LIMITS[lv]
        total, content, hit, refr = 0, 0, 0, 0
        text_all = []
        for sc in st["scenes"]:
            ss = sc["sentences"][lv]
            if not (smin <= len(ss) <= smax) and sc["id"] != "s7":
                errs.append("%s %s: %d sentences" % (lv, sc["id"], len(ss)))
            for s in ss:
                w = words(s)
                total += len(w)
                if len(w) > maxw:
                    errs.append("%s %s: %d words: %s" % (lv, sc["id"], len(w), s))
                if s == st["refrain"]:
                    refr += 1
                for x in w:
                    if x.lower() in STOP:
                        continue
                    content += 1
                    hit += starts(x, L)
                text_all.append(s)
                if AMERICAN.search(s):
                    errs.append("American spelling: " + s)
        if not (lo <= total <= hi):
            errs.append("%s: %d words (want %d-%d)" % (lv, total, lo, hi))
        if refr < 3:
            errs.append("%s: refrain only %d times" % (lv, refr))
        joined = " ".join(text_all).lower()
        for t in st["targetWords"][lv]:
            if not re.search(r"\b" + re.escape(t.lower()), joined):
                errs.append("%s: target word %r not in text" % (lv, t))
            if not starts(t, L):
                errs.append("%s: target word %r does not fit letter" % (lv, t))
        a, b = TW[lv]
        if not (a <= len(st["targetWords"][lv]) <= b):
            errs.append("%s: %d target words" % (lv, len(st["targetWords"][lv])))
        dens = hit / max(content, 1)
        notes.append("%s %dw %d%%" % (lv, total, round(dens * 100)))
        need = {"q": 0.4, "x": 0.4, "z": 0.4}.get(L, 0.5)  # qu-, -x and z- words are rare
        if dens < need:
            errs.append("%s: letter density %d%% < %d%%" % (lv, dens * 100, need * 100))
    if len(st["scenes"]) != 7:
        errs.append("scenes: %d" % len(st["scenes"]))
    return errs, notes



def main():
    import glob
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.normpath(os.path.join(here, "..", ".."))
    folders = sys.argv[1:] or sorted(glob.glob(os.path.join(root, "g[0-9][0-9]-*")))
    bad = 0
    for f in folders:
        st = json.load(open(os.path.join(f, "manuscript.json"), encoding="utf-8"))["story"]
        errs, notes = check(st)
        print(os.path.basename(f.rstrip("/")), " | ".join(notes))
        for e in errs:
            print("   !!", e)
        bad += bool(errs)
    print("FAILED %d" % bad if bad else "ALL PASS (%d)" % len(folders))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
