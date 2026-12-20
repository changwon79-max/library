/* ============================================================
   Amen Christian School Library — application logic
   Offline-first. All records live in IndexedDB (amen-library-db).
   ============================================================ */
(function () {
  "use strict";

  const A = window.AMEN;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  const DB_NAME = "amen-library-db";
  const DB_VERSION = 1;
  const STORE_KEYS = {
    books: "id",
    students: "admission_no",
    loans: "id",
    reading: "id",
    challenges: "id",
    quizzes: "bookId",
    scores: "id",
    reports: "id",
    progress: "id",
    meta: "key"
  };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ------------------------------------------------------------
     Illustrated story books
     books/storybooks.js (built by tools/build_storybooks.py from stories/)
     holds every story as scenes: a painted background, the characters in it,
     and the text at four reading levels. Here each one becomes an e-book whose
     pages are scenes, so the shelves, reader, progress and Reading Helper all
     treat it like any other e-book.
     ------------------------------------------------------------ */
  const FABLES = "Aesop's Fables";
  const TALMUD = "Talmud Stories";
  const AFRICAN = "African Folk Tales";
  const EVERYDAY = "Everyday Stories";
  const GOSPEL = "Bible Stories";
  const BIBLE = "More Bible Stories";
  const ALPHABET = "ABC Stories";
  // story-book collections (stories/a.., b.., c.., d.. folders)
  const SB_SETS = {
    aesop: { cat: FABLES, emoji: "", shift: 0, blurb: "An Aesop fable in four reading levels. Lesson: " },
    talmud: { cat: TALMUD, emoji: "📜", shift: 4, blurb: "A Talmud story in four reading levels. Lesson: " },
    african: { cat: AFRICAN, emoji: "🥁", shift: 2, blurb: "An African folk tale in four reading levels. Lesson: " },
    everyday: { cat: EVERYDAY, emoji: "🏡", shift: 6, blurb: "A story from Akello's everyday life, in four reading levels. Lesson: " },
    gospel: { cat: GOSPEL, emoji: "✝️", shift: 3, blurb: "A Bible story in four reading levels. " },
    bible: { cat: BIBLE, emoji: "✝️", shift: 1, blurb: "A Bible story in two reading levels. " },
    alphabet: { cat: ALPHABET, emoji: "🔤", shift: 5, blurb: "A story for one letter of the alphabet, in four reading levels. Lesson: " }
  };
  const SB_CATS = [ALPHABET, FABLES, TALMUD, AFRICAN, EVERYDAY, GOSPEL, BIBLE];
  const SB_LEVELS = [
    { key: "starter", label: "Starter", hint: "Very short sentences" },
    { key: "easy", label: "Easy", hint: "Short sentences" },
    { key: "middle1", label: "Medium", hint: "Longer sentences" },
    { key: "middle2", label: "Challenge", hint: "Rich words and longer sentences" }
  ];
  const SB_EMOJI = { 1: "🐢", 2: "🐺", 3: "🐜", 4: "🦊", 5: "🦁", 6: "🌬️", 7: "🐶", 8: "🪿", 9: "🐦", 10: "🐭",
    11: "🦊", 12: "🐑", 13: "🐱", 14: "🥛", 15: "🐺", 16: "🐶", 17: "🌳", 18: "🦊", 19: "🕊️" };
  const SB_COLORS = ["#2f7a72", "#41518f", "#8a5a2b", "#a3542f", "#2f5d70", "#6a4fc9", "#3f7d4e", "#9a6b1f"];
  const SB_MEDIA_CACHE = "amen-library-media-v1";

  function sbPath(e, file) { return "stories/" + e.folder + "/design/" + file; }
  /* A scene is drawn as a start state (actors that will walk in are still hidden)
     and the player then runs the guide's cues. Still contexts (the paper that is
     turning, reduced motion) show the final state instead. */
  function sbFinalState(sc) {
    const st = {};
    sc.cast.forEach(function (a) { st[a.id] = { x: a.x, y: a.y, pose: a.pose, on: true }; });
    Object.keys(sc.cues).forEach(function (k) {
      const c = sc.cues[k];
      if (!c.a || !st[c.a]) return;
      if (c.t === "enter") st[c.a].on = true;
      if (c.t === "exit") st[c.a].on = false;
      if (c.t === "move") { st[c.a].x = c.x; st[c.a].y = c.y; if (c.pose && sc.cast.some(function (z) { return z.id === c.a && z.poses[c.pose]; })) st[c.a].pose = c.pose; }
    });
    return st;
  }
  function sbSceneHtml(e, sc, mode) {
    const still = mode === "final";
    const fin = still ? sbFinalState(sc) : null;
    const hasEnter = {};
    Object.keys(sc.cues).forEach(function (k) { if (sc.cues[k].t === "enter") hasEnter[sc.cues[k].a] = 1; });
    return '<span class="scene-box" data-scene="' + esc(sc.id) + '" style="--ar:' + sc.arNum.toFixed(4) + ';aspect-ratio:' + sc.ar + '">' +
      '<span class="cam"><img class="scene-bg" src="' + sbPath(e, sc.bg) + '" alt="" decoding="async">' +
      sc.cast.map(function (a) {
        const f = still ? fin[a.id] : { x: a.x, y: a.y, pose: a.pose, on: !hasEnter[a.id] };
        const p = a.poses[f.pose] || a.poses[a.pose] || a.poses[Object.keys(a.poses)[0]];
        return '<img class="scene-actor' + (f.on ? "" : " is-off") + '" data-actor="' + esc(a.id) + '" src="' + sbPath(e, p.img) + '" alt="" decoding="async" draggable="false" style="left:' +
          (f.x * 100) + "%;top:" + (f.y * 100) + "%;width:" + p.w + "%;height:" + p.h + '%">';
      }).join("") + '</span><span class="fx-chip" aria-hidden="true"></span></span>';
  }
  function adoptStorybooks() {
    (A.STORYBOOKS || []).forEach(function (sb) {
      if (A.EBOOKS.some(function (x) { return x.id === sb.id; })) return;
      const n = parseInt(sb.no.slice(1), 10);
      sb.scenes.forEach(function (sc) {
        const m = String(sc.ar).split("/");
        sc.arNum = Number(m[0]) / Number(m[1]);
      });
      const cast = (sb.cast || []).slice(0, 2);
      const set = SB_SETS[sb.collection] || SB_SETS[({ A: "aesop", B: "talmud", C: "african", D: "everyday", E: "gospel", G: "alphabet" })[sb.no.charAt(0)]] || SB_SETS.aesop;
      const book = {
        id: sb.id, folder: sb.folder, title: sb.title, author: set.cat + " · " + sb.no,
        level: set.cat, emoji: set.emoji || SB_EMOJI[n] || "📖", color: SB_COLORS[(n + set.shift) % SB_COLORS.length],
        cover: "books/covers/" + sb.id + ".webp", scenes: sb.scenes, reader: sb.reader || "",
        blurb: set.blurb + sb.moral,
        moral: sb.moral,
        levels: sb.levels || null,
        summary: sb.scenes.map(function (sc) { return (sc.text.easy || sc.text.starter || [])[0]; }).filter(Boolean),
        vocab: [],
        words: (sb.words && (sb.words.easy || sb.words.starter)) || [],
        askSuggestions: cast.map(function (a) { return "What does the " + a + " do?"; }),
        quiz: []
      };
      let cache = null;
      Object.defineProperty(book, "pages", {
        enumerable: true,
        get: function () {
          const lv = sbReadLevel();
          if (!cache || cache.lv !== lv) {
            cache = {
              lv: lv,
              pages: book.scenes.map(function (sc) {
                const lines = sc.text[lv] && sc.text[lv].length ? sc.text[lv] : (sc.text.easy || []);
                return { scene: sc, alt: sc.alt, art: sbSceneHtml(book, sc, "start"), artFinal: sbSceneHtml(book, sc, "final"), lines: lines, links: (sc.links && sc.links[lv]) || [], text: [lines.join(" ")] };
              })
            };
          }
          return cache.pages;
        }
      });
      A.EBOOKS.push(book);
    });
  }
  function sbDefaultLevel(grade) {
    const g = normalizeGrade(grade);
    if (g === "KG" || g === "P1") return "starter";
    if (g === "P2" || g === "P3") return "easy";
    if (g === "P4" || g === "P5") return "middle1";
    if (g === "P6" || g === "P7") return "middle2";
    return "easy";
  }
  function sbLevelStore() { return "amen.readlevel." + (S.student || "guest"); }
  function sbReadLevel() {
    let saved = null;
    try { saved = localStorage.getItem(sbLevelStore()); } catch (err) { /* private mode */ }
    if (saved && SB_LEVELS.some(function (l) { return l.key === saved; })) return saved;
    const st = S.student ? studentById(S.student) : null;
    return sbDefaultLevel(st ? st.grade : "");
  }
  function setReadLevel(key) {
    if (!SB_LEVELS.some(function (l) { return l.key === key; })) return;
    try { localStorage.setItem(sbLevelStore(), key); } catch (err) { /* private mode */ }
    if (S.reader) {
      const e = ebookById(S.reader.bookId);
      $$("#readerOverlay .lv-btn").forEach(function (b) {
        const on = b.getAttribute("data-level") === key;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (e) { paintBase(e, S.reader.page, S.reader.size); }
    }
    render();
  }
  function sbUrls(e) {
    const set = {};
    e.scenes.forEach(function (sc) {
      set[sbPath(e, sc.bg)] = 1;
      sc.cast.forEach(function (a) { Object.keys(a.poses).forEach(function (k) { set[sbPath(e, a.poses[k].img)] = 1; }); });
    });
    return Object.keys(set);
  }
  const PRELOADED = {};
  function preloadScene(e, page) {
    if (!e.scenes || page < 1 || page > e.scenes.length) return;
    const sc = e.scenes[page - 1];
    const urls = [sbPath(e, sc.bg)];
    sc.cast.forEach(function (a) { Object.keys(a.poses).forEach(function (k) { urls.push(sbPath(e, a.poses[k].img)); }); });
    urls.forEach(function (u) {
      if (PRELOADED[u]) return;
      PRELOADED[u] = 1;
      const im = new Image();
      im.src = u;
    });
  }
  // Keep a book's pictures on the device the first time it is opened, so it still reads with no internet.
  function keepStoryOffline(e) {
    if (!e.scenes || !("caches" in window)) return;
    caches.open(SB_MEDIA_CACHE).then(function (cache) {
      return Promise.all(sbUrls(e).map(function (u) {
        return cache.match(u).then(function (hit) { return hit || cache.add(u).catch(function () {}); });
      }));
    }).catch(function () {});
  }

  /* ------------------------------------------------------------
     State
     ------------------------------------------------------------ */
  const S = {
    mode: "kids",          // "kids" | "teacher"
    tab: "home",
    student: null,         // admission_no of the child using this device
    size: "m",             // reader font size: s | m | l
    books: [],
    students: [],
    loans: [],
    reading: [],
    challenges: [],
    quizzes: {},           // bookId -> { bookId, title, questions: [] }
    scores: [],
    reports: [],
    progress: {},          // id -> { id, student, bookId, lastPage, read, readAt }
    meta: {},
    filters: { libq: "", libcat: "All", bookq: "", sq: "", quizq: "", trackerBook: "", trendLevel: "All", libtype: "all", libavail: false, libsort: "popular" },
    flow: 0,               // which story the “Pick your next story” carousel shows
    tutor: { bookId: null, tab: "guide", chat: [], practice: null },
    reader: null,
    loanStudent: null,
    pendingStudentAction: null,
    modalCleanup: null
  };

  /* ------------------------------------------------------------
     Small utilities
     ------------------------------------------------------------ */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function uid(prefix) {
    return (prefix || "id") + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }
  function pad(n, len) { let s = String(n); while (s.length < (len || 2)) s = "0" + s; return s; }
  function toISO(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function isoToday() { return toISO(new Date()); }
  function addDays(iso, n) {
    const p = String(iso).split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return toISO(d);
  }
  function fmtDate(iso) {
    if (!iso) return "—";
    const p = String(iso).split("-").map(Number);
    if (p.length !== 3 || !p[0]) return String(iso);
    return p[2] + " " + MONTHS[p[1] - 1] + " " + p[0];
  }
  function fmtDateTime(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return fmtDate(iso);
    return fmtDate(toISO(d)) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function daysLate(due) {
    if (!due) return 0;
    const today = isoToday();
    if (due >= today) return 0;
    const a = new Date(due + "T00:00:00"), b = new Date(today + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }
  function monthStart(iso) { return iso.slice(0, 8) + "01"; }
  function monthEnd(iso) {
    const p = iso.split("-").map(Number);
    const d = new Date(p[0], p[1], 0);
    return toISO(d);
  }
  function inRange(date, start, end) {
    if (!date) return false;
    if (start && date < start) return false;
    if (end && date > end) return false;
    return true;
  }
  function byTitle(a, b) { return String(a.title).localeCompare(String(b.title)); }

  function toast(message, kind) {
    const root = $("#toastRoot");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast " + (kind || "");
    el.textContent = message;
    root.appendChild(el);
    setTimeout(function () { el.remove(); }, 3600);
  }

  /* ------------------------------------------------------------
     IndexedDB (with an in-memory fallback for locked-down browsers)
     ------------------------------------------------------------ */
  let idb = null;
  let memMode = false;
  const mem = {};

  function openDB() {
    return new Promise(function (resolve, reject) {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function () {
        const db = req.result;
        Object.keys(STORE_KEYS).forEach(function (name) {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: STORE_KEYS[name] });
          }
        });
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error("IndexedDB could not open")); };
      req.onblocked = function () { reject(new Error("IndexedDB is blocked by another tab")); };
    });
  }

  function tx(store, mode) {
    return idb.transaction(store, mode).objectStore(store);
  }

  const DB = {
    init: async function () {
      if (!("indexedDB" in window)) { memMode = true; }
      if (memMode) return;
      try { idb = await openDB(); }
      catch (err) {
        console.warn("IndexedDB unavailable, using in-memory store:", err);
        memMode = true;
      }
      if (memMode) {
        Object.keys(STORE_KEYS).forEach(function (n) { mem[n] = new Map(); });
      }
    },
    all: function (store) {
      if (memMode) return Promise.resolve(Array.from(mem[store].values()));
      return new Promise(function (resolve, reject) {
        const req = tx(store, "readonly").getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { reject(req.error); };
      });
    },
    get: function (store, key) {
      if (memMode) return Promise.resolve(mem[store].get(key));
      return new Promise(function (resolve, reject) {
        const req = tx(store, "readonly").get(key);
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    },
    put: function (store, value) {
      if (memMode) { mem[store].set(value[STORE_KEYS[store]], value); return Promise.resolve(value); }
      return new Promise(function (resolve, reject) {
        const req = tx(store, "readwrite").put(value);
        req.onsuccess = function () { resolve(value); };
        req.onerror = function () { reject(req.error); };
      });
    },
    bulkPut: function (store, values) {
      if (!values.length) return Promise.resolve();
      if (memMode) { values.forEach(function (v) { mem[store].set(v[STORE_KEYS[store]], v); }); return Promise.resolve(); }
      return new Promise(function (resolve, reject) {
        const t = idb.transaction(store, "readwrite");
        const os = t.objectStore(store);
        values.forEach(function (v) { os.put(v); });
        t.oncomplete = function () { resolve(); };
        t.onerror = function () { reject(t.error); };
      });
    },
    del: function (store, key) {
      if (memMode) { mem[store].delete(key); return Promise.resolve(); }
      return new Promise(function (resolve, reject) {
        const req = tx(store, "readwrite").delete(key);
        req.onsuccess = function () { resolve(); };
        req.onerror = function () { reject(req.error); };
      });
    },
    clear: function (store) {
      if (memMode) { mem[store].clear(); return Promise.resolve(); }
      return new Promise(function (resolve, reject) {
        const req = tx(store, "readwrite").clear();
        req.onsuccess = function () { resolve(); };
        req.onerror = function () { reject(req.error); };
      });
    }
  };

  /* ------------------------------------------------------------
     Lookups
     ------------------------------------------------------------ */
  function studentById(no) { return S.students.find(function (s) { return s.admission_no === no; }) || null; }
  function currentStudent() { return S.student ? studentById(S.student) : null; }
  function bookById(id) { return S.books.find(function (b) { return b.id === id; }) || null; }
  function ebookById(id) {
    return A.EBOOKS.find(function (e) { return e.id === id; }) || null;
  }
  function isEbook(book) { return !!book && book.type === "ebook"; }
  function activeLoans(bookId) {
    return S.loans.filter(function (l) { return !l.returnedAt && (!bookId || l.bookId === bookId); });
  }
  function copiesAvailable(book) {
    if (!book || isEbook(book)) return 0;
    return Math.max(0, (Number(book.copies) || 0) - activeLoans(book.id).length);
  }
  function isOverdue(loan) { return !loan.returnedAt && loan.dueAt < isoToday(); }
  function quizFor(bookId) { return S.quizzes[bookId] || null; }
  function progressFor(student, bookId) {
    return S.progress[student + "::" + bookId] || null;
  }
  function studentName(no) { const s = studentById(no); return s ? s.name : no; }
  // "p3", "P.3", "P 3", "Primary 3", "P3A" (a stream letter) -> "P3"; "Nursery" / "KG2" -> "KG".
  // Anything it cannot recognise is returned trimmed, so no information is lost.
  function normalizeGrade(raw) {
    const text = String(raw == null ? "" : raw).trim();
    const g = text.toUpperCase().replace(/[\s.\-_]/g, "");
    if (!g) return "";
    if (/^(KG|KINDER|NURSERY)/.test(g) || /^K\d?$/.test(g)) return "KG";
    const m = g.match(/^(?:P|PRIMARY|CLASS|GRADE)?([1-7])[A-Z]{0,2}$/);
    if (m) return "P" + m[1];
    return text;
  }
  function categoryForGrade(grade) {
    const g = normalizeGrade(grade);
    if (g === "KG" || g === "P1" || g === "P2") return "KG–P2";
    if (g === "P3" || g === "P4" || g === "P5") return "P3–P5";
    if (g === "P6" || g === "P7") return "P6–P7";
    return null;
  }
  // A challenge set for one grade only applies to students of that grade.
  // With no student chosen (or a whole-school challenge) it applies to everyone.
  function challengeAppliesTo(student, challenge) {
    if (!challenge.grade || challenge.grade === "All") return true;
    if (!student) return true;
    return normalizeGrade(student.grade) === normalizeGrade(challenge.grade);
  }
  function challengeWindow(c) {
    return { start: c.start || "0000-01-01", end: c.end || "9999-12-31" };
  }
  function booksFinishedBy(student, start, end) {
    const set = new Set();
    S.reading.forEach(function (r) {
      if (r.student !== student) return;
      if (r.finished === false) return;
      if (inRange(r.date, start, end)) set.add(r.bookId);
    });
    Object.keys(S.progress).forEach(function (k) {
      const p = S.progress[k];
      if (p.student === student && p.read && inRange(p.readAt || "", start, end)) set.add(p.bookId);
    });
    return set;
  }
  function readCount(bookId) {
    let n = 0;
    S.reading.forEach(function (r) { if (r.bookId === bookId && r.finished !== false) n++; });
    Object.keys(S.progress).forEach(function (k) {
      const p = S.progress[k];
      if (p.bookId === bookId && p.read) n++;
    });
    return n;
  }
  function challengeProgress(student, challenge) {
    const w = challengeWindow(challenge);
    return booksFinishedBy(student, w.start, w.end).size;
  }
  function bookCopiesTotal() {
    return S.books.reduce(function (n, b) { return n + (isEbook(b) ? 0 : (Number(b.copies) || 0)); }, 0);
  }
  function paperBooks() { return S.books.filter(function (b) { return !isEbook(b); }); }
  function bestScore(student, bookId) {
    const rows = S.scores.filter(function (s) { return s.student === student && s.bookId === bookId; });
    if (!rows.length) return null;
    return rows.reduce(function (a, b) { return (b.percent > a.percent) ? b : a; });
  }
  function reportFor(student, bookId) {
    const rows = S.reports.filter(function (r) { return r.student === student && r.bookId === bookId; });
    return rows.length ? rows[rows.length - 1] : null;
  }

  /* ------------------------------------------------------------
     Seeding (first run only)
     ------------------------------------------------------------ */
  async function ensureSeed() {
    const seeded = await DB.get("meta", "seeded");
    if (seeded && seeded.value) return;
    const now = new Date().toISOString();
    const books = await DB.all("books");
    if (!books.length) {
      const starter = A.SEED_BOOKS.map(function (b) {
        return { id: b.id, title: b.title, author: b.author, category: b.category, copies: b.copies, type: "paper", addedAt: now };
      });
      A.EBOOKS.forEach(function (e) {
        starter.push({ id: e.id, title: e.title, author: e.author, category: e.level, copies: 0, type: "ebook", addedAt: now });
      });
      await DB.bulkPut("books", starter);
    }
    const students = await DB.all("students");
    if (!students.length) {
      await DB.bulkPut("students", A.SEED_STUDENTS.map(function (s) {
        return { admission_no: s.admission_no, name: s.name, grade: s.grade, createdAt: now };
      }));
    }
    const challenges = await DB.all("challenges");
    if (!challenges.length) {
      const today = isoToday();
      await DB.put("challenges", {
        id: uid("ch"),
        title: A.SEED_CHALLENGE.title,
        goal: A.SEED_CHALLENGE.goal,
        badge: A.SEED_CHALLENGE.badge,
        note: A.SEED_CHALLENGE.note,
        start: monthStart(today),
        end: monthEnd(today),
        grade: "All",
        createdAt: now
      });
    }
    const quizzes = await DB.all("quizzes");
    if (!quizzes.length) {
      await DB.bulkPut("quizzes", A.EBOOKS.filter(function (e) { return e.quiz && e.quiz.length; }).map(function (e) {
        return { bookId: e.id, title: e.title, questions: e.quiz, source: "built-in", updatedAt: now };
      }));
    }
    await DB.put("meta", { key: "seeded", value: true, at: now });
    await DB.put("meta", { key: "appVersion", value: A.APP_VERSION, at: now });
  }

  // Makes sure every built-in e-book has a shelf record and a quiz. Runs on every start and after
  // "Erase all data". It only adds what is missing, so teacher edits to a quiz are never overwritten,
  // and e-books added in a later app version also reach devices that were set up earlier.
  async function ensureBuiltins() {
    const now = new Date().toISOString();
    // One-time clean-up: the temporary sample books (6 e-books, 10 paper books) are gone from the app.
    const cleaned = await DB.get("meta", "sampleBooksRemoved");
    if (!cleaned) {
      const gone = ["eb-001", "eb-002", "eb-003", "eb-004", "eb-005", "eb-006"];
      for (let i = 1; i <= 10; i++) gone.push("ACS-" + String(i).padStart(4, "0"));
      for (const id of gone) { await DB.del("books", id); await DB.del("quizzes", id); }
      await DB.put("meta", { key: "sampleBooksRemoved", value: true, at: now });
    }
    const haveBooks = new Set((await DB.all("books")).map(function (b) { return b.id; }));
    await DB.bulkPut("books", A.EBOOKS.filter(function (e) { return !haveBooks.has(e.id); }).map(function (e) {
      return { id: e.id, title: e.title, author: e.author, category: e.level, copies: 0, type: "ebook", addedAt: now };
    }));
    const haveQuizzes = new Set((await DB.all("quizzes")).map(function (q) { return q.bookId; }));
    await DB.bulkPut("quizzes", A.EBOOKS.filter(function (e) { return e.quiz && e.quiz.length && !haveQuizzes.has(e.id); }).map(function (e) {
      return { bookId: e.id, title: e.title, questions: e.quiz, source: "built-in", updatedAt: now };
    }));
  }

  async function loadAll() {
    S.books = (await DB.all("books")).sort(byTitle).filter(function (b) {
      // A story book whose story is not connected to the story reader yet stays off the shelves
      // (its record is kept, so it comes back as soon as that story is connected).
      return !(isEbook(b) && /^sb-/.test(String(b.id)) && !ebookById(b.id));
    });
    S.students = (await DB.all("students")).sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
    S.loans = await DB.all("loans");
    S.reading = await DB.all("reading");
    S.challenges = await DB.all("challenges");
    const quizRows = await DB.all("quizzes");
    S.quizzes = {};
    quizRows.forEach(function (q) { S.quizzes[q.bookId] = q; });
    S.scores = await DB.all("scores");
    S.reports = await DB.all("reports");
    S.progress = {};
    (await DB.all("progress")).forEach(function (p) { S.progress[p.id] = p; });
    const metaRows = await DB.all("meta");
    S.meta = {};
    metaRows.forEach(function (m) { S.meta[m.key] = m.value; });
  }

  /* ------------------------------------------------------------
     Header, tabs and router
     ------------------------------------------------------------ */
  const KIDS_NAV = [
    ["home", "Discover", "🏠"],
    ["library", "Browse", "🔎"],
    ["shelf", "My Shelf", "🎒"],
    ["challenges", "Challenges", "🏅"],
    ["tutor", "Reading Helper", "🦉"]
  ];
  const TEACHER_NAV = [
    ["dashboard", "Dashboard", "📊"],
    ["books", "Books", "📚"],
    ["loans", "Borrow & Return", "🔁"],
    ["students", "Students", "🧑‍🎓"],
    ["challenges", "Challenges", "🏅"],
    ["quizzes", "Quizzes", "✅"],
    ["progress", "Tracker", "📈"],
    ["settings", "Settings", "⚙️"]
  ];
  function navFor(mode) { return mode === "teacher" ? TEACHER_NAV : KIDS_NAV; }

  function renderHeader() {
    const line = $("#versionLine");
    if (line) {
      line.textContent = "v" + A.APP_VERSION + " · " + S.books.length + " books · " + S.students.length + " students";
      line.title = paperBooks().length + " paper books (" + bookCopiesTotal() + " copies) + " +
        A.EBOOKS.length + " e-books · " + S.students.length + " students on this device";
    }
    const chip = $("#studentChip");
    const chipText = $("#studentChipText");
    const st = currentStudent();
    if (chip && chipText) {
      chipText.textContent = st ? st.name + " · " + (st.grade || "—") : "Choose student";
      chip.classList.toggle("is-empty", !st);
      chip.title = st ? "Reading as " + st.name + " (" + st.admission_no + ") — tap to switch" : "Choose which student is using this device";
    }
    const modeBtn = $("#modeBtn");
    if (modeBtn) modeBtn.textContent = S.mode === "teacher" ? "Kids View" : "Teacher Desk";
    document.body.classList.toggle("mode-teacher", S.mode === "teacher");
  }

  function renderTabs() {
    const tabs = $("#tabs");
    if (!tabs) return;
    const nav = navFor(S.mode);
    tabs.innerHTML = nav.map(function (item) {
      const active = item[0] === S.tab ? " active" : "";
      return '<button type="button" class="tab' + active + '" data-action="go" data-tab="' + item[0] +
        '" aria-current="' + (active ? "page" : "false") + '"><span aria-hidden="true">' + item[2] + "</span>" + esc(item[1]) + "</button>";
    }).join("");
  }

  function setMode(mode) {
    S.mode = mode;
    localStorage.setItem("amen.mode", mode);
    const nav = navFor(mode);
    if (!nav.some(function (n) { return n[0] === S.tab; })) S.tab = nav[0][0];
    render({ resetScroll: true });
  }

  function go(tab) {
    const nav = navFor(S.mode);
    if (!nav.some(function (n) { return n[0] === tab; })) return;
    S.tab = tab;
    render({ resetScroll: true });
  }

  /* ------------------------------------------------------------
     Render loop
     ------------------------------------------------------------ */
  function render(opts) {
    opts = opts || {};
    const active = document.activeElement;
    const focusId = active && active.id ? active.id : null;
    const caret = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
    const scroll = opts.resetScroll ? 0 : window.scrollY;

    renderHeader();
    renderTabs();
    const main = $("#main");
    if (main) main.innerHTML = viewFor();
    if (S.reader) renderReader();
    if (!opts.resetScroll) window.scrollTo(0, scroll);

    if (focusId) {
      const el = document.getElementById(focusId);
      if (el && typeof el.focus === "function") {
        el.focus();
        if (caret != null && typeof el.setSelectionRange === "function") {
          try { el.setSelectionRange(caret, caret); } catch (e) { /* not a text field */ }
        }
      }
    }
  }

  function viewFor() {
    if (S.mode === "teacher") {
      switch (S.tab) {
        case "dashboard": return viewTeacherDashboard();
        case "books": return viewTeacherBooks();
        case "loans": return viewTeacherLoans();
        case "students": return viewTeacherStudents();
        case "challenges": return viewTeacherChallenges();
        case "quizzes": return viewTeacherQuizzes();
        case "progress": return viewTeacherProgress();
        case "settings": return viewTeacherSettings();
        default: return viewTeacherDashboard();
      }
    }
    switch (S.tab) {
      case "home": return viewKidsHome();
      case "library": return viewKidsLibrary();
      case "shelf": return viewKidsShelf();
      case "challenges": return viewKidsChallenges();
      case "tutor": return viewKidsTutor();
      default: return viewKidsHome();
    }
  }
  /* ------------------------------------------------------------
     Student picker + shared bits
     ------------------------------------------------------------ */
  function studentPrompt(message) {
    return '<div class="empty"><span class="empty-icon">👋</span>' + esc(message || "Choose your name first.") +
      '<div class="mt"><button type="button" class="btn" data-action="open-student-picker">Choose student</button></div></div>';
  }

  function openStudentPicker(title) {
    const body = '' +
      '<div class="search-box"><input type="search" id="pickSearch" placeholder="Search name or admission no" autocomplete="off"></div>' +
      '<div id="pickResults" class="row mt"></div>' +
      '<p class="field-hint mt">Students are registered by a teacher. Admission number is the student key.</p>';
    openModal({
      title: title || "Who is using this device?",
      sub: "Pick your name so your loans, reading and badges follow you.",
      body: body,
      wide: false
    });
    renderPickResults("");
    const input = $("#pickSearch");
    if (input) {
      input.addEventListener("input", function () { renderPickResults(input.value); });
      input.focus();
    }
  }

  function renderPickResults(q) {
    const box = $("#pickResults");
    if (!box) return;
    const needle = String(q || "").trim().toLowerCase();
    const rows = S.students.filter(function (s) {
      if (!needle) return true;
      return String(s.name).toLowerCase().indexOf(needle) >= 0 ||
        String(s.admission_no).toLowerCase().indexOf(needle) >= 0;
    }).slice(0, 30);
    if (!rows.length) {
      box.innerHTML = '<p class="muted small">No student matches “' + esc(q) + '”.</p>';
      return;
    }
    box.innerHTML = rows.map(function (s) {
      return '<button type="button" class="btn ' + (S.student === s.admission_no ? "" : "btn-subtle") +
        '" data-action="pick-student" data-student="' + esc(s.admission_no) + '">' +
        esc(s.name) + ' <span class="small" style="opacity:.7">· ' + esc(s.grade || "—") + "</span></button>";
    }).join("");
  }

  async function pickStudent(no) {
    const st = studentById(no);
    if (!st) return;
    S.student = no;
    localStorage.setItem("amen.student", no);
    closeModal();
    const action = S.pendingStudentAction;
    S.pendingStudentAction = null;
    render();
    toast("Reading as " + st.name, "ok");
    if (typeof action === "function") {
      try { await action(no); } catch (err) { console.error(err); toast("Something went wrong.", "bad"); }
    }
  }

  async function requireStudent(cb) {
    if (S.student && studentById(S.student)) {
      await cb(S.student);
      return true;
    }
    S.pendingStudentAction = cb;
    openStudentPicker("Choose your name to continue");
    return false;
  }

  // Each reading level has its own colour (see [data-level] in styles.css).
  function levelKey(cat) {
    return ({ "KG–P2": "kg", "P3–P5": "mid", "P6–P7": "up", "Reference": "ref", "Aesop's Fables": "fable", "Talmud Stories": "talmud", "African Folk Tales": "african", "Everyday Stories": "everyday", "More Bible Stories": "bible", "ABC Stories": "alphabet" })[cat] || "";
  }
  function levelAttr(cat) {
    const k = levelKey(cat);
    return k ? ' data-level="' + k + '"' : "";
  }
  function categoryChip(cat) {
    return '<span class="chip lv"' + levelAttr(cat) + ">" + esc(cat) + "</span>";
  }

  function emptyState(icon, text, actionHtml) {
    return '<div class="empty"><span class="empty-icon">' + icon + "</span>" + text +
      (actionHtml ? '<div class="mt">' + actionHtml + "</div>" : "") + "</div>";
  }

  /* ------------------------------------------------------------
     Covers, level bands and book cards (story-library style)
     Every book gets a painted cover: e-books use their own colour and
     picture, paper books get a colour from their ID and their title
     printed on the front, so the shelf looks like a real shelf.
     ------------------------------------------------------------ */
  const LEVELS = [
    { cat: "KG–P2", n: 1, name: "First Readers", note: "KG – P2 · short sentences, big pictures" },
    { cat: "P3–P5", n: 2, name: "Growing Readers", note: "P3 – P5 · longer stories, new words" },
    { cat: "P6–P7", n: 3, name: "Confident Readers", note: "P6 – P7 · chapters and big ideas" },
    { cat: ALPHABET, n: 0, tag: "Illustrated", name: "ABC Stories", note: "One story for every letter, A to Z · four reading levels in every book" },
    { cat: FABLES, n: 0, tag: "Illustrated", name: "Aesop's Fables", note: "Picture stories · four reading levels in every book" },
    { cat: TALMUD, n: 0, tag: "Illustrated", name: "Talmud Stories", note: "Wisdom stories · four reading levels in every book" },
    { cat: AFRICAN, n: 0, tag: "Illustrated", name: "African Folk Tales", note: "Tales from Africa · four reading levels in every book" },
    { cat: EVERYDAY, n: 0, tag: "Illustrated", name: "Everyday Stories", note: "Akello's life in Soroti · four reading levels in every book" },
    { cat: GOSPEL, n: 0, tag: "Illustrated", name: "Bible Stories", note: "70 stories from Genesis to Revelation · four reading levels in every book" },
    { cat: BIBLE, n: 0, tag: "Illustrated", name: "More Bible Stories", note: "From the Bible picture app · two reading levels in every book" },
    { cat: "Reference", n: 0, tag: "Look it up", name: "Reference", note: "Dictionaries, atlases and fact books" }
  ];
  const COVER_COLORS = ["#2f6f8f", "#8a4f7d", "#3f7d4e", "#b0563a", "#41518f", "#6a4fc9", "#2f7a72", "#9a6b1f", "#b23a5b"];
  const CAT_EMOJI = { "KG–P2": "🧸", "P3–P5": "🦁", "P6–P7": "🧭", "Reference": "🗺️" };

  function levelInfo(cat) { return LEVELS.find(function (l) { return l.cat === cat; }) || null; }
  function levelBand(cat) {
    const l = levelInfo(cat);
    if (!l) return esc(cat || "");
    return l.n ? "Level " + l.n + " · " + esc(cat) : esc(l.name);
  }
  function hashStr(s) {
    let h = 0;
    s = String(s);
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function coverImage(b) {
    const e = b && isEbook(b) ? ebookById(b.id) : null;
    return e && e.cover ? e.cover : "";
  }
  function bookLook(b) {
    const e = b && isEbook(b) ? ebookById(b.id) : null;
    if (e) return { color: e.color, emoji: e.emoji, ebook: true };
    return { color: COVER_COLORS[hashStr(b.id) % COVER_COLORS.length], emoji: CAT_EMOJI[b.category] || "📕", ebook: false };
  }
  function coverArt(b, size) {
    const look = bookLook(b);
    const img = coverImage(b);
    if (img) {
      return '<span class="cover cover-img' + (size ? " cover-" + size : "") + '" style="--c:' + esc(look.color) + '" aria-hidden="true">' +
        '<img src="' + esc(img) + '" alt="" loading="lazy" decoding="async"></span>';
    }
    return '<span class="cover' + (size ? " cover-" + size : "") + (look.ebook ? "" : " cover-paper") +
      '" style="--c:' + esc(look.color) + '" aria-hidden="true">' +
      '<span class="cover-emoji">' + look.emoji + "</span>" +
      (look.ebook ? "" : '<span class="cover-title">' + esc(b.title) + "</span>") +
      "</span>";
  }
  function daysUntil(iso) {
    const a = new Date(isoToday() + "T00:00:00");
    const b = new Date(iso + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }
  function dueText(due) {
    const late = daysLate(due);
    if (late) return late + " day" + (late > 1 ? "s" : "") + " late";
    const d = daysUntil(due);
    return d <= 0 ? "due today" : d === 1 ? "due tomorrow" : "in " + d + " days";
  }
  function myLoanOf(bookId) {
    if (!S.student) return null;
    return activeLoans(bookId).find(function (l) { return l.student === S.student; }) || null;
  }
  function bookStatus(b) {
    if (isEbook(b)) {
      const p = S.student ? progressFor(S.student, b.id) : null;
      if (p && p.read) return { cls: "done", text: "Read ✓" };
      if (p && p.lastPage) return { cls: "going", text: "Page " + p.lastPage };
      return { cls: "online", text: "Read now" };
    }
    if (myLoanOf(b.id)) return { cls: "mine", text: "With you" };
    const avail = copiesAvailable(b);
    return avail > 0 ? { cls: "in", text: avail + " on shelf" } : { cls: "out", text: "All out" };
  }
  function readPercent(b) {
    if (!isEbook(b) || !S.student) return null;
    const e = ebookById(b.id);
    const p = progressFor(S.student, b.id);
    if (!e || !p || !(p.lastPage || p.read)) return null;
    return p.read ? 100 : Math.max(4, Math.round((p.lastPage - 1) / e.pages.length * 100));
  }
  function bookCard(b) {
    const n = readCount(b.id);
    const st = bookStatus(b);
    const pct = readPercent(b);
    return '<article class="bk"' + levelAttr(b.category) + ">" +
      coverArt(b) +
      '<div class="bk-band">' + levelBand(b.category) + "</div>" +
      '<div class="bk-body">' +
        '<h4 class="bk-title"><button type="button" class="bk-link" data-action="open-book" data-book="' + esc(b.id) + '">' + esc(b.title) + "</button></h4>" +
        '<div class="bk-author">' + esc(b.author || "—") + "</div>" +
        '<div class="bk-foot"><span class="bk-reads" title="Times read on this device">📖 ' + n + "</span>" +
          '<span class="bk-status s-' + st.cls + '">' + st.text + "</span></div>" +
      "</div>" +
      (pct != null ? '<div class="card-progress" title="Reading progress"><span style="width:' + pct + '%"></span></div>' : "") +
      "</article>";
  }
  function shelf(id, title, sub, books, seeAll) {
    if (!books.length) return "";
    return '<section class="shelf" aria-labelledby="' + id + 'H">' +
      '<div class="shelf-head"><div><h3 class="shelf-title" id="' + id + 'H">' + title + "</h3>" +
        (sub ? '<p class="shelf-sub">' + sub + "</p>" : "") + "</div>" +
        '<div class="shelf-ctrl">' +
          (seeAll ? '<button type="button" class="link-btn" data-action="browse" ' + seeAll + ">See all →</button>" : "") +
          '<button type="button" class="round-btn" data-action="shelf-scroll" data-row="' + id + '" data-dir="-1" aria-label="Scroll left">‹</button>' +
          '<button type="button" class="round-btn" data-action="shelf-scroll" data-row="' + id + '" data-dir="1" aria-label="Scroll right">›</button>' +
        "</div></div>" +
      '<div class="shelf-row" id="' + id + '">' + books.map(bookCard).join("") + "</div>" +
      "</section>";
  }

  /* ------------------------------------------------------------
     “Pick your next story!” — a cover-flow carousel of e-books.
     The cards stay in the page and only change position, so moving
     left or right is a smooth slide rather than a re-draw.
     ------------------------------------------------------------ */
  function flowList() {
    return A.EBOOKS.map(function (e, i) {
      return { b: bookById(e.id) || { id: e.id, title: e.title, author: e.author, category: e.level, type: "ebook" }, n: readCount(e.id), i: i };
    }).sort(function (a, b) {
      return (b.n - a.n) || ((coverImage(b.b) ? 1 : 0) - (coverImage(a.b) ? 1 : 0)) || (a.i - b.i);
    }).map(function (x) { return x.b; });
  }
  function flowOffset(idx, cur, n) {
    let d = ((idx - cur) % n + n) % n;
    if (d > n / 2) d -= n;
    return d;
  }
  function flowInfo(b) {
    const e = ebookById(b.id);
    const p = S.student ? progressFor(S.student, b.id) : null;
    return '<h3 class="flow-name">' + esc(b.title) + "</h3>" +
      '<p class="flow-blurb">' + esc(e ? e.blurb : "") + "</p>" +
      '<div class="flow-actions">' +
        '<button type="button" class="btn" data-action="open-reader" data-book="' + esc(b.id) + '">' + (p && p.lastPage && !p.read ? "Keep reading" : "Read this story") + "</button>" +
        '<button type="button" class="btn btn-ghost" data-action="open-book" data-book="' + esc(b.id) + '">About the book</button>' +
      "</div>";
  }
  function pickFlowSection() {
    const list = flowList();
    const n = list.length;
    if (!n) return "";
    const cur = ((S.flow || 0) % n + n) % n;
    return '<section class="flow-wrap" aria-labelledby="flowH">' +
      '<h3 class="flow-head" id="flowH">Pick your next story!</h3>' +
      '<div class="flow" id="flow" data-count="' + n + '">' +
        '<button type="button" class="flow-arrow prev" data-action="flow-step" data-dir="-1" aria-label="Previous story">‹</button>' +
        list.map(function (b, idx) {
          const d = flowOffset(idx, cur, n);
          return '<button type="button" class="flow-card" data-action="flow-card" data-i="' + idx + '" data-book="' + esc(b.id) + '" data-pos="' + Math.max(-3, Math.min(3, d)) + '"' +
            levelAttr(b.category) + ' aria-label="' + esc(b.title) + '"' + (d === 0 ? "" : ' tabindex="-1"') + ">" +
            coverArt(b) +
            '<span class="bk-band">' + levelBand(b.category) + "</span>" +
            '<span class="flow-card-body"><span class="bk-title">' + esc(b.title) + '</span><span class="bk-author">' + esc(b.author || "") + "</span>" +
              '<span class="bk-foot"><span class="bk-reads">📖 ' + readCount(b.id) + '</span><span class="bk-status s-' + bookStatus(b).cls + '">' + bookStatus(b).text + "</span></span></span>" +
          "</button>";
        }).join("") +
        '<button type="button" class="flow-arrow next" data-action="flow-step" data-dir="1" aria-label="Next story">›</button>' +
      "</div>" +
      '<div class="flow-info" id="flowInfo" aria-live="polite">' + flowInfo(list[cur]) + "</div>" +
      "</section>";
  }
  function flowMove(to) {
    const list = flowList();
    const n = list.length;
    if (!n) return;
    S.flow = ((to % n) + n) % n;
    const box = document.getElementById("flow");
    if (!box) { render(); return; }
    $$(".flow-card", box).forEach(function (el) {
      const d = flowOffset(Number(el.getAttribute("data-i")), S.flow, n);
      el.setAttribute("data-pos", String(Math.max(-3, Math.min(3, d))));
      if (d === 0) el.removeAttribute("tabindex"); else el.setAttribute("tabindex", "-1");
    });
    const info = document.getElementById("flowInfo");
    if (info) info.innerHTML = flowInfo(list[S.flow]);
  }

  /* ------------------------------------------------------------
     Kids — Discover (home)
     ------------------------------------------------------------ */
  function heroSection(st) {
    const fanBooks = flowList().slice(0, 3);
    const fan = '<div class="hero-fan" aria-hidden="true">' + fanBooks.map(function (b, k) {
      return '<div class="fan fan-' + k + '">' + coverArt(b, "lg") + "</div>";
    }).join("") + "</div>";
    const search = '<form class="hero-search" data-form="search" role="search">' +
      '<input type="search" name="q" placeholder="Search for a story, author or book ID" aria-label="Search books" autocomplete="off">' +
      '<button type="submit" class="btn btn-gold">Search</button></form>';
    if (!st) {
      return '<section class="sw-hero">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow">Amen Christian School Library</p>' +
          "<h2>A story for every reader.</h2>" +
          "<p>Read e-books right here, borrow paper books from our shelves, take quizzes and collect reading badges.</p>" +
          search +
          '<div class="hero-actions">' +
            '<button type="button" class="btn btn-light" data-action="open-student-picker">👋 Choose your name</button>' +
            '<button type="button" class="link-btn light" data-action="toggle-mode">I am a teacher →</button>' +
          "</div>" +
        "</div>" + fan + "</section>";
    }
    const no = st.admission_no;
    const finished = booksFinishedBy(no, null, null).size;
    const atHome = activeLoans().filter(function (l) { return l.student === no; }).length;
    return '<section class="sw-hero">' +
      '<div class="hero-copy">' +
        '<p class="eyebrow">' + esc(st.grade || "") + " · " + esc(no) + "</p>" +
        "<h2>Hello, " + esc(st.name.split(" ")[0]) + "! 👋</h2>" +
        "<p>What would you like to read today?</p>" +
        search +
        '<div class="hero-stats">' +
          '<span class="hstat"><b>' + finished + "</b> book" + (finished === 1 ? "" : "s") + " finished</span>" +
          '<button type="button" class="hstat" data-action="go" data-tab="shelf"><b>' + atHome + "</b> at home with you</button>" +
          '<button type="button" class="hstat" data-action="go" data-tab="challenges"><b>' + S.scores.filter(function (s) { return s.student === no; }).length + "</b> quiz" + (S.scores.filter(function (s) { return s.student === no; }).length === 1 ? "" : "zes") + " taken</button>" +
        "</div>" +
      "</div>" + fan + "</section>";
  }

  function meStrip(st) {
    const no = st.admission_no;
    const myLoans = activeLoans().filter(function (l) { return l.student === no; });
    const overdue = myLoans.filter(isOverdue);
    const today = isoToday();
    const ch = S.challenges.filter(function (c) { return inRange(today, c.start, c.end) && challengeAppliesTo(st, c); })[0];

    let cont = null;
    Object.keys(S.progress).forEach(function (k) {
      const p = S.progress[k];
      if (p.student === no && !p.read && p.lastPage > 0 && ebookById(p.bookId)) {
        if (!cont || String(p.updatedAt || "") > String(cont.updatedAt || "")) cont = p;
      }
    });

    let out = "";
    if (overdue.length) {
      const b = bookById(overdue[0].bookId);
      out += '<div class="notice bad me-alert"><span aria-hidden="true">⏰</span><div><b>Please bring back “' + esc(b ? b.title : overdue[0].bookId) + "”.</b> It is " +
        dueText(overdue[0].dueAt) + (overdue.length > 1 ? ", and you have " + (overdue.length - 1) + " more late book" + (overdue.length > 2 ? "s" : "") : "") + ".</div></div>";
    }
    const contCard = cont
      ? (function () {
          const b = bookById(cont.bookId);
          const e = ebookById(cont.bookId);
          const pct = Math.max(4, Math.round((cont.lastPage - 1) / e.pages.length * 100));
          return '<article class="me-card">' + coverArt(b, "sm") +
            '<div class="me-body"><div class="me-label">Continue reading</div><div class="me-title">' + esc(e.title) + "</div>" +
            '<div class="small muted">Page ' + cont.lastPage + " of " + e.pages.length + "</div>" +
            '<div class="card-progress inline"><span style="width:' + pct + '%"></span></div>' +
            '<button type="button" class="btn btn-sm" data-action="open-reader" data-book="' + esc(e.id) + '">Keep reading</button></div></article>';
        })()
      : "";
    const chCard = ch
      ? (function () {
          const prog = Math.min(challengeProgress(no, ch), ch.goal);
          const pct = Math.min(100, Math.round(prog / Math.max(1, ch.goal) * 100));
          const done = prog >= ch.goal;
          return '<article class="me-card challenge' + (done ? " done" : "") + '"><div class="me-badge" aria-hidden="true">' + (done ? "🏆" : "🏅") + "</div>" +
            '<div class="me-body"><div class="me-label">Reading challenge</div><div class="me-title">' + esc(ch.title) + "</div>" +
            '<div class="small muted">' + (done ? esc(ch.badge || "Badge earned") + " — well done!" : prog + " of " + ch.goal + " books · ends " + fmtDate(ch.end)) + "</div>" +
            '<div class="card-progress inline gold"><span style="width:' + Math.max(4, pct) + '%"></span></div>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-action="go" data-tab="challenges">See my badges</button></div></article>';
        })()
      : "";
    if (contCard || chCard) out += '<div class="me-strip">' + contCard + chCard + "</div>";
    return out;
  }

  function levelTiles() {
    return '<section class="levels" aria-labelledby="levelsH">' +
      '<div class="shelf-head"><div><h3 class="shelf-title" id="levelsH">Find your reading level</h3>' +
      '<p class="shelf-sub">Start where reading feels comfortable, then climb up.</p></div></div>' +
      '<div class="level-grid">' + LEVELS.map(function (l) {
        const count = S.books.filter(function (b) { return b.category === l.cat; }).length;
        return '<button type="button" class="level-tile"' + levelAttr(l.cat) + ' data-action="browse" data-cat="' + esc(l.cat) + '">' +
          '<span class="lt-num">' + (l.n ? "Level " + l.n : l.tag) + "</span>" +
          '<span class="lt-name">' + esc(l.name) + "</span>" +
          '<span class="lt-note">' + esc(l.note) + "</span>" +
          '<span class="lt-count">' + count + " book" + (count === 1 ? "" : "s") + " →</span></button>";
      }).join("") + "</div></section>";
  }

  function viewKidsHome() {
    const st = currentStudent();
    const abc = S.books.filter(function (b) { return b.category === ALPHABET; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const fables = S.books.filter(function (b) { return b.category === FABLES; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const talmud = S.books.filter(function (b) { return b.category === TALMUD; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const african = S.books.filter(function (b) { return b.category === AFRICAN; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const everyday = S.books.filter(function (b) { return b.category === EVERYDAY; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const gospel = S.books.filter(function (b) { return b.category === GOSPEL; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const bible = S.books.filter(function (b) { return b.category === BIBLE; }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    const ebooks = S.books.filter(function (b) { return isEbook(b) && SB_CATS.indexOf(b.category) < 0; }).sort(function (a, b) { return readCount(b.id) - readCount(a.id) || byTitle(a, b); });
    const paper = paperBooks().slice().sort(function (a, b) {
      return ((copiesAvailable(b) > 0) - (copiesAvailable(a) > 0)) || byTitle(a, b);
    });
    const cat = st ? categoryForGrade(st.grade) : "";
    const forYou = cat ? S.books.filter(function (b) { return b.category === cat; }).sort(byTitle) : [];
    return heroSection(st) +
      (st ? meStrip(st) : "") +
      pickFlowSection() +
      (forYou.length ? shelf("rowYou", "Picked for " + esc(st.grade || "your class"), "Books at " + levelBand(cat) + ", the right level for you.", forYou, 'data-cat="' + esc(cat) + '"') : "") +
      (abc.length ? shelf("rowAbc", "ABC Stories", "One story for every letter, from Abi Ant to Zawadi Zebra. Listen for the first sound!", abc, 'data-cat="' + esc(ALPHABET) + '"') : "") +
      shelf("rowFables", "Aesop's Fables", "Picture stories with a lesson. Choose your reading level on the book page.", fables, 'data-cat="' + esc(FABLES) + '"') +
      (talmud.length ? shelf("rowTalmud", "Talmud Stories", "Wisdom stories from the Talmud. Choose your reading level on the book page.", talmud, 'data-cat="' + esc(TALMUD) + '"') : "") +
      (african.length ? shelf("rowAfrican", "African Folk Tales", "Folk tales from across Africa. Choose your reading level on the book page.", african, 'data-cat="' + esc(AFRICAN) + '"') : "") +
      (everyday.length ? shelf("rowEveryday", "Everyday Stories", "Akello's days at home and school in Soroti. Choose your reading level on the book page.", everyday, 'data-cat="' + esc(EVERYDAY) + '"') : "") +
      (gospel.length ? shelf("rowGospel", "Bible Stories", "70 Bible stories, from Creation to Jesus coming again. Choose your reading level on the book page.", gospel, 'data-cat="' + esc(GOSPEL) + '"') : "") +
      (bible.length ? shelf("rowBible", "More Bible Stories", "Stories from the Bible picture app. Choose your reading level on the book page.", bible, 'data-cat="' + esc(BIBLE) + '"') : "") +
      shelf("rowRead", "More stories to read now", "E-books that open straight away — no internet needed.", ebooks, 'data-type="ebook"') +
      levelTiles() +
      shelf("rowPaper", "Borrow from our shelves", "Paper books in the school library. Tap a book to see if a copy is free.", paper, 'data-type="paper"');
  }

  /* ------------------------------------------------------------
     Book page (opens over any list)
     ------------------------------------------------------------ */
  function openBookDetail(id) {
    const b = bookById(id);
    if (!b) { toast("That book is not on this device.", "bad"); return; }
    const e = isEbook(b) ? ebookById(b.id) : null;
    const quiz = quizFor(b.id);
    const n = readCount(b.id);
    const l = levelInfo(b.category);
    let status = "";
    let main = "";
    if (e) {
      const p = S.student ? progressFor(S.student, b.id) : null;
      status = p && p.read
        ? '<div class="notice ok"><span aria-hidden="true">🌟</span><div>You have read this book. Well done! Try the quiz to show what you remember.</div></div>'
        : p && p.lastPage
          ? '<div class="notice blue"><span aria-hidden="true">🔖</span><div>You stopped on page ' + p.lastPage + " of " + e.pages.length + ". Carry on where you left off.</div></div>"
          : "";
      main = '<button type="button" class="btn" data-action="open-reader" data-book="' + esc(b.id) + '">' + (p && p.lastPage && !p.read ? "Keep reading" : "Read now") + "</button>";
    } else {
      const mine = myLoanOf(b.id);
      const avail = copiesAvailable(b);
      const total = Number(b.copies) || 0;
      let dots = "";
      for (let i = 0; i < Math.min(total, 12); i++) dots += '<span class="copy-dot' + (i < avail ? " in" : "") + '"></span>';
      status = mine
        ? '<div class="notice ok"><span aria-hidden="true">🎒</span><div>This book is with you. Please bring it back by <b>' + fmtDate(mine.dueAt) + "</b> (" + dueText(mine.dueAt) + ").</div></div>"
        : avail > 0
          ? '<div class="avail"><span class="copy-dots" aria-hidden="true">' + dots + "</span><div><b>" + avail + " of " + total + "</b> cop" + (total === 1 ? "y is" : "ies are") +
            " on the shelf. You can borrow it for " + A.LOAN_DAYS + " days.</div></div>"
          : '<div class="notice"><span aria-hidden="true">⏳</span><div>All ' + total + " cop" + (total === 1 ? "y is" : "ies are") + " borrowed right now. Ask your teacher when one comes back.</div></div>";
      main = '<button type="button" class="btn" data-action="detail-borrow" data-book="' + esc(b.id) + '"' + (mine || avail <= 0 ? " disabled" : "") + ">" +
        (mine ? "You have it" : "Borrow this book") + "</button>";
    }
    const facts = [
      [l && l.tag ? "Collection" : "Reading level", l ? (l.n ? "Level " + l.n + " — " + esc(l.name) : esc(l.name)) : esc(b.category || "—")],
      ["Kind", e ? "E-book · " + e.pages.length + " pages" : "Paper book"],
      e && e.scenes ? ["Reading levels", e.reader ? (e.levels ? "Easy (KG) · Elementary" : "Starter · Easy · Intermediate 1 · Intermediate 2") : "Starter · Easy · Medium · Challenge"] : null,
      ["Read on this device", n + (n === 1 ? " time" : " times")],
      ["Quiz", quiz && quiz.questions && quiz.questions.length ? quiz.questions.length + " questions" : "Not yet"],
      ["Book ID", esc(b.id)]
    ].filter(Boolean);
    const body = e && e.reader ? storyDetailBody(b, e, l, n, quiz, status) : '<div class="detail"' + levelAttr(b.category) + ">" +
      '<div class="detail-cover">' + coverArt(b, "lg") + '<div class="bk-band">' + levelBand(b.category) + "</div></div>" +
      '<div class="detail-info">' +
        (e ? '<p class="detail-blurb">' + esc(e.blurb) + "</p>" : "") +
        (e && e.reader ? storyChoicesHtml(e) : "") +
        '<dl class="facts">' + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>"; }).join("") + "</dl>" +
        status +
      "</div></div>";
    const footer = main +   // the main button (Read now) comes first
      (quiz ? '<button type="button" class="btn btn-ghost" data-action="take-quiz" data-book="' + esc(b.id) + '">Take the quiz</button>' : "") +
      (e ? '<button type="button" class="btn btn-ghost" data-action="ask-helper" data-book="' + esc(b.id) + '">Reading Helper</button>' : "");
    openModal({ title: b.title, sub: "by " + esc(b.author || "—"), body: body, footer: footer, wide: true });
  }

  /* ------------------------------------------------------------
     Kids — Browse (all books, with filters)
     ------------------------------------------------------------ */
  function libMatches(b, f, skip) {
    const q = f.libq.trim().toLowerCase();
    if (skip !== "cat" && f.libcat !== "All" && b.category !== f.libcat) return false;
    if (skip !== "type" && f.libtype === "ebook" && !isEbook(b)) return false;
    if (skip !== "type" && f.libtype === "paper" && isEbook(b)) return false;
    if (f.libavail && !isEbook(b) && copiesAvailable(b) <= 0) return false;
    if (!q) return true;
    return String(b.title).toLowerCase().indexOf(q) >= 0 ||
      String(b.author || "").toLowerCase().indexOf(q) >= 0 ||
      String(b.id).toLowerCase().indexOf(q) >= 0;
  }
  function viewKidsLibrary() {
    const f = S.filters;
    let rows = S.books.filter(function (b) { return libMatches(b, f); });
    if (f.libsort === "az") rows.sort(byTitle);
    else rows.sort(function (a, b) { return readCount(b.id) - readCount(a.id) || byTitle(a, b); });
    const cats = ["All"].concat(LEVELS.map(function (l) { return l.cat; }));
    const types = [["all", "All books"], ["ebook", "Read on this device"], ["paper", "Paper books to borrow"]];
    const filtered = f.libcat !== "All" || f.libtype !== "all" || f.libavail || f.libq.trim();
    const aside = '<aside class="filters" aria-label="Filter books">' +
      '<div class="f-group"><div class="f-title">Reading level</div>' + cats.map(function (c) {
        const count = S.books.filter(function (b) { return libMatches(b, f, "cat") && (c === "All" || b.category === c); }).length;
        const on = c === f.libcat;
        return '<button type="button" class="f-opt' + (on ? " active" : "") + '"' + levelAttr(c) + ' data-action="lib-cat" data-cat="' + esc(c) + '" aria-pressed="' + on + '">' +
          '<span class="f-dot" aria-hidden="true"></span><span class="f-label">' + (c === "All" ? "All levels" : levelBand(c)) + '</span><span class="f-count">' + count + "</span></button>";
      }).join("") + "</div>" +
      '<div class="f-group"><div class="f-title">Kind of book</div>' + types.map(function (t) {
        const count = S.books.filter(function (b) { return libMatches(b, f, "type") && (t[0] === "all" || (t[0] === "ebook") === isEbook(b)); }).length;
        const on = t[0] === f.libtype;
        return '<button type="button" class="f-opt' + (on ? " active" : "") + '" data-action="lib-type" data-type="' + t[0] + '" aria-pressed="' + on + '">' +
          '<span class="f-label">' + t[1] + '</span><span class="f-count">' + count + "</span></button>";
      }).join("") + "</div>" +
      '<div class="f-group"><label class="checkline f-check"><input type="checkbox" data-change="lib-avail"' + (f.libavail ? " checked" : "") + "> Only books I can get now</label></div>" +
      (filtered ? '<button type="button" class="link-btn" data-action="lib-clear">Clear all filters</button>' : "") +
      "</aside>";
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Browse books</h2>' +
        '<p class="page-sub">' + S.books.length + " titles · " + A.EBOOKS.length + " e-books to read here · " + paperBooks().length + " paper books to borrow</p></div></div>" +
      '<div class="browse">' + aside +
        '<div class="browse-main">' +
          '<div class="toolbar">' +
            '<div class="search-box"><input type="search" id="libq" value="' + esc(f.libq) + '" placeholder="Search title, author or book ID" autocomplete="off" aria-label="Search books"></div>' +
            '<label class="sort-box"><span>Sort</span><select data-change="lib-sort" aria-label="Sort books">' +
              '<option value="popular"' + (f.libsort !== "az" ? " selected" : "") + ">Most read</option>" +
              '<option value="az"' + (f.libsort === "az" ? " selected" : "") + ">Title A–Z</option></select></label>" +
          "</div>" +
          '<p class="result-count">' + rows.length + " book" + (rows.length === 1 ? "" : "s") + (filtered ? " found" : "") + "</p>" +
          (rows.length
            ? '<div class="bk-grid">' + rows.map(bookCard).join("") + "</div>"
            : emptyState("🔍", "No books match. Try another word, or clear the filters.", '<button type="button" class="btn btn-ghost" data-action="lib-clear">Clear filters</button>')) +
        "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------
     Kids — My Shelf (loans + reading log)
     ------------------------------------------------------------ */
  function viewKidsShelf() {
    const st = currentStudent();
    if (!st) return studentPrompt("Choose your name to see your books and reading log.");
    const no = st.admission_no;
    const mine = S.loans.filter(function (l) { return l.student === no; });
    const current = mine.filter(function (l) { return !l.returnedAt; })
      .sort(function (a, b) { return a.dueAt.localeCompare(b.dueAt); });
    const past = mine.filter(function (l) { return !!l.returnedAt; })
      .sort(function (a, b) { return String(b.returnedAt).localeCompare(String(a.returnedAt)); }).slice(0, 8);
    const myLogs = S.reading.filter(function (r) { return r.student === no; })
      .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)) || String(b.createdAt).localeCompare(String(a.createdAt)); });

    const withMe = new Set(current.map(function (l) { return l.bookId; }));
    const orderedBooks = S.books.slice().sort(function (a, b) {
      const wa = withMe.has(a.id) ? 0 : 1, wb = withMe.has(b.id) ? 0 : 1;
      if (wa !== wb) return wa - wb;
      return String(a.title).localeCompare(String(b.title));
    });
    const options = orderedBooks.map(function (b) {
      return '<option value="' + esc(b.id) + '">' + esc(b.title) + (isEbook(b) ? " (e-book)" : "") + (withMe.has(b.id) ? " — with me now" : "") + "</option>";
    }).join("");

    return '' +
      '<div class="page-head"><div><h2 class="page-title">My Shelf</h2>' +
        '<p class="page-sub">' + esc(st.name) + " · " + esc(st.admission_no) + " · " + esc(st.grade || "") + "</p></div>" +
        '<div class="page-head-actions"><button type="button" class="btn" data-action="browse" data-type="paper">Borrow another book</button></div></div>' +
      '<div class="grid grid-4" style="margin-bottom:18px">' +
        '<div class="stat"><div class="stat-label">On loan</div><div class="stat-value">' + current.length + "</div></div>" +
        '<div class="stat"><div class="stat-label">Finished books</div><div class="stat-value">' + booksFinishedBy(no, null, null).size + "</div></div>" +
        '<div class="stat"><div class="stat-label">Reading entries</div><div class="stat-value">' + myLogs.length + "</div></div>" +
        '<div class="stat"><div class="stat-label">Quizzes taken</div><div class="stat-value">' + S.scores.filter(function (s) { return s.student === no; }).length + "</div></div>" +
      "</div>" +
      '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">🎒</span>Books with me now</h3></div>' +
        (current.length
          ? '<div class="loan-grid">' + current.map(function (l) {
              const b = bookById(l.bookId);
              const late = daysLate(l.dueAt);
              return '<article class="loan-card' + (late ? " late" : "") + '">' + (b ? coverArt(b, "sm") : "") +
                '<div class="loan-body"><div class="me-title">' + esc(b ? b.title : l.bookId) + "</div>" +
                '<div class="small muted">Borrowed ' + fmtDate(l.borrowedAt) + " · " + esc(l.bookId) + "</div>" +
                '<div class="due-pill ' + (late ? "bad" : daysUntil(l.dueAt) <= 2 ? "warn" : "ok") + '">' +
                  (late ? "⏰ " + dueText(l.dueAt) + " — please bring it back" : "📅 Back by " + fmtDate(l.dueAt) + " · " + dueText(l.dueAt)) + "</div>" +
                '<div class="tiny muted">Give it to the librarian to return it.</div></div></article>';
            }).join("") + "</div>"
          : emptyState("🎒", "No books with you right now.", '<button type="button" class="btn btn-ghost" data-action="browse" data-type="paper">Find a book to borrow</button>')) +
      "</div>" +
      '<div class="split mt">' +
        '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">✍️</span>Add to my reading log</h3></div>' +
          '<form data-form="reading-log">' +
            '<div class="form-grid">' +
              '<div class="full"><label for="logBook">Book</label><select id="logBook" name="bookId" required>' + options + "</select></div>" +
              '<div><label for="logDate">Date</label><input type="date" id="logDate" name="date" value="' + isoToday() + '" required></div>' +
              '<div><label for="logPages">Pages read</label><input type="number" id="logPages" name="pages" min="0" max="2000" placeholder="e.g. 12"></div>' +
              '<div><label for="logMinutes">Minutes</label><input type="number" id="logMinutes" name="minutes" min="0" max="600" placeholder="e.g. 20"></div>' +
              '<div class="full"><label class="checkline"><input type="checkbox" name="finished" checked> I finished this book</label>' +
                '<p class="field-hint">Finished books count towards reading challenges and badges.</p></div>' +
            "</div>" +
            '<div class="mt"><button type="submit" class="btn">Save reading</button></div>' +
          "</form></div>" +
        '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">📖</span>Books I finished</h3></div>' +
          '<div class="table-wrap"><table><thead><tr><th>Book</th><th>Date</th><th class="num">Pages</th><th class="num">Min</th></tr></thead><tbody>' +
          (myLogs.length ? myLogs.slice(0, 10).map(function (r) {
            const b = bookById(r.bookId);
            return "<tr><td>" + esc(b ? b.title : r.bookId) + (r.finished === false ? ' <span class="chip">not finished</span>' : "") + "</td><td>" + fmtDate(r.date) + "</td>" +
              '<td class="num">' + (r.pages || "—") + '</td><td class="num">' + (r.minutes || "—") + "</td></tr>";
          }).join("") : '<tr><td colspan="4" class="muted">No reading entries yet.</td></tr>') +
          "</tbody></table></div></div>" +
      "</div>" +
      (past.length
        ? '<div class="panel mt"><div class="panel-head"><h3 class="panel-title"><span class="emoji">↩️</span>Books I returned</h3></div>' +
          '<div class="table-wrap"><table><thead><tr><th>Book</th><th>Borrowed</th><th>Returned</th></tr></thead><tbody>' +
          past.map(function (l) {
            const b = bookById(l.bookId);
            return "<tr><td>" + esc(b ? b.title : l.bookId) + "</td><td>" + fmtDate(l.borrowedAt) + "</td><td>" + fmtDate(l.returnedAt) + "</td></tr>";
          }).join("") + "</tbody></table></div></div>"
        : "");
  }

  /* ------------------------------------------------------------
     Kids — Challenges
     ------------------------------------------------------------ */
  function viewKidsChallenges() {
    const st = currentStudent();
    const today = isoToday();
    const mine = S.challenges.filter(function (c) { return challengeAppliesTo(st, c); });
    const active = mine.filter(function (c) { return inRange(today, c.start, c.end); });
    const past = mine.filter(function (c) { return !inRange(today, c.start, c.end); });

    function card(c, isPast) {
      const prog = st ? challengeProgress(st.admission_no, c) : 0;
      const pct = Math.min(100, Math.round(prog / Math.max(1, c.goal) * 100));
      const earned = prog >= c.goal;
      return '<article class="challenge-card' + (earned ? " earned" : "") + '">' +
        '<div class="row-between"><div><div class="book-title" style="font-size:1.05rem">' + esc(c.title) + "</div>" +
          '<p class="small muted" style="margin:4px 0 0">' + fmtDate(c.start) + " – " + fmtDate(c.end) +
          (c.grade && c.grade !== "All" ? " · " + esc(c.grade) : " · whole school") + "</p></div>" +
          '<div class="badge-big" aria-hidden="true">' + (earned ? "🏆" : "🎯") + "</div></div>" +
        '<div class="progress-row mt"><span>' + (st ? prog + " of " + c.goal + " books" : c.goal + " books to read") + "</span><span>" + pct + "%</span></div>" +
        '<div class="progress"><div class="progress-bar' + (earned ? " gold" : "") + '" style="width:' + pct + '%"></div></div>' +
        (earned ? '<div class="mt"><span class="badge-earned">' + esc(c.badge || "Badge earned") + " — well done!</span></div>"
          : '<p class="field-hint mt">' + esc(c.note || "") + "</p>") +
        (isPast ? '<p class="field-hint mt">This challenge has ended.</p>' : "") +
        "</article>";
    }

    return '' +
      '<div class="page-head"><div><h2 class="page-title">Reading Challenges</h2>' +
        '<p class="page-sub">' + (st ? esc(st.name.split(" ")[0]) + ", finish books to fill your progress bar and earn a badge." : "Choose your name to see your own progress.") + "</p></div></div>" +
      (active.length ? '<div class="grid grid-3">' + active.map(function (c) { return card(c, false); }).join("") + "</div>"
        : emptyState("🎯", "No challenge is running right now. Your teacher can start one in Teacher Desk → Challenges.")) +
      (past.length ? '<div class="section-label">Finished challenges</div><div class="grid grid-3">' + past.map(function (c) { return card(c, true); }).join("") + "</div>" : "");
  }

  /* ------------------------------------------------------------
     E-book reader
     ------------------------------------------------------------ */
  /* Story reader (stories/reader/) in a full-page frame over the app.
     Full screen is asked for straight away, inside the tap on "Read", because browsers only
     allow it during a tap. Where the browser has no full screen (e.g. iPhone) the frame still
     fills the whole window. The reader's own button toggles full screen through messages. */
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function fsCan() { return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled); }
  function fsEnter(node) {
    const req = node.requestFullscreen || node.webkitRequestFullscreen;
    if (!req || fsEl()) return;
    try { const r = req.call(node); if (r && r.catch) r.catch(function () {}); } catch (err) { /* not allowed */ }
  }
  function fsExit() {
    const ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (!ex || !fsEl()) return;
    try { const r = ex.call(document); if (r && r.catch) r.catch(function () {}); } catch (err) { /* ignore */ }
  }
  function storyFrame() { return $("#storyReaderFrame"); }
  function tellStoryReader() {
    const f = storyFrame();
    if (f && f.contentWindow) f.contentWindow.postMessage({ type: "story-reader-app", full: !!fsEl(), supported: fsCan() }, "*");
  }
  /* Story book page: the child picks the reading level and whether to do the quiz before
     reading. The choice is kept in the story reader's own settings (same device). */
  const SR_LEVELS = [["starter", "Starter"], ["easy", "Easy"], ["middle1", "Intermediate 1"], ["middle2", "Intermediate 2"]];
  function srSettings() { try { return JSON.parse(localStorage.getItem("storyReaderSettings") || "{}") || {}; } catch (err) { return {}; } }
  function srSave(k, v) { const s = srSettings(); s[k] = v; try { localStorage.setItem("storyReaderSettings", JSON.stringify(s)); } catch (err) { /* ignore */ } }
  // Story book page (v1.5.1): cover + short blurb, one line of facts, then the two choices.
  function storyDetailBody(b, e, l, n, quiz, status) {
    const facts = [
      ["Collection", l ? esc(l.name) : esc(b.category || "—")],
      ["Kind", "E-book · " + e.pages.length + " pages"],
      ["Read on this device", n + (n === 1 ? " time" : " times")],
      ["Quiz", quiz && quiz.questions && quiz.questions.length ? quiz.questions.length + " questions" : "Not yet"],
      ["Book ID", esc(b.id)]
    ];
    return '<div class="detail sb-detail"' + levelAttr(b.category) + ">" +
      '<div class="detail-cover">' + coverArt(b, "lg") + '<div class="bk-band">' + levelBand(b.category) + "</div></div>" +
      '<div class="detail-info">' +
        '<p class="sb-blurb">' + esc(e.blurb) + "</p>" +
        '<dl class="facts sb-facts">' + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>"; }).join("") + "</dl>" +
        storyChoicesHtml(e) +
        status +
      "</div></div>";
  }
  function storyChoicesHtml(book) {
    const s = srSettings();
    let lv = s.level || "starter";
    const quiz = !!s.quiz;
    // a book with only some levels (the Bible stories have two) offers only those
    const only = book && book.levels;
    const list = only ? SR_LEVELS.filter(function (l) { return only.indexOf(l[0]) >= 0; }).map(function (l) { return [l[0], l[0] === "starter" ? "Easy (KG)" : "Elementary"]; }) : SR_LEVELS;
    if (only && only.indexOf(lv) < 0) lv = (lv === "starter" || lv === "easy") ? only[0] : only[only.length - 1];
    return '<div class="sr-choose">' +
      '<div class="sr-row"><span class="sr-h" id="srLvH">Reading level</span><div class="sr-group" role="radiogroup" aria-labelledby="srLvH">' +
      list.map(function (l) { return '<button type="button" class="sr-chip" role="radio" aria-checked="' + (l[0] === lv) + '" data-action="sr-level" data-level="' + l[0] + '">' + l[1] + "</button>"; }).join("") +
      '</div></div><div class="sr-row"><span class="sr-h" id="srModeH">How to read</span><div class="sr-group" role="radiogroup" aria-labelledby="srModeH">' +
      '<button type="button" class="sr-chip" role="radio" aria-checked="' + !quiz + '" data-action="sr-quiz" data-quiz="0">Just read</button>' +
      '<button type="button" class="sr-chip" role="radio" aria-checked="' + quiz + '" data-action="sr-quiz" data-quiz="1">Read + quiz</button>' +
      "</div></div></div>";
  }
  function srPick(attr, val, key, store) {
    srSave(key, store);
    document.querySelectorAll('[data-action="sr-' + attr + '"]').forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset[attr] === val)); });
  }
  function openStoryReader(url) {
    const s = srSettings();
    url += "&level=" + encodeURIComponent(s.level || "starter") + "&quiz=" + (s.quiz ? 1 : 0);
    closeStoryReader();
    const wrap = document.createElement("div");
    wrap.id = "storyReaderWrap";
    wrap.className = "story-reader-wrap";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-label", "Story reader");
    const f = document.createElement("iframe");
    f.id = "storyReaderFrame";
    f.title = "Story reader";
    f.setAttribute("allow", "fullscreen; autoplay");
    f.setAttribute("allowfullscreen", "");
    f.src = url;
    wrap.appendChild(f);
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    navOpen("story", function () { closeStoryReader(true); });
    fsEnter(wrap);
    f.focus();
  }
  function closeStoryReader(fromBack) {
    const w = $("#storyReaderWrap");
    if (!w) return;
    if (!fromBack) navClosed("story");
    if (fsEl()) fsExit();
    w.remove();
    document.body.style.overflow = "";
  }
  window.addEventListener("message", function (ev) {
    const f = storyFrame();
    const m = ev.data;
    if (!f || ev.source !== f.contentWindow || !m || m.type !== "story-reader") return;
    if (m.action === "close") closeStoryReader();
    else if (m.action === "fullscreen") { if (m.on) fsEnter($("#storyReaderWrap")); else fsExit(); }
    else if (m.action === "ready") tellStoryReader();
  });
  document.addEventListener("fullscreenchange", tellStoryReader);
  document.addEventListener("webkitfullscreenchange", tellStoryReader);

  function openReader(bookId) {
    const e = ebookById(bookId);
    if (!e) { toast("That book is not on this device.", "bad"); return; }
    // Illustrated story books open in the story reader (stories/reader/), full screen.
    if (e.reader) { openStoryReader(e.reader); return; }
    let page = 1;
    if (S.student) {
      const p = progressFor(S.student, bookId);
      if (p && p.lastPage) page = Math.min(Math.max(1, p.lastPage), e.pages.length);
    }
    S.reader = { bookId: bookId, page: page, size: S.size || "m" };
    keepStoryOffline(e);
    preloadScene(e, page);
    document.body.style.overflow = "hidden";
    renderReader();
    navOpen("reader", function () { closeReader(true); render(); });
    setReaderFocus(true);                        // books open full screen; the ⤢ button or Esc goes back
  }

  /* Turning a page — one sheet of paper lifting off the book.

     The paper underneath is laid down first and then left alone: the page a
     reader is turning to waits in its own opaque layer (.reader-under) and the
     page below it is never faded, moved or rebuilt mid-turn. The turning sheet
     is a clone (.reader-sheet) of the page being turned, hinged on the spine
     (transform-origin: left center) and swung with rotateY(). The swing ends in
     the same frame that the page below already shows the right page, so nothing
     blanks out, no overlay is unmounted and the dark backdrop never shows
     through the paper.
     (v1.0.2 rebuilt the whole overlay on every turn, v1.0.3 slid the text in;
     both were flat. This is a real 3D page turn with no library behind it —
     plain CSS transforms driven by requestAnimationFrame.) */

  const SWIPE_MIN_DX = 48;      // px of horizontal travel that counts as a swipe
  const SWIPE_AXIS_RATIO = 1.3; // horizontal must beat vertical by this much, so scrolling still works
  const SWIPE_FLICK_DX = 34;    // a quick flick this far also turns the page
  const DRAG_MAX = 120;         // how far the page may be pulled at the first or last page
  const EDGE_PULL = 0.22;       // ...and how much of the finger that pull follows
  const FLIP_DEG = 105;         // how far the sheet swings past the spine
  const FLIP_MS = 420;          // a whole turn, spine to rest
  const FLIP_COMMIT = 0.3;      // drag progress that makes the turn instead of springing back
  const FLIP_SPAN = 0.62;       // share of the page width that counts as a full turn by dragging

  let flip = null;                                       // the sheet in the air
  let flipRaf = 0;                                       // its animation frame
  let readerShown = { bookId: null, page: 0, size: "" };  // what .reader-page holds right now

  /* ---- scene player: plays the guide's cues sentence by sentence ---- */
  let scenePlay = null;
  const WORD_MS = 330;
  function stopScene() {
    if (scenePlay) { scenePlay.timers.forEach(clearTimeout); scenePlay = null; }
  }
  function scenePose(root, sc, id, pose) {
    const a = sc.cast.filter(function (z) { return z.id === id; })[0];
    const el = root.querySelector('[data-actor="' + id + '"]');
    if (!a || !el || !pose || !a.poses[pose]) return;
    const p = a.poses[pose];
    const url = sbPath(scenePlay.e, p.img);
    if (el.getAttribute("src") !== url) el.setAttribute("src", url);
    el.style.width = p.w + "%"; el.style.height = p.h + "%";
  }
  function sceneBump(el, cls) {
    if (!el) return;
    el.classList.remove("bump", "wiggle");
    void el.offsetWidth;
    el.classList.add(cls);
    window.setTimeout(function () { el.classList.remove(cls); }, 900);
  }
  function runCue(ctx, c, quick) {
    const root = ctx.root, sc = ctx.sc;
    const el = c.a ? root.querySelector('[data-actor="' + c.a + '"]') : null;
    const ms = quick ? 0 : 1100;
    const move = function (x, y) {
      el.style.transition = ms ? "left " + ms + "ms ease-in-out, top " + ms + "ms ease-in-out, opacity .3s" : "none";
      el.style.left = (x * 100) + "%"; el.style.top = (y * 100) + "%";
    };
    const cam = root.querySelector(".cam");
    if (c.t === "enter" && el) {
      const a = sc.cast.filter(function (z) { return z.id === c.a; })[0];
      scenePose(root, sc, c.a, c.pose);
      if (quick) { el.classList.remove("is-off"); return; }
      const off = { left: [-0.25, a.y], right: [1.25, a.y], top: [a.x, -0.3], bottom: [a.x, 1.3] }[c.from] || [a.x, a.y];
      el.style.transition = "none"; el.style.left = (off[0] * 100) + "%"; el.style.top = (off[1] * 100) + "%";
      el.classList.remove("is-off"); void el.offsetWidth;
      move(a.x, a.y);
    } else if (c.t === "exit" && el) {
      const cur = { x: parseFloat(el.style.left) / 100, y: parseFloat(el.style.top) / 100 };
      const t = { left: [-0.3, cur.y], right: [1.3, cur.y], top: [cur.x, -0.4], bottom: [cur.x, 1.4] }[c.to] || [cur.x, cur.y];
      if (quick) { el.classList.add("is-off"); return; }
      move(t[0], t[1]);
      ctx.timers.push(setTimeout(function () { el.classList.add("is-off"); }, ms));
    } else if (c.t === "move" && el) {
      if (c.pose) scenePose(root, sc, c.a, c.pose);
      move(c.x, c.y);
    } else if ((c.t === "pose" || c.t === "idle") && el) {
      scenePose(root, sc, c.a, c.pose);
    } else if ((c.t === "emphasise" || c.t === "react") && el) {
      if (c.pose) scenePose(root, sc, c.a, c.pose);
      if (!quick) sceneBump(el, c.t === "react" ? "wiggle" : "bump");
    } else if (c.t === "fx" && !quick) {
      const chip = root.querySelector(".fx-chip");
      if (chip) {
        chip.textContent = "♪ " + c.text;
        chip.classList.remove("show"); void chip.offsetWidth; chip.classList.add("show");
        ctx.timers.push(setTimeout(function () { chip.classList.remove("show"); }, 2600));
      }
    } else if (c.t === "cam" && cam) {
      const box = root.querySelector(".scene-box");
      const a = c.a ? sc.cast.filter(function (z) { return z.id === c.a; })[0] : null;
      let tx = 50, ty = 50, scale = 1, dur = quick ? 0 : (c.ms || 1800);
      if (c.kind === "zoom-in" || c.kind === "focus") { scale = Math.min(1.5, c.to || 1.3); }
      if (c.kind === "zoom-out") { scale = 1; }
      if (a && scale > 1) { tx = a.x * 100; ty = a.y * 100; }
      if (c.kind === "pan") {
        scale = 1.25; dur = quick ? 0 : 2400;
        const d = (c.d || 0.3) * 0.5;
        tx = c.dir === "left" ? 50 - d * 100 : c.dir === "right" ? 50 + d * 100 : 50;
        ty = c.dir === "up" ? 50 - d * 100 : c.dir === "down" ? 50 + d * 100 : 50;
        tx = Math.max(50 * (1 - 1 / scale) * 0 + 10, Math.min(90, tx));
      }
      cam.style.transition = dur ? "transform " + dur + "ms ease-in-out" : "none";
      cam.style.transformOrigin = tx + "% " + ty + "%";
      cam.style.transform = "scale(" + scale + ")";
      if (box) box.classList.toggle("zoomed", scale > 1);
    }
  }
  function sceneReset(ctx) {
    const root = ctx.root, sc = ctx.sc;
    const hasEnter = {};
    Object.keys(sc.cues).forEach(function (k) { if (sc.cues[k].t === "enter") hasEnter[sc.cues[k].a] = 1; });
    sc.cast.forEach(function (a) {
      const el = root.querySelector('[data-actor="' + a.id + '"]');
      if (!el) return;
      el.style.transition = "none"; el.style.left = (a.x * 100) + "%"; el.style.top = (a.y * 100) + "%";
      el.classList.toggle("is-off", !!hasEnter[a.id]);
      scenePose(root, sc, a.id, a.pose);
    });
    const cam = root.querySelector(".cam");
    if (cam) { cam.style.transition = "none"; cam.style.transform = ""; }
  }
  function sentenceMs(text) { return Math.max(2200, String(text).split(/\s+/).length * WORD_MS + 600); }
  function playFrom(ctx, from) {
    ctx.timers.forEach(clearTimeout); ctx.timers.length = 0;
    sceneReset(ctx);
    ctx.sents.forEach(function (s) { s.classList.remove("on"); });
    // earlier sentences land at once, then the chosen one plays on
    for (let i = 0; i < from; i++) (ctx.links[i] || []).forEach(function (id) { if (ctx.sc.cues[id]) runCue(ctx, ctx.sc.cues[id], true); });
    let t = 250;
    for (let i = from; i < ctx.sents.length; i++) {
      (function (i, at) {
        ctx.timers.push(setTimeout(function () {
          ctx.sents.forEach(function (s, j) { s.classList.toggle("on", j === i); });
          (ctx.links[i] || []).forEach(function (id) { if (ctx.sc.cues[id]) runCue(ctx, ctx.sc.cues[id], false); });
        }, at));
      })(i, t);
      t += sentenceMs(ctx.lines[i]);
    }
    ctx.timers.push(setTimeout(function () { ctx.sents.forEach(function (s) { s.classList.remove("on"); }); }, t));
  }
  function startScene(e, page) {
    stopScene();
    if (prefersStill() || !e.scenes) return;
    const p = e.pages[page - 1];
    const page$ = $("#readerPage");
    if (!p || !p.scene || !page$) return;
    const root = page$.querySelector(".scene-box");
    if (!root) return;
    const ctx = { e: e, sc: p.scene, root: root, lines: p.lines, links: p.links, timers: [], sents: Array.prototype.slice.call(page$.querySelectorAll(".sent")) };
    scenePlay = ctx;
    playFrom(ctx, 0);
  }
  function sceneClick(target) {
    if (!scenePlay) return false;
    const sent = target.closest && target.closest(".sent");
    if (sent) { playFrom(scenePlay, parseInt(sent.getAttribute("data-sent"), 10) || 0); return true; }
    const actor = target.closest && target.closest(".scene-actor");
    if (actor) { sceneBump(actor, "wiggle"); return true; }
    return false;
  }

  function prefersStill() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* Paint a page into the sheet that sits under the turning paper. It is the
     only page element the reader keeps, and it is never animated. */
  function paintBase(e, page, size) {
    const base = $("#readerPage");
    if (!base) return;
    const cls = "reader-page size-" + size;
    if (base.className !== cls) base.className = cls;
    base.innerHTML = readerPageInner(e, page);
    const body = $("#readerBody");
    if (body) body.scrollTop = 0;      // a new page starts at its top
    readerShown = { bookId: e.id, page: page, size: size };
    startScene(e, page);
  }

  function buildSheet(e, page, size) {
    const el = document.createElement("div");
    el.className = "reader-sheet";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="reader-page size-' + size + ' flip-front">' + readerPageInner(e, page, true) + "</div>" +
      '<div class="reader-page size-' + size + ' flip-back"></div>';
    return el;
  }

  /* Move the sheet and grade the paper with it: the fold darkens the spine side
     as the page lifts, the far edge catches the light, and a shadow is thrown
     on the page below for as long as the sheet is off the table. */
  function setSheetAngle(angle) {
    if (!flip || !flip.el) return;
    flip.angle = angle;
    const p = Math.min(1, Math.abs(angle) / FLIP_DEG);
    const lift = Math.sin(Math.PI * p);                     // 0 flat → 1 upright → 0 turned away
    flip.el.style.transform = "rotateY(" + angle.toFixed(2) + "deg)";
    flip.el.style.setProperty("--fold", (0.92 * lift).toFixed(3));
    flip.el.style.setProperty("--sheen", (0.5 * lift).toFixed(3));
    if (flip.cast) flip.cast.style.opacity = (0.85 * lift).toFixed(3);
  }

  function removeFlip() {
    if (flipRaf) { cancelAnimationFrame(flipRaf); flipRaf = 0; }
    if (!flip) return;
    const nodes = [flip.el, flip.cast, flip.under];
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i] && nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
    }
    const stage = $("#readerStage");
    if (stage) stage.style.minHeight = "";
    flip = null;
  }

  /* Hang a sheet over the page below. dir +1 is a turn forward: the page being
     turned to is painted into a layer of its own over the page below, and the
     sheet holding the old page lifts off it. dir -1 is a turn back: the page
     being left stays underneath and the earlier page swings in from the spine
     and lands on it.
     The page below is never repainted while the sheet is up: replacing it would
     take the element under a reader's finger out of the document mid-gesture,
     and the browser would then stop sending touch events for that finger. */
  function startFlip(e, dir, from, to) {
    const stage = $("#readerStage");
    const base = $("#readerPage");
    if (!stage || !base) return false;
    removeFlip();
    const size = (S.reader && S.reader.size) || S.size || "m";
    const body = $("#readerBody");
    if (body) body.scrollTop = 0;

    let under = null;
    if (dir > 0) {
      under = document.createElement("div");
      under.className = "reader-page size-" + size + " reader-under";
      under.setAttribute("aria-hidden", "true");
      under.innerHTML = readerPageInner(e, to);
      stage.appendChild(under);
      const need = under.scrollHeight;               // the page does not move when the turn lands
      if (need > stage.offsetHeight) stage.style.minHeight = need + "px";
    }

    const el = buildSheet(e, dir > 0 ? from : to, size);
    const cast = document.createElement("div");
    cast.className = "reader-cast";
    cast.setAttribute("aria-hidden", "true");
    stage.appendChild(cast);
    stage.appendChild(el);
    let h = base.offsetHeight;
    el.style.height = h + "px";
    const front = el.querySelector(".flip-front");
    if (front && front.scrollHeight > h) { h = front.scrollHeight; el.style.height = h + "px"; }
    flip = { e: e, size: size, dir: dir, from: from, to: to, el: el, cast: cast, under: under,
             angle: 0, progress: 0, dragging: false };
    setSheetAngle(dir > 0 ? 0 : -FLIP_DEG);
    return true;
  }

  function tweenSheet(to, ms, done) {
    if (!flip) return;
    if (flipRaf) { cancelAnimationFrame(flipRaf); flipRaf = 0; }
    const from = flip.angle;
    const t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    function step(now) {
      const t = ms > 0 ? Math.min(1, (now - t0) / ms) : 1;
      setSheetAngle(from + (to - from) * (t * t * (3 - 2 * t)));   // slow lift, quick swing, slow settle
      if (t < 1) { flipRaf = requestAnimationFrame(step); return; }
      flipRaf = 0;
      if (done) done();
    }
    flipRaf = requestAnimationFrame(step);
  }

  /* Land the sheet. commit = the turn stands; otherwise the paper settles back
     to where it was. The page below already holds the right page when the sheet
     goes, so the swap is never seen. */
  function finishFlip(commit) {
    const f = flip;
    if (!f) return;
    f.dragging = false;
    const target = commit ? (f.dir > 0 ? -FLIP_DEG : 0) : (f.dir > 0 ? 0 : -FLIP_DEG);
    const travel = Math.abs(target - f.angle) / FLIP_DEG;
    tweenSheet(target, Math.round(FLIP_MS * (0.3 + 0.7 * travel)), function () {
      if (!flip) return;
      if (commit && (readerShown.bookId !== f.e.id || readerShown.page !== f.to)) {
        paintBase(f.e, f.to, f.size);          // unseen: the sheet and the page layer cover it
      }
      removeFlip();
    });
  }

  /* Land at once, for a second tap or a re-render while paper is still moving. */
  function landFlip() {
    if (!flip) return;
    if (readerShown.bookId !== flip.e.id || readerShown.page !== flip.to) paintBase(flip.e, flip.to, flip.size);
    removeFlip();
  }

  function readerTurn(delta) {
    if (!S.reader || !delta) return;
    const e = ebookById(S.reader.bookId);
    if (!e) return;
    landFlip();                                  // a second tap lands the turn already in the air
    stopScene();
    const from = Math.min(Math.max(1, S.reader.page), e.pages.length);
    const to = Math.min(Math.max(1, from + delta), e.pages.length);
    if (to === from) { nudgeReader(delta); return; }
    S.reader.page = to;
    saveProgress(S.reader.bookId, { lastPage: to }).catch(function () { /* the page still turns */ });
    const dir = to > from ? 1 : -1;
    if (!prefersStill() && startFlip(e, dir, from, to)) {
      finishFlip(true);
    } else {
      paintBase(e, to, S.reader.size);
    }
    syncReaderChrome(e, to);
  }

  function nudgeReader(delta) {
    const pageEl = $("#readerPage");
    if (!pageEl) return;
    const cls = delta > 0 ? "nudge-left" : "nudge-right";
    pageEl.classList.remove("nudge-left", "nudge-right");
    void pageEl.offsetWidth; // restart the animation when it is already running
    pageEl.classList.add(cls);
    window.setTimeout(function () { pageEl.classList.remove(cls); }, 340);
  }

  /* At the first or last page the paper only stretches a little and comes back. */
  function settlePull(shift) {
    const el = $("#readerPage");
    if (!el) return;
    el.style.transform = "";
    if (!shift || prefersStill() || typeof el.animate !== "function") return;
    el.animate(
      [{ transform: "translate3d(" + shift + "px,0,0)" }, { transform: "translate3d(0,0,0)" }],
      { duration: 240, easing: "cubic-bezier(.2,.8,.3,1)" }
    );
  }

  /* Touch on the reader: while the finger is down the sheet follows it angle by
     angle, like lifting real paper, and on release the turn either completes or
     settles back. A mostly-vertical drag is left to the browser so the story
     keeps scrolling (touch-action: pan-y). */
  function attachSwipe(el) {
    let startX = 0, startY = 0, startAt = 0, tracking = false, dragging = false;
    let atEdge = false, useSheet = false, dir = 0, span = 1, pull = 0;

    el.addEventListener("touchstart", function (ev) {
      tracking = false;
      dragging = false;
      useSheet = false;
      pull = 0;
      if (ev.touches.length !== 1) return;
      if (ev.target && ev.target.closest && ev.target.closest(".reader-top, .reader-foot")) return; // controls keep their taps
      landFlip();                       // a new finger lands the turn already in the air
      const t = ev.touches[0];
      startX = t.clientX; startY = t.clientY; startAt = Date.now();
      tracking = true;
    }, { passive: true });

    el.addEventListener("touchmove", function (ev) {
      if (!tracking) return;
      const t = ev.touches[0];
      if (!t) return;
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (!dragging) {
        if (Math.abs(dx) < 8) return;
        if (Math.abs(dx) < Math.abs(dy) * SWIPE_AXIS_RATIO) { tracking = false; return; } // a scroll, not a swipe
        dragging = true;
        const e = S.reader ? ebookById(S.reader.bookId) : null;
        const page = S.reader ? S.reader.page : 1;
        dir = dx < 0 ? 1 : -1;
        atEdge = !e || (dir < 0 && page <= 1) || (dir > 0 && page >= e.pages.length);
        const stage = $("#readerStage");
        span = Math.max(180, (stage ? stage.clientWidth : 320) * FLIP_SPAN);
        if (!atEdge && !prefersStill() && e) useSheet = startFlip(e, dir, page, page + dir);
      }
      if (useSheet && flip) {
        const p = Math.min(1, Math.abs(dx) / span);
        flip.progress = p;
        setSheetAngle(dir > 0 ? -FLIP_DEG * p : -FLIP_DEG + FLIP_DEG * p);
        return;
      }
      if (!atEdge) return;              // reduced motion: no paper, the swipe just turns on release
      const pageEl = $("#readerPage");
      if (!pageEl) return;
      pull = Math.max(-DRAG_MAX, Math.min(DRAG_MAX, dx * EDGE_PULL));
      pageEl.style.transform = "translate3d(" + pull.toFixed(1) + "px,0,0)";
    }, { passive: true });

    el.addEventListener("touchend", function (ev) {
      const wasDragging = dragging;
      tracking = false;
      dragging = false;
      if (!wasDragging) return;
      const t = ev.changedTouches && ev.changedTouches[0];
      const dx = t ? t.clientX - startX : 0;
      const dy = t ? t.clientY - startY : 0;
      const elapsed = Date.now() - startAt;
      const horizontal = Math.abs(dx) >= Math.abs(dy) * SWIPE_AXIS_RATIO;
      const far = Math.abs(dx) >= SWIPE_MIN_DX;
      const flick = elapsed <= 220 && Math.abs(dx) >= SWIPE_FLICK_DX;
      const turn = horizontal && (far || flick);

      if (useSheet && flip) {
        const commit = turn && (flip.progress >= FLIP_COMMIT || flick);
        if (commit) {
          S.reader.page = flip.to;
          saveProgress(S.reader.bookId, { lastPage: flip.to }).catch(function () { /* the page still turns */ });
          syncReaderChrome(flip.e, flip.to);
        }
        finishFlip(commit);
        return;
      }
      settlePull(pull);
      if (turn && S.reader) readerTurn(dx < 0 ? 1 : -1);   // the turn itself nudges at the edge
    }, { passive: true });

    el.addEventListener("touchcancel", function () {
      const wasDragging = dragging;
      tracking = false;
      dragging = false;
      if (!wasDragging) return;
      if (useSheet && flip) { finishFlip(false); return; }
      settlePull(pull);
    }, { passive: true });
  }

  function closeReader(fromBack) {
    if (!fromBack && S.reader) navClosed("reader");
    stopScene();
    removeFlip();
    leaveNativeFullscreen();
    readerShown = { bookId: null, page: 0, size: "" };
    S.reader = null;
    document.body.style.overflow = "";
    const el = $("#readerOverlay");
    if (el) el.remove();
  }

  /* Full-screen reading: only the book page stays on screen.

     The buttons and the page counter bar slide away and the page grows to fill
     the screen. Where the browser allows it the whole browser goes full screen
     too (phones and tablets that cannot, such as an iPhone in Safari, still get
     the page-only view). Tap the left or right edge to turn the page, tap the
     middle to bring the buttons back, and use the corner button, the F key or
     Esc to leave. The state lives on the overlay (.is-focus), so it survives
     every page turn. */
  const ICON_FULL = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="display:block;margin:auto;pointer-events:none"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  const ICON_EXIT_FULL = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="display:block;margin:auto;pointer-events:none"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  let lastFocusExit = 0;

  function isReaderFocus() {
    const o = $("#readerOverlay");
    return !!(o && o.classList.contains("is-focus"));
  }

  function requestNativeFullscreen(el) {
    const fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!fn) return;
    try {
      const p = fn.call(el);
      if (p && p.catch) p.catch(function () { /* the page-only view still works without it */ });
    } catch (err) { /* the page-only view still works without it */ }
  }

  function leaveNativeFullscreen() {
    if (!(document.fullscreenElement || document.webkitFullscreenElement)) return;
    const fn = document.exitFullscreen || document.webkitExitFullscreen;
    if (!fn) return;
    try {
      const p = fn.call(document);
      if (p && p.catch) p.catch(function () { /* already out */ });
    } catch (err) { /* already out */ }
  }

  function syncFocusButton() {
    const b = $("#readerFocusBtn");
    if (!b) return;
    const on = isReaderFocus();
    b.innerHTML = on ? ICON_EXIT_FULL : ICON_FULL;
    b.title = on ? "Exit full screen" : "Full screen";
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function setReaderFocus(on) {
    const o = $("#readerOverlay");
    if (!o) return;
    on = !!on;
    if (on === o.classList.contains("is-focus")) return;
    o.classList.toggle("is-focus", on);
    o.classList.remove("ui-on");                  // the buttons start hidden, or are put back, with the mode
    if (on) {
      requestNativeFullscreen(o);
      if (!S.focusHintShown) {
        S.focusHintShown = true;
        toast("Tap the sides to turn the page. Tap the middle to show the buttons.", "ok");
      }
    } else {
      lastFocusExit = Date.now();
      leaveNativeFullscreen();
    }
    syncFocusButton();
  }

  // In full screen a tap on the left or right edge turns the page and a tap in the middle shows or hides the buttons.
  function readerTapZones(ev) {
    const o = ev.currentTarget;
    if (!o.classList.contains("is-focus")) return;
    if (ev.target && ev.target.closest && ev.target.closest("button, a, input, select, textarea, .reader-top, .reader-foot")) return;
    if (window.getSelection && String(window.getSelection())) return;   // someone is selecting text
    const rect = o.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / Math.max(1, rect.width);
    if (x < 0.28) readerTurn(-1);
    else if (x > 0.72) readerTurn(1);
    else o.classList.toggle("ui-on");
  }

  // The browser left full screen by itself (Esc, a swipe, the back button): leave the page-only view too.
  function onFullscreenChange() {
    if (!(document.fullscreenElement || document.webkitFullscreenElement) && isReaderFocus()) setReaderFocus(false);
  }

  async function saveProgress(bookId, patch) {
    if (!S.student || !studentById(S.student)) return;
    const student = S.student;
    const key = student + "::" + bookId;
    const existing = S.progress[key] || { id: key, student: student, bookId: bookId, lastPage: 1, read: false, readAt: null };
    const next = Object.assign({}, existing, patch, { updatedAt: new Date().toISOString() });
    S.progress[key] = next;
    await DB.put("progress", next);
  }

  /* ---- reader pieces: the shell is built once, the page is swapped inside it ---- */
  function readerPageInner(e, page, still) {
    const p = e.pages[page - 1] || e.pages[0];
    preloadScene(e, page + 1);
    const sentences = p.lines && !still;
    return '' +
      (p.scene
        ? '<div class="page-art page-scene" role="img" aria-label="' + esc(p.alt || e.title) + '">' + (still || prefersStill() ? p.artFinal : p.art) + "</div>" +
          (still || prefersStill() || !Object.keys(p.scene.cues).length ? "" : '<button type="button" class="replay-btn" data-action="scene-replay">↻ Replay</button>')
        : '<div class="page-art" aria-hidden="true">' + p.art + "</div>") +
      '<div class="page-num">Page ' + page + " of " + e.pages.length + " · " + esc(e.title) + "</div>" +
      '<h2 class="page-heading">' + pageHeading(e, page) + "</h2>" +
      '<div class="reader-text">' + (sentences
        ? "<p>" + p.lines.map(function (t, i) { return '<span class="sent" data-sent="' + i + '">' + esc(t) + "</span>"; }).join(" ") + "</p>"
        : p.text.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("")) + "</div>";
  }

  function readerSubText(e, page, pRecord) {
    return e.level + " · page " + page + " of " + e.pages.length + (pRecord && pRecord.read ? " · finished ✓" : "");
  }

  function readerFootInner(e, page, pRecord) {
    return '' +
      '<button type="button" class="btn btn-ghost" data-action="reader-prev"' + (page <= 1 ? " disabled" : "") + ">← Back</button>" +
      '<div class="reader-dots" role="group" aria-label="Pages">' + e.pages.map(function (_, i) {
        return '<button type="button" class="' + (i + 1 === page ? "active" : "") + '" data-action="reader-page" data-page="' + (i + 1) + '" aria-label="Page ' + (i + 1) + '"></button>';
      }).join("") + "</div>" +
      '<div class="row">' +
        (page >= e.pages.length && !(pRecord && pRecord.read)
          ? '<button type="button" class="btn btn-gold" data-action="reader-mark-read">Mark as read ✓</button>'
          : "") +
        (quizFor(e.id) ? '<button type="button" class="btn" data-action="take-quiz" data-book="' + esc(e.id) + '">Take quiz</button>' : "") +
        '<button type="button" class="btn" data-action="reader-next"' + (page >= e.pages.length ? " disabled" : "") + ">Next →</button>" +
      "</div>";
  }

  /* Update the footer in place: no re-created buttons, so the pressed control
     keeps focus and nothing repaints for a frame. */
  function syncReaderFoot(e, page, pRecord) {
    const foot = $("#readerFoot");
    if (!foot) return;
    const prev = foot.querySelector('[data-action="reader-prev"]');
    if (prev) prev.disabled = page <= 1;
    const next = foot.querySelector('[data-action="reader-next"]');
    if (next) next.disabled = page >= e.pages.length;
    const dots = foot.querySelectorAll(".reader-dots button");
    for (let i = 0; i < dots.length; i++) dots[i].classList.toggle("active", i + 1 === page);
    const row = foot.querySelector(".row");
    const mark = foot.querySelector('[data-action="reader-mark-read"]');
    const wantMark = page >= e.pages.length && !(pRecord && pRecord.read);
    if (wantMark && !mark && row) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold";
      btn.setAttribute("data-action", "reader-mark-read");
      btn.textContent = "Mark as read ✓";
      row.insertBefore(btn, row.firstChild);
    } else if (!wantMark && mark) {
      mark.remove();
    }
  }

  function syncReaderChrome(e, page) {
    const overlay = $("#readerOverlay");
    if (!overlay) return;
    const pRecord = S.student ? progressFor(S.student, e.id) : null;
    const sub = overlay.querySelector(".reader-title small");
    if (sub) sub.textContent = readerSubText(e, page, pRecord);
    syncReaderFoot(e, page, pRecord);
  }

  function renderReader(turn) {
    const r = S.reader;
    if (!r) return;
    const e = ebookById(r.bookId);
    if (!e) { closeReader(); return; }
    const page = Math.min(Math.max(1, r.page), e.pages.length);
    r.page = page;
    landFlip();                                   // a re-render lands any turn still in the air

    let overlay = $("#readerOverlay");
    if (overlay && readerShown.bookId && readerShown.bookId !== e.id) {   // a different book: start the shell again
      overlay.remove();
      overlay = null;
    }

    if (!overlay) {
      const pRecord = S.student ? progressFor(S.student, e.id) : null;
      overlay = document.createElement("div");
      overlay.className = "reader-overlay";
      overlay.id = "readerOverlay";
      overlay.innerHTML = '' +
        '<div class="reader-top">' +
          '<div class="reader-title">' + e.emoji + " " + esc(e.title) +
            "<small>" + esc(readerSubText(e, page, pRecord)) + "</small></div>" +
          '<div class="reader-tools" role="group" aria-label="Text size">' +
            '<button type="button" class="font-btn' + (r.size === "s" ? " active" : "") + '" data-action="reader-size" data-size="s" title="Small text">S</button>' +
            '<button type="button" class="font-btn' + (r.size === "m" ? " active" : "") + '" data-action="reader-size" data-size="m" title="Medium text">M</button>' +
            '<button type="button" class="font-btn' + (r.size === "l" ? " active" : "") + '" data-action="reader-size" data-size="l" title="Large text">L</button>' +
          "</div>" +
          (e.scenes ? '<div class="reader-tools level-tools" role="group" aria-label="Reading level">' + SB_LEVELS.map(function (l) {
            const on = l.key === sbReadLevel();
            return '<button type="button" class="font-btn lv-btn' + (on ? " active" : "") + '" data-action="reader-level" data-level="' + l.key +
              '" aria-pressed="' + on + '" title="' + esc(l.hint) + '">' + l.label + "</button>";
          }).join("") + "</div>" : "") +
          '<button type="button" class="font-btn reader-full" id="readerFocusBtn" data-action="reader-focus" aria-pressed="false" title="Full screen" aria-label="Full screen">' + ICON_FULL + "</button>" +
          '<button type="button" class="reader-close" data-action="reader-close" aria-label="Close reader">Close ✕</button>' +
        "</div>" +
        '<div class="reader-body" id="readerBody">' +
          '<div class="reader-stage" id="readerStage">' +
            '<div class="reader-page size-' + r.size + '" id="readerPage">' +
              readerPageInner(e, page) +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="reader-hint" aria-hidden="true">Swipe left or right — or tap Next — to turn the page</div>' +
        '<div class="reader-foot" id="readerFoot">' + readerFootInner(e, page, pRecord) + "</div>" +
        '<button type="button" class="reader-exit" data-action="reader-focus" title="Exit full screen" aria-label="Exit full screen">' + ICON_EXIT_FULL + "</button>";
      document.body.appendChild(overlay);
      attachSwipe(overlay);
      overlay.addEventListener("click", readerTapZones);
      readerShown = { bookId: e.id, page: page, size: r.size };
      return;
    }

    if (readerShown.bookId !== e.id || readerShown.page !== page || readerShown.size !== r.size) {
      const step = page - readerShown.page;
      // One page at a time in the same book is a paper turn; a jump across pages
      // or a new text size swaps the page at once.
      if (turn && readerShown.bookId === e.id && Math.abs(step) === 1 && !prefersStill() &&
          startFlip(e, step > 0 ? 1 : -1, readerShown.page, page)) {
        finishFlip(true);
      } else {
        paintBase(e, page, r.size);
      }
    }

    syncReaderChrome(e, page);
  }

  function pageHeading(e, page) {
    if (page === 1) return "The story begins";
    if (page === e.pages.length) return "The end";
    const lines = ["Read on", "Turn the page", "A little more", "Keep going"];
    return lines[(page - 2) % lines.length];
  }
  /* ------------------------------------------------------------
     Reading Helper — offline retrieval over each e-book's text
     ------------------------------------------------------------ */
  const FALLBACK = "I don't know that yet — ask your teacher.";

  const STOPWORDS = new Set(("a an the and or but if so then than that this these those there here i you he she it we they me him her us them my your his its our their is are was were be been being am do does did doing have has had having will would can could should may might must not no yes of in on at to for from by with about into over under again more most some any what which who whom whose when where why how all every each some such only very just also too as up down out off").split(" "));

  const IRREGULAR = {
    leaves: "leaf", children: "child", men: "man", women: "woman", feet: "foot", teeth: "tooth",
    mice: "mouse", geese: "goose", went: "go", gone: "go", came: "come", found: "find",
    ate: "eat", eaten: "eat", ran: "run", said: "say", says: "say", told: "tell", took: "take",
    gave: "give", made: "make", kept: "keep", grew: "grow", grown: "grow", knew: "know",
    thought: "think", brought: "bring", bought: "buy", caught: "catch", taught: "teach",
    heard: "hear", felt: "feel", left: "leave", lost: "lose", paid: "pay", met: "meet",
    wrote: "write", written: "write", spoke: "speak", swam: "swim", sang: "sing", sat: "sit",
    stood: "stand", understood: "understand", won: "win", wore: "wear", built: "build",
    dug: "dig", began: "begin", begun: "begin", drank: "drink", fell: "fall", flew: "fly",
    flown: "fly", hid: "hide", held: "hold", led: "lead", lent: "lend", sent: "send",
    spent: "spend", swept: "sweep", woke: "wake", burns: "burn", burnt: "burn"
  };

  function stem(word) {
    let w = word;
    if (IRREGULAR[w]) return IRREGULAR[w];
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 4 && /(sses|shes|ches|xes)$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) w = w.slice(0, -1);
    if (w.length > 5 && /ing$/.test(w)) w = w.slice(0, -3);
    else if (w.length > 4 && /ed$/.test(w)) w = w.slice(0, -2);
    if (w.length > 4 && /(.)\1$/.test(w)) w = w.slice(0, -1);
    return w;
  }

  function tokenize(text) {
    const raw = String(text || "").toLowerCase().match(/[a-z']+/g) || [];
    const out = [];
    raw.forEach(function (t) {
      t = t.replace(/^'+|'+$/g, "").replace(/'s$/, "");
      if (t.length < 2 || STOPWORDS.has(t)) return;
      out.push(stem(t));
    });
    return out;
  }

  const INDEX_CACHE = {};
  function buildIndex(ebook) {
    const cacheKey = ebook.id + (ebook.scenes ? ":" + sbReadLevel() : "");
    if (INDEX_CACHE[cacheKey]) return INDEX_CACHE[cacheKey];
    const sentences = [];
    ebook.pages.forEach(function (page, pi) {
      page.text.forEach(function (paragraph) {
        const parts = paragraph.match(/[^.!?]+[.!?]+[”"']?/g) || [paragraph];
        parts.forEach(function (part) {
          const text = part.trim();
          if (text.length < 4) return;
          const tokens = Array.from(new Set(tokenize(text)));
          sentences.push({ page: pi + 1, text: text, tokens: tokens, i: sentences.length });
        });
      });
    });
    const df = {};
    sentences.forEach(function (s) { s.tokens.forEach(function (t) { df[t] = (df[t] || 0) + 1; }); });
    sentences.forEach(function (s, i) {
      s.prev = (i > 0 && sentences[i - 1].page === s.page) ? sentences[i - 1] : null;
    });
    const index = { sentences: sentences, df: df, N: sentences.length };
    INDEX_CACHE[cacheKey] = index;
    return index;
  }

  function idf(index, token) {
    const df = index.df[token] || 0;
    return Math.log(1 + index.N / Math.max(1, df));
  }

  function trimWords(text, max) {
    const words = String(text).trim().split(/\s+/);
    if (words.length <= max) return words.join(" ");
    return words.slice(0, max).join(" ") + "…";
  }

  function lowerFirstIfSafe(text) {
    if (!text) return text;
    const first = text.split(/\s+/)[0];
    if (first.length > 1 && first[1] === first[1].toLowerCase() && first[0] === first[0].toUpperCase()) {
      return first[0].toLowerCase() + text.slice(1);
    }
    return text;
  }

  function composeAnswer(question, sentence) {
    const q = String(question).trim();
    const text = sentence.text.replace(/^[“"']+/, "").replace(/[”"']+$/, "").trim();
    const ql = q.toLowerCase();

    if (/^why\b/.test(ql)) {
      const because = text.match(/because\s+([^.;!?]+)/i);
      if (because) return "Because " + because[1].trim() + ".";
      if (sentence.prev) {
        const prev = sentence.prev.text.replace(/[.!?]+$/, "");
        return "Because " + lowerFirstIfSafe(prev) + ".";
      }
    }
    if (/^where\b/.test(ql)) {
      const place = text.match(/\b(in|at|on|under|near|behind|beside|inside|outside|beyond|above|below|around|through|across|by|from)\s+([^,.;!?]+)/i);
      if (place) return "It is " + place[1] + " " + place[2].trim() + ".";
    }
    if (/^when\b/.test(ql)) {
      const when = text.match(/\b(one|two|three|four|five|six|seven|eight|nine|ten|next|last|every|each|that|this|in the)\s+([a-z]+(?:\s+[a-z]+)?)/i);
      if (when) return "It happens " + when[0] + ".";
    }
    return trimWords(text, 28);
  }

  function askBook(ebook, question) {
    const index = buildIndex(ebook);
    const q = String(question || "").trim();
    if (!q) return { ok: false, answer: FALLBACK };
    if (/^(who (wrote|is the author)|what is the title|how many pages|when was (it|this book) (written|published)|what page)/i.test(q)) {
      return { ok: false, answer: FALLBACK };
    }
    const qTokens = Array.from(new Set(tokenize(q)));
    if (!qTokens.length) return { ok: false, answer: FALLBACK };

    let best = null;
    index.sentences.forEach(function (s) {
      let score = 0, hits = 0;
      qTokens.forEach(function (t) {
        if (s.tokens.indexOf(t) >= 0) { score += idf(index, t); hits += 1; }
      });
      if (!hits) return;
      score += (hits - 1) * 0.8;
      score = score * (1 + 0.2 / Math.sqrt(s.tokens.length + 1));
      if (!best || score > best.score) best = { score: score, sentence: s, hits: hits };
    });

    if (!best || best.hits < 1 || best.score < 1.4) {
      return { ok: false, answer: FALLBACK };
    }
    const answer = composeAnswer(q, best.sentence);
    return {
      ok: true,
      answer: answer,
      quote: best.sentence.text,
      page: best.sentence.page,
      score: Math.round(best.score * 100) / 100
    };
  }

  /* ------------------------------------------------------------
     Kids — Reading Helper view
     ------------------------------------------------------------ */
  function tutorBook() {
    if (!S.tutor.bookId) {
      const p = S.student ? Object.keys(S.progress).map(function (k) { return S.progress[k]; })
        .filter(function (x) { return x.student === S.student; })
        .sort(function (a, b) { return String(b.updatedAt).localeCompare(String(a.updatedAt)); })[0] : null;
      S.tutor.bookId = (p && ebookById(p.bookId)) ? p.bookId : A.EBOOKS[0].id;
    }
    return ebookById(S.tutor.bookId) || A.EBOOKS[0];
  }

  function viewKidsTutor() {
    const e = tutorBook();
    const tabs = [
      ["guide", "Reading Guide", "🧭"],
      ["ask", "Ask about this book", "💬"],
      ["practice", "Quiz Practice", "🎯"],
      ["work", "My work", "📋"]
    ];
    const body = S.tutor.tab === "ask" ? tutorAskView(e)
      : S.tutor.tab === "practice" ? tutorPracticeView(e)
      : S.tutor.tab === "work" ? tutorWorkView(e)
      : tutorGuideView(e);

    return '' +
      '<div class="page-head"><div><h2 class="page-title">Reading Helper</h2>' +
        '<p class="page-sub">Works fully offline. It answers only from the book’s own words — if the answer is not in the book, it says so.</p></div>' +
        '<span class="chip blue">No internet needed</span></div>' +
      '<div class="panel" style="margin-bottom:14px"><div class="row" style="gap:12px">' +
        '<div style="flex:1 1 260px"><label for="tutorBook">Book</label>' +
          '<select id="tutorBook" data-change="tutor-book">' + A.EBOOKS.map(function (b) {
            return '<option value="' + esc(b.id) + '"' + (b.id === e.id ? " selected" : "") + ">" + b.emoji + " " + esc(b.title) + " · " + esc(b.level) + "</option>";
          }).join("") + "</select></div>" +
        '<div style="flex:0 0 auto"><label>&nbsp;</label><button type="button" class="btn btn-ghost" data-action="open-reader" data-book="' + esc(e.id) + '">Open book</button></div>' +
      "</div></div>" +
      '<div class="tutor-tabs" style="margin-bottom:14px">' + tabs.map(function (t) {
        return '<button type="button" class="tutor-tab' + (S.tutor.tab === t[0] ? " active" : "") + '" data-action="tutor-tab" data-tab="' + t[0] + '">' + t[2] + " " + esc(t[1]) + "</button>";
      }).join("") + "</div>" +
      body;
  }

  function tutorGuideView(e) {
    const p = S.student ? progressFor(S.student, e.id) : null;
    const last = p && p.lastPage ? p.lastPage : 0;
    const next = Math.min(e.pages.length, last + 1);
    const nextPage = e.pages[next - 1];
    const nextLine = (nextPage.text[0].match(/[^.!?]+[.!?]/) || [nextPage.text[0]])[0].trim();
    return '<div class="split"><div class="panel">' +
      '<div class="panel-head"><h3 class="panel-title"><span class="emoji">🧭</span>What this story is about</h3>' +
        '<span class="chip">' + esc(e.level) + "</span></div>" +
      e.summary.map(function (line, i) {
        return '<div class="guide-line"><span class="g-num">' + (i + 1) + "</span><span>" + esc(line) + "</span></div>";
      }).join("") +
      '<div class="divider"></div>' +
      '<div class="row-between"><div><div class="section-label" style="margin:0 0 4px">' + (p && p.read ? "You finished this book" : last ? "Continue from page " + next : "Start here") + "</div>" +
        '<p class="small" style="margin:0">' + (p && p.read ? "Read it again, or practise the quiz to reach Level 3." : esc(nextLine)) + "</p></div>" +
        '<button type="button" class="btn" data-action="open-reader" data-book="' + esc(e.id) + '">' + (last ? "Page " + next : "Read page 1") + "</button></div>" +
      "</div>" +
      '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">🔤</span>Words to know</h3></div>' +
        (e.vocab.length ? e.vocab.map(function (v) {
          return '<div class="vocab-card" style="margin-bottom:8px"><b>' + esc(v.word) + "</b><br><span class=\"small muted\">" + esc(v.meaning) + "</span></div>";
        }).join("") : '<div class="pill-list">' + (e.words || []).map(function (w) { return '<span class="chip blue">' + esc(w) + "</span>"; }).join("") + "</div>" +
          '<p class="field-hint">Look for these words as you read.</p>') +
        '<div class="divider"></div>' +
        '<div class="section-label" style="margin-top:0">Ask the book</div>' +
        '<p class="small muted">Try a question like these:</p>' +
        '<div class="suggestions">' + e.askSuggestions.slice(0, 3).map(function (q) {
          return '<button type="button" class="suggestion" data-action="tutor-ask-suggestion" data-q="' + esc(q) + '">' + esc(q) + "</button>";
        }).join("") + "</div>" +
      "</div></div>";
  }

  function tutorAskView(e) {
    const messages = S.tutor.chat;
    return '<div class="panel">' +
      '<div class="panel-head"><h3 class="panel-title"><span class="emoji">💬</span>Ask about “' + esc(e.title) + '”</h3>' +
        '<span class="chip ok">Answers from the book only</span></div>' +
      '<div class="chat" id="tutorChat">' +
        (messages.length ? messages.map(function (m) {
          if (m.role === "user") return '<div class="msg user">' + esc(m.text) + "</div>";
          return '<div class="msg bot"><div class="bot-answer">' + esc(m.answer) + "</div>" +
            (m.quote ? '<div class="quote">“' + esc(m.quote) + '”<span class="quote-src">From page ' + m.page + "</span></div>" : "") +
            "</div>";
        }).join("") : '<div class="msg bot">' +
          '<div class="bot-answer">Hello! I am your Reading Helper. Ask me something about “' + esc(e.title) + '”.</div>' +
          '<div class="quote">I can only answer from the pages of this book. If I cannot find it, I will tell you to ask your teacher.<span class="quote-src">Offline helper</span></div></div>') +
      "</div>" +
      '<div class="suggestions">' + e.askSuggestions.map(function (q) {
        return '<button type="button" class="suggestion" data-action="tutor-ask-suggestion" data-q="' + esc(q) + '">' + esc(q) + "</button>";
      }).join("") + "</div>" +
      '<form class="chat-input" data-form="tutor-ask"><input type="text" id="tutorQuestion" name="q" placeholder="Ask about this book…" autocomplete="off" maxlength="200" required>' +
        '<button type="submit" class="btn">Ask</button></form>' +
      '<p class="field-hint mt">Tip: use words from the story, like “goat”, “river” or “lantern”.</p>' +
      "</div>";
  }

  function tutorPracticeView(e) {
    const quiz = quizFor(e.id);
    if (!quiz || !quiz.questions.length) {
      return emptyState("🎯", "No practice questions for this book yet. Ask your teacher to add a quiz.");
    }
    const pr = S.tutor.practice && S.tutor.practice.bookId === e.id ? S.tutor.practice : null;
    if (!pr) {
      return '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">🎯</span>Adaptive quiz practice</h3>' +
        '<span class="level-pill">Start at Level 1</span></div>' +
        '<p class="small muted">Answer correctly and the helper moves you up a level (1 → 2 → 3). If you miss one, it gives a hint and a similar question on the same idea so you can practise it again.</p>' +
        '<div class="mt"><button type="button" class="btn" data-action="practice-start">Start practice</button></div></div>';
    }
    if (pr.done) {
      return '<div class="panel"><div class="quiz-result"><div class="result-emoji">🌟</div>' +
        '<div class="result-score">' + pr.correct + " / " + pr.total + "</div>" +
        '<p class="muted">questions correct</p>' +
        '<p><span class="level-pill">Reached Level ' + pr.level + "</span></p>" +
        '<div class="row" style="justify-content:center;margin-top:14px">' +
          '<button type="button" class="btn" data-action="practice-start">Practise again</button>' +
          '<button type="button" class="btn btn-ghost" data-action="tutor-tab" data-tab="work">See my work</button>' +
        "</div></div></div>";
    }
    const q = pr.current;
    if (!q) return emptyState("🎯", "Loading question…");
    const answered = !!pr.feedback;
    return '<div class="panel">' +
      '<div class="quiz-progress"><span class="level-pill">Level ' + pr.level + " / 3</span>" +
        '<div class="progress"><div class="progress-bar" style="width:' + Math.min(100, Math.round(pr.total / 8 * 100)) + '%"></div></div>' +
        '<span class="small muted">' + pr.correct + " correct</span></div>" +
      '<div class="quiz-q">' + esc(q.q) + "</div>" +
      '<div class="options">' + q.options.map(function (opt, i) {
        let cls = "option";
        if (answered) {
          if (i === q.answer) cls += " correct";
          else if (i === pr.feedback.chosen) cls += " wrong";
        }
        return '<button type="button" class="' + cls + '" data-action="practice-answer" data-i="' + i + '"' + (answered ? " disabled" : "") + ">" +
          '<span class="opt-letter">' + "ABCD"[i] + "</span><span>" + esc(opt) + "</span></button>";
      }).join("") + "</div>" +
      (answered
        ? '<div class="explain"><b>' + (pr.feedback.correct ? "Correct! 🎉" : "Not quite — try the hint. 💡") + "</b> " +
          esc(pr.feedback.correct ? (q.explain || "") : (q.hint || q.explain || "")) +
          (pr.feedback.correct ? "" : '<div class="mt small">' + (pr.retry ? "Next: a similar question on the same idea." : "We will try another question at this level.") + "</div>") +
          "</div>" +
          '<div class="mt"><button type="button" class="btn" data-action="practice-next">Next question →</button></div>'
        : "") +
      "</div>";
  }

  function tutorWorkView(e) {
    const st = currentStudent();
    if (!st) return studentPrompt("Choose your name to see your quiz scores and book reports.");
    const rows = A.EBOOKS.map(function (b) {
      const best = bestScore(st.admission_no, b.id);
      const rep = reportFor(st.admission_no, b.id);
      const prog = progressFor(st.admission_no, b.id);
      return '<tr><td><div class="cell-title">' + b.emoji + " " + esc(b.title) + '</div><div class="cell-sub">' + esc(b.level) + "</div></td>" +
        '<td><span class="chip ' + (prog && prog.read ? "ok" : "") + '">' + (prog && prog.read ? "Read ✓" : prog && prog.lastPage ? "Page " + prog.lastPage : "Not read") + "</span></td>" +
        "<td>" + (best ? '<span class="chip ok">' + best.score + "/" + best.total + " · " + best.percent + "%</span>" : '<span class="chip">No quiz yet</span>') + "</td>" +
        "<td>" + (rep ? '<span class="chip warn">Report ✓ ' + fmtDate(rep.date) + "</span>" : '<span class="chip">Not written</span>') + "</td>" +
        '<td class="num"><button type="button" class="btn btn-sm btn-ghost" data-action="open-report" data-book="' + esc(b.id) + '">' + (rep ? "Edit report" : "Write report") + "</button></td></tr>";
    }).join("");
    return '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">📋</span>My quizzes and book reports</h3>' +
      '<span class="chip">' + esc(st.name) + "</span></div>" +
      '<div class="table-wrap"><table><thead><tr><th>Book</th><th>Reading</th><th>Best quiz</th><th>Book report</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="field-hint mt">A book report is a few short English sentences about the book: what happened, and what you liked.</p></div>';
  }
  /* ------------------------------------------------------------
     Teacher — Dashboard
     ------------------------------------------------------------ */
  function viewTeacherDashboard() {
    const onLoan = activeLoans();
    const overdue = onLoan.filter(isOverdue);
    const recent = [];
    S.loans.forEach(function (l) {
      const b = bookById(l.bookId);
      recent.push({ date: l.borrowedAt, text: studentName(l.student) + " borrowed “" + (b ? b.title : l.bookId) + "”" });
    });
    S.reading.forEach(function (r) {
      const b = bookById(r.bookId);
      recent.push({ date: r.date, text: studentName(r.student) + " read “" + (b ? b.title : r.bookId) + "”" });
    });
    S.scores.forEach(function (s) {
      const b = bookById(s.bookId);
      recent.push({ date: s.date, text: studentName(s.student) + " scored " + s.score + "/" + s.total + " on “" + (b ? b.title : s.bookId) + "”" });
    });
    recent.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });

    const loanCounts = {};
    S.loans.forEach(function (l) { loanCounts[l.bookId] = (loanCounts[l.bookId] || 0) + 1; });
    const popular = Object.keys(loanCounts).map(function (id) {
      const b = bookById(id);
      return { id: id, title: b ? b.title : id, count: loanCounts[id] };
    }).sort(function (a, b) { return b.count - a.count; }).slice(0, 5);

    return '' +
      '<div class="page-head"><div><h2 class="page-title">Teacher Desk</h2>' +
        '<p class="page-sub">Everything is stored on this device. Export from <b>Students</b> to move records into your student-management system.</p></div>' +
        '<div class="page-head-actions"><button type="button" class="btn" data-action="add-book">+ Add book</button>' +
        '<button type="button" class="btn btn-ghost" data-action="add-student">+ Add student</button></div></div>' +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-label">Titles</div><div class="stat-value">' + S.books.length + "</div></div>" +
        '<div class="stat"><div class="stat-label">Paper copies</div><div class="stat-value">' + bookCopiesTotal() + "</div></div>" +
        '<div class="stat"><div class="stat-label">Students</div><div class="stat-value">' + S.students.length + "</div></div>" +
        '<div class="stat"><div class="stat-label">On loan</div><div class="stat-value">' + onLoan.length + "</div></div>" +
        '<div class="stat' + (overdue.length ? " warn" : "") + '"><div class="stat-label">Overdue</div><div class="stat-value">' + overdue.length + "</div></div>" +
        '<div class="stat"><div class="stat-label">Book reports</div><div class="stat-value">' + S.reports.length + "</div></div>" +
      "</div>" +
      '<div class="split">' +
        '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">⏰</span>Overdue books</h3>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="go" data-tab="loans">All loans</button></div>' +
          (overdue.length
            ? '<div class="table-wrap"><table><thead><tr><th>Student</th><th>Book</th><th>Due</th><th class="num">Late</th><th></th></tr></thead><tbody>' +
              overdue.sort(function (a, b) { return a.dueAt.localeCompare(b.dueAt); }).map(function (l) {
                const b = bookById(l.bookId);
                return "<tr><td>" + esc(studentName(l.student)) + "</td><td>" + esc(b ? b.title : l.bookId) +
                  "</td><td>" + fmtDate(l.dueAt) + '</td><td class="num"><span class="chip bad">' + daysLate(l.dueAt) + "d</span></td>" +
                  '<td class="num"><button type="button" class="btn btn-sm btn-ghost" data-action="return-loan" data-loan="' + esc(l.id) + '">Return</button></td></tr>';
              }).join("") + "</tbody></table></div>"
            : '<div class="notice ok">✅ No overdue books. Well done!</div>') +
        "</div>" +
        '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">📈</span>Most borrowed</h3></div>' +
          (popular.length ? '<div class="stack" style="gap:8px">' + popular.map(function (p) {
            return '<div class="row-between small"><span>' + esc(p.title) + '</span><span class="chip">' + p.count + (p.count === 1 ? " loan" : " loans") + "</span></div>";
          }).join("") + "</div>" : '<p class="muted small">No loans yet.</p>') +
          '<div class="divider"></div><div class="section-label" style="margin-top:0">Recent activity</div>' +
          (recent.length ? '<div class="stack" style="gap:7px">' + recent.slice(0, 6).map(function (r) {
            return '<div class="small"><span class="muted tiny">' + esc(fmtDate(String(r.date).slice(0, 10))) + "</span> · " + esc(r.text) + "</div>";
          }).join("") + "</div>" : '<p class="muted small">Nothing yet.</p>') +
        "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------
     Teacher — Books
     ------------------------------------------------------------ */
  function viewTeacherBooks() {
    const q = S.filters.bookq.trim().toLowerCase();
    const rows = S.books.filter(function (b) {
      if (!q) return true;
      return String(b.title).toLowerCase().indexOf(q) >= 0 ||
        String(b.author || "").toLowerCase().indexOf(q) >= 0 ||
        String(b.id).toLowerCase().indexOf(q) >= 0;
    });
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Books</h2>' +
        '<p class="page-sub">' + paperBooks().length + " paper titles (" + bookCopiesTotal() + " copies) + " + A.EBOOKS.length + " e-books. Duplicate titles are checked when you save.</p></div>" +
        '<div class="page-head-actions"><button type="button" class="btn" data-action="add-book">+ Add book</button></div></div>' +
      '<div class="toolbar"><div class="search-box"><input type="search" id="bookq" value="' + esc(S.filters.bookq) + '" placeholder="Search title, author or book ID"></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Book ID</th><th>Title</th><th>Category</th><th class="num">Copies</th><th class="num">Out</th><th class="num">Available</th><th>Type</th><th></th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (b) {
        const out = activeLoans(b.id).length;
        const avail = copiesAvailable(b);
        return "<tr><td><span class=\"cell-sub\">" + esc(b.id) + '</span></td>' +
          '<td><div class="cell-title">' + esc(b.title) + '</div><div class="cell-sub">' + esc(b.author || "—") + "</div></td>" +
          "<td>" + categoryChip(b.category) + "</td>" +
          '<td class="num">' + (isEbook(b) ? "—" : b.copies) + "</td>" +
          '<td class="num">' + (isEbook(b) ? "—" : out) + "</td>" +
          '<td class="num">' + (isEbook(b) ? '<span class="chip eb">unlimited</span>' : '<span class="chip ' + (avail > 0 ? "ok" : "bad") + '">' + avail + "</span>") + "</td>" +
          "<td>" + (isEbook(b) ? '<span class="chip eb">Book</span>' : '<span class="chip">Paper</span>') + "</td>" +
          '<td class="num nowrap">' +
            (isEbook(b) ? "" : '<button type="button" class="btn btn-sm btn-ghost" data-action="edit-book" data-book="' + esc(b.id) + '">Edit</button> ') +
            '<button type="button" class="btn btn-sm btn-ghost" data-action="edit-quiz" data-book="' + esc(b.id) + '">Quiz</button> ' +
            (isEbook(b) ? "" : '<button type="button" class="btn btn-sm btn-ghost" data-action="delete-book" data-book="' + esc(b.id) + '">Delete</button>') +
          "</td></tr>";
      }).join("") : '<tr><td colspan="8" class="muted">No books match that search.</td></tr>') +
      "</tbody></table></div>";
  }

  function openBookModal(bookId) {
    const b = bookId ? bookById(bookId) : null;
    const nextId = suggestBookId();
    const body = '<form id="bookForm" data-form="save-book">' +
      '<input type="hidden" name="originalId" value="' + esc(b ? b.id : "") + '">' +
      '<div class="form-grid">' +
        '<div class="full"><label for="bkTitle">Title *</label><input type="text" id="bkTitle" name="title" required maxlength="160" value="' + esc(b ? b.title : "") + '" placeholder="e.g. Charlotte’s Web"></div>' +
        '<div class="full"><label for="bkAuthor">Author</label><input type="text" id="bkAuthor" name="author" maxlength="120" value="' + esc(b ? b.author : "") + '" placeholder="e.g. E. B. White"></div>' +
        '<div><label for="bkCategory">Category *</label><select id="bkCategory" name="category" required>' +
          A.CATEGORIES.map(function (c) { return '<option value="' + esc(c) + '"' + (b && b.category === c ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") +
        "</select></div>" +
        '<div><label for="bkCopies">Copies *</label><input type="number" id="bkCopies" name="copies" min="1" max="999" required value="' + (b ? b.copies : 1) + '"></div>' +
        '<div><label for="bkId">Book ID</label><input type="text" id="bkId" name="id" maxlength="40" value="' + esc(b ? b.id : nextId) + '"' + (b ? " readonly" : "") + ">" +
          '<p class="field-hint">' + (b ? "The Book ID cannot change after saving, so loans and quizzes stay linked." : "Leave the suggested ID, or use your own label.") + "</p></div>" +
      "</div>" +
      '<p class="field-hint mt">Copies = how many physical copies the library owns.</p>' +
      "</form>";
    openModal({
      title: b ? "Edit book" : "Add a book",
      sub: b ? esc(b.title) : "Register a paper book on the library shelf.",
      body: body,
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="submit" form="bookForm" class="btn">' + (b ? "Save changes" : "Add book") + "</button>"
    });
  }

  function suggestBookId() {
    let max = 0;
    S.books.forEach(function (b) {
      const m = String(b.id).match(/(\d+)\s*$/);
      if (m) max = Math.max(max, Number(m[1]));
    });
    return "ACS-" + pad(max + 1, 4);
  }

  function normalizeTitle(t) {
    return String(t || "").toLowerCase()
      .normalize ? String(t || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\s+/g, " ").trim()
        : String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function levenshtein(a, b) {
    a = String(a); b = String(b);
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        const cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function titleSimilarity(a, b) {
    const na = normalizeTitle(a), nb = normalizeTitle(b);
    if (!na || !nb) return 0;
    if (na === nb) return 1;
    const dist = levenshtein(na, nb);
    return 1 - dist / Math.max(na.length, nb.length);
  }

  function findSimilarBook(title, excludeId) {
    let best = null;
    S.books.forEach(function (b) {
      if (b.id === excludeId) return;
      const sim = titleSimilarity(title, b.title);
      if (sim >= 0.84 && (!best || sim > best.sim)) best = { book: b, sim: sim };
    });
    return best;
  }

  function showDuplicateWarning(data, dup) {
    S.pendingBookSave = data;
    openModal({
      title: "Possible duplicate book",
      sub: "This looks like a book that is already on the shelf.",
      body: '<div class="notice">📚 <div><b>“' + esc(data.title) + '”</b> looks ' +
        Math.round(dup.sim * 100) + "% similar to <b>“" + esc(dup.book.title) + "”</b> (" +
        esc(dup.book.id) + ").</div></div>" +
        '<p class="small muted mt">If it is the same book, go back and add copies to the existing record instead. If it is a different book, you can save it anyway.</p>' +
        '<div class="table-wrap mt"><table><thead><tr><th>Existing</th><th>New entry</th></tr></thead><tbody><tr>' +
        "<td>" + esc(dup.book.title) + "<br><span class=\"cell-sub\">" + esc(dup.book.author || "") + " · " + esc(dup.book.id) + "</span></td>" +
        "<td>" + esc(data.title) + "<br><span class=\"cell-sub\">" + esc(data.author || "") + " · " + esc(data.id) + "</span></td></tr></tbody></table></div>",
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Go back and fix</button>' +
        '<button type="button" class="btn btn-danger" data-action="save-book-anyway">Save anyway</button>'
    });
  }

  async function saveBook(data) {
    // Editing keeps the original Book ID: loans, quizzes and logs are linked to it,
    // and saving under a new ID would leave the old record behind as a duplicate.
    if (data.originalId) data = Object.assign({}, data, { id: data.originalId });
    const existing = bookById(data.id);
    if (existing && existing.id !== data.originalId) {
      toast("Book ID " + data.id + " is already used.", "bad");
      return false;
    }
    const copiesOut = existing ? activeLoans(existing.id).length : 0;
    if (existing && (Number(data.copies) || 1) < copiesOut) {
      toast(copiesOut + " copies are on loan, so Copies cannot be lower than " + copiesOut + ".", "bad");
      return false;
    }
    const record = {
      id: data.id,
      title: data.title,
      author: data.author,
      category: data.category,
      copies: Number(data.copies) || 1,
      type: "paper",
      addedAt: existing ? existing.addedAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await DB.put("books", record);
    closeModal();
    await refresh();
    toast(existing ? "Book updated." : "“" + record.title + "” added.", "ok");
    return true;
  }

  /* ------------------------------------------------------------
     Teacher — Borrow & Return
     ------------------------------------------------------------ */
  function viewTeacherLoans() {
    const q = (S.filters.loanq || "").trim().toLowerCase();
    const selected = S.loanStudent ? studentById(S.loanStudent) : null;
    const matches = q ? S.students.filter(function (s) {
      return String(s.name).toLowerCase().indexOf(q) >= 0 || String(s.admission_no).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 8) : [];

    const books = S.books.filter(function (b) { return !isEbook(b); });
    const loanRows = activeLoans().sort(function (a, b) { return a.dueAt.localeCompare(b.dueAt); });
    const overdue = loanRows.filter(isOverdue);
    const returned = S.loans.filter(function (l) { return !!l.returnedAt; })
      .sort(function (a, b) { return String(b.returnedAt).localeCompare(String(a.returnedAt)); }).slice(0, 15);

    return '' +
      '<div class="page-head"><div><h2 class="page-title">Borrow &amp; Return</h2>' +
        '<p class="page-sub">Loans last ' + A.LOAN_DAYS + ' days. A student cannot borrow the same title twice, and a title cannot go out when no copy is free.</p></div></div>' +
      '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">📤</span>Lend a book</h3></div>' +
        '<div class="form-grid">' +
          '<div><label for="loanStudentSearch">Student (name or admission no)</label>' +
            '<input type="search" id="loanStudentSearch" value="' + esc(S.filters.loanq || "") + '" placeholder="Type a name or ACS-…" autocomplete="off">' +
            (selected
              ? '<div class="mt"><span class="chip ok">' + esc(selected.name) + " · " + esc(selected.admission_no) +
                '</span> <button type="button" class="btn btn-sm btn-ghost" data-action="clear-loan-student">Change</button></div>'
              : (matches.length
                ? '<div class="row mt">' + matches.map(function (s) {
                    return '<button type="button" class="btn btn-sm btn-subtle" data-action="loan-pick-student" data-student="' + esc(s.admission_no) + '">' + esc(s.name) + " · " + esc(s.admission_no) + "</button>";
                  }).join("") + "</div>"
                : '<p class="field-hint">' + (q ? "No student matches." : "Start typing to find a student.") + "</p>")) +
          "</div>" +
          '<div><label for="loanBook">Book</label><select id="loanBook">' + books.map(function (b) {
            const avail = copiesAvailable(b);
            return '<option value="' + esc(b.id) + '"' + (avail <= 0 ? " disabled" : "") + ">" + esc(b.title) + " — " + (avail > 0 ? avail + " free" : "all out") + "</option>";
          }).join("") + "</select></div>" +
          '<div><label>Due back</label><div class="btn btn-subtle btn-block" style="cursor:default;justify-content:flex-start">' + fmtDate(addDays(isoToday(), A.LOAN_DAYS)) + "</div></div>" +
          '<div><label>&nbsp;</label><button type="button" class="btn btn-block" data-action="lend" ' + (books.length ? "" : "disabled") + ">Lend book</button></div>" +
        "</div></div>" +
      '<div class="panel mt"><div class="panel-head"><h3 class="panel-title"><span class="emoji">📚</span>On loan (' + loanRows.length + ")</h3>" +
        (overdue.length ? '<span class="chip bad">' + overdue.length + " overdue</span>" : '<span class="chip ok">none overdue</span>') + "</div>" +
        (loanRows.length ? '<div class="table-wrap"><table><thead><tr><th>Student</th><th>Book</th><th>Borrowed</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody>' +
          loanRows.map(function (l) {
            const b = bookById(l.bookId);
            const late = daysLate(l.dueAt);
            return "<tr><td><div class=\"cell-title\">" + esc(studentName(l.student)) + '</div><div class="cell-sub">' + esc(l.student) + "</div></td>" +
              "<td>" + esc(b ? b.title : l.bookId) + "</td><td>" + fmtDate(l.borrowedAt) + "</td><td>" + fmtDate(l.dueAt) + "</td>" +
              '<td><span class="chip ' + (late ? "bad" : "ok") + '">' + (late ? late + " day" + (late > 1 ? "s" : "") + " late" : "On time") + "</span></td>" +
              '<td class="num"><button type="button" class="btn btn-sm btn-ghost" data-action="return-loan" data-loan="' + esc(l.id) + '">Return</button></td></tr>';
          }).join("") + "</tbody></table></div>"
          : '<p class="muted small">No books are out.</p>') +
      "</div>" +
      '<div class="panel mt"><div class="panel-head"><h3 class="panel-title"><span class="emoji">↩️</span>Recently returned</h3></div>' +
        (returned.length ? '<div class="table-wrap"><table><thead><tr><th>Student</th><th>Book</th><th>Returned</th></tr></thead><tbody>' +
          returned.map(function (l) {
            const b = bookById(l.bookId);
            return "<tr><td>" + esc(studentName(l.student)) + "</td><td>" + esc(b ? b.title : l.bookId) + "</td><td>" + fmtDate(l.returnedAt) + "</td></tr>";
          }).join("") + "</tbody></table></div>" : '<p class="muted small">Nothing returned yet.</p>') +
      "</div>";
  }

  async function lendBook() {
    const st = S.loanStudent ? studentById(S.loanStudent) : null;
    const sel = $("#loanBook");
    const bookId = sel ? sel.value : null;
    const book = bookById(bookId);
    if (!st) { toast("Choose a student first.", "warn"); return; }
    if (!book) { toast("Choose a book first.", "warn"); return; }
    const mine = activeLoans(bookId).find(function (l) { return l.student === st.admission_no; });
    if (mine) { toast(st.name + " already has this book (due " + fmtDate(mine.dueAt) + ").", "warn"); return; }
    if (copiesAvailable(book) <= 0) { toast("All copies of “" + book.title + "” are out.", "bad"); return; }
    const loan = {
      id: uid("loan"), bookId: bookId, student: st.admission_no,
      borrowedAt: isoToday(), dueAt: addDays(isoToday(), A.LOAN_DAYS), returnedAt: null,
      createdAt: new Date().toISOString()
    };
    await DB.put("loans", loan);
    S.loanStudent = null;
    S.filters.loanq = "";
    await refresh();
    toast("“" + book.title + "” lent to " + st.name + ". Due " + fmtDate(loan.dueAt) + ".", "ok");
  }

  async function returnLoan(loanId) {
    // Only a teacher records a return, once the book is physically back on the shelf.
    if (S.mode !== "teacher") { toast("Please give the book to your librarian to return it.", "warn"); return; }
    const loan = S.loans.find(function (l) { return l.id === loanId; });
    if (!loan) return;
    if (loan.returnedAt) { toast("This loan was already returned.", "warn"); return; }
    const b = bookById(loan.bookId);
    loan.returnedAt = isoToday();
    await DB.put("loans", loan);
    await refresh();
    toast("“" + (b ? b.title : loan.bookId) + "” returned by " + studentName(loan.student) + ".", "ok");
  }

  /* ------------------------------------------------------------
     Teacher — Students (register, import, export)
     ------------------------------------------------------------ */
  function viewTeacherStudents() {
    const q = (S.filters.sq || "").trim().toLowerCase();
    const rows = S.students.filter(function (s) {
      if (!q) return true;
      return String(s.name).toLowerCase().indexOf(q) >= 0 || String(s.admission_no).toLowerCase().indexOf(q) >= 0 || String(s.grade || "").toLowerCase().indexOf(q) >= 0;
    });
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Students</h2>' +
        '<p class="page-sub">' + S.students.length + " students. <b>admission_no</b> is the key used when importing from and exporting to your student-management system.</p></div>" +
        '<div class="page-head-actions"><button type="button" class="btn" data-action="add-student">+ Add student</button>' +
        '<button type="button" class="btn btn-ghost" data-action="open-import">⬆ Import CSV/JSON</button></div></div>' +
      '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">⬇</span>Export records</h3>' +
        '<div class="row">' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="json">Everything (JSON)</button>' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="students">Students CSV</button>' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="loans">Loans CSV</button>' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="reading">Reading CSV</button>' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="challenges">Challenges CSV</button>' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="scores">Quiz scores CSV</button>' +
          '<button type="button" class="btn btn-sm btn-subtle" data-action="export" data-kind="reports">Reports CSV</button>' +
        "</div></div>" +
        '<p class="small muted" style="margin:0">Exports are keyed by admission_no so they can be matched back in the student-management system. Nothing leaves this device until you press an export button.</p>' +
      "</div>" +
      '<div class="toolbar mt"><div class="search-box"><input type="search" id="sq" value="' + esc(S.filters.sq) + '" placeholder="Search students"></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Admission no</th><th>Name</th><th>Class</th><th class="num">Books out</th><th class="num">Finished</th><th class="num">Quiz avg</th><th></th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (s) {
        const out = activeLoans().filter(function (l) { return l.student === s.admission_no; }).length;
        const finished = booksFinishedBy(s.admission_no, null, null).size;
        const sc = S.scores.filter(function (x) { return x.student === s.admission_no; });
        const avg = sc.length ? Math.round(sc.reduce(function (n, x) { return n + x.percent; }, 0) / sc.length) : null;
        return "<tr><td><b>" + esc(s.admission_no) + "</b></td><td>" + esc(s.name) + "</td><td>" + esc(s.grade || "—") + "</td>" +
          '<td class="num">' + out + '</td><td class="num">' + finished + '</td><td class="num">' + (avg == null ? "—" : avg + "%") + "</td>" +
          '<td class="num nowrap"><button type="button" class="btn btn-sm btn-ghost" data-action="edit-student" data-student="' + esc(s.admission_no) + '">Edit</button> ' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="delete-student" data-student="' + esc(s.admission_no) + '">Delete</button></td></tr>';
      }).join("") : '<tr><td colspan="7" class="muted">No students yet. Add one or import a CSV file.</td></tr>') +
      "</tbody></table></div>";
  }

  function openStudentModal(admissionNo) {
    const s = admissionNo ? studentById(admissionNo) : null;
    openModal({
      title: s ? "Edit student" : "Add a student",
      sub: s ? "Admission number stays the same so records stay linked." : "No student-management import needed — you can register children directly.",
      body: '<form id="studentForm" data-form="save-student">' +
        '<input type="hidden" name="editing" value="' + (s ? "1" : "") + '">' +
        '<div class="form-grid">' +
          '<div><label for="stNo">Admission no *</label><input type="text" id="stNo" name="admission_no" required maxlength="40" value="' + esc(s ? s.admission_no : "") + '"' + (s ? " readonly" : "") + ' placeholder="ACS-2026-007"></div>' +
          '<div><label for="stName">Full name *</label><input type="text" id="stName" name="name" required maxlength="80" value="' + esc(s ? s.name : "") + '" placeholder="Aisha Nakato"></div>' +
          '<div><label for="stGrade">Class</label><select id="stGrade" name="grade">' +
            ["KG", "P1", "P2", "P3", "P4", "P5", "P6", "P7"].map(function (g) {
              return '<option' + (s && normalizeGrade(s.grade) === g ? " selected" : "") + ">" + g + "</option>";
            }).join("") + "</select></div>" +
        "</div></form>",
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="submit" form="studentForm" class="btn">' + (s ? "Save changes" : "Add student") + "</button>"
    });
  }

  function openImportModal() {
    openModal({
      title: "Import students",
      sub: "Bring a class list from your student-management system.",
      wide: true,
      body: '<div class="notice blue">📄 <div>Accepted: <b>CSV</b> or <b>JSON</b>. Each row needs <b>admission_no</b> and <b>name</b>; <b>grade</b> is optional. Rows with an existing admission_no update that student.</div></div>' +
        '<div class="mt"><label for="importFile">Choose a file</label><input type="file" id="importFile" accept=".csv,.json,text/csv,application/json"></div>' +
        '<div class="mt"><label for="importText">…or paste CSV / JSON here</label>' +
          '<textarea id="importText" rows="7" placeholder="admission_no,name,grade&#10;ACS-2026-010,Esther Adongo,P2&#10;ACS-2026-011,Samuel Kigongo,P5"></textarea></div>' +
        '<p class="field-hint mt">CSV example: <code>admission_no,name,grade</code>. JSON example: <code>[{"admission_no":"ACS-001","name":"Aisha","grade":"P3"}]</code></p>',
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="button" class="btn" data-action="run-import">Import students</button>'
    });
    const file = $("#importFile");
    if (file) {
      file.addEventListener("change", function () {
        const f = file.files && file.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = function () {
          const ta = $("#importText");
          if (ta) ta.value = String(reader.result || "");
          toast("Loaded " + f.name + " — press Import students.", "ok");
        };
        reader.readAsText(f);
      });
    }
  }

  function parseCSV(text) {
    const rows = [];
    let row = [], field = "", inQuotes = false;
    const src = String(text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    for (let i = 0; i < src.length; i++) {
      const ch = src.charAt(i);
      if (inQuotes) {
        if (ch === '"') {
          if (src.charAt(i + 1) === '"') { field += '"'; i++; }
          else inQuotes = false;
        } else field += ch;
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field); field = "";
      } else if (ch === "\n") {
        row.push(field); field = "";
        if (row.some(function (c) { return String(c).trim() !== ""; })) rows.push(row);
        row = [];
      } else field += ch;
    }
    row.push(field);
    if (row.some(function (c) { return String(c).trim() !== ""; })) rows.push(row);
    return rows;
  }

  function headerKey(h) {
    return String(h || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  // Column names (after headerKey) that a class-list export may use.
  const ADMISSION_KEYS = ["admissionno", "admissionnumber", "admission", "studentid", "studentno", "studentnumber", "regno", "registrationno", "id"];
  const NAME_KEYS = ["name", "studentname", "fullname", "pupilname"];
  const GRADE_KEYS = ["grade", "class", "level", "section"];

  function firstValue(map, keys) {
    for (let i = 0; i < keys.length; i++) {
      const v = map[keys[i]];
      if (v != null && String(v).trim() !== "") return v;
    }
    return "";
  }

  function normalizeStudentRecord(obj) {
    const map = {};
    Object.keys(obj || {}).forEach(function (k) { map[headerKey(k)] = obj[k]; });
    return {
      admission_no: String(firstValue(map, ADMISSION_KEYS)).trim(),
      name: String(firstValue(map, NAME_KEYS)).trim(),
      grade: normalizeGrade(firstValue(map, GRADE_KEYS))
    };
  }

  function parseStudentImport(text) {
    const raw = String(text || "").trim();
    if (!raw) return { rows: [], errors: ["Nothing to import."] };
    let objects = [];
    const errors = [];
    if (raw.charAt(0) === "[" || raw.charAt(0) === "{") {
      try {
        const data = JSON.parse(raw);
        const arr = Array.isArray(data) ? data : (Array.isArray(data.students) ? data.students : []);
        objects = arr;
      } catch (e) {
        return { rows: [], errors: ["That JSON could not be read: " + e.message] };
      }
    } else {
      const rows = parseCSV(raw);
      if (rows.length < 1) return { rows: [], errors: ["The CSV is empty."] };
      const headers = rows[0].map(headerKey);
      const hasHeader = headers.some(function (h) {
        return ADMISSION_KEYS.indexOf(h) >= 0 || NAME_KEYS.indexOf(h) >= 0;
      });
      const headerRow = hasHeader ? rows[0] : ["admission_no", "name", "grade"];
      rows.slice(hasHeader ? 1 : 0).forEach(function (cells) {
        const obj = {};
        headerRow.forEach(function (h, i) { obj[h] = cells[i]; });
        objects.push(obj);
      });
    }
    const seen = {};
    const cleaned = [];
    objects.forEach(function (o, i) {
      const rec = normalizeStudentRecord(o);
      if (!rec.admission_no || !rec.name) {
        if (errors.length < 4) errors.push("Row " + (i + 1) + " skipped: admission_no and name are required.");
        return;
      }
      if (seen[rec.admission_no]) return;
      seen[rec.admission_no] = true;
      cleaned.push(rec);
    });
    return { rows: cleaned, errors: errors };
  }

  async function runStudentImport() {
    const ta = $("#importText");
    const parsed = parseStudentImport(ta ? ta.value : "");
    closeModal();
    if (!parsed.rows.length) {
      toast(parsed.errors[0] || "No valid students found.", "bad");
      return;
    }
    const existing = {};
    S.students.forEach(function (s) { existing[s.admission_no] = s; });
    let added = 0, updated = 0;
    const records = parsed.rows.map(function (r) {
      if (existing[r.admission_no]) { updated++; return Object.assign({}, existing[r.admission_no], { name: r.name, grade: r.grade || existing[r.admission_no].grade }); }
      added++;
      return { admission_no: r.admission_no, name: r.name, grade: r.grade, createdAt: new Date().toISOString() };
    });
    await DB.bulkPut("students", records);
    await refresh();
    toast("Imported: " + added + " new, " + updated + " updated.", "ok");
    if (parsed.errors.length) toast(parsed.errors[0], "warn");
  }

  /* ------------------------------------------------------------
     Teacher — Challenges
     ------------------------------------------------------------ */
  function viewTeacherChallenges() {
    const today = isoToday();
    const cards = S.challenges.slice().sort(function (a, b) { return String(b.start).localeCompare(String(a.start)); }).map(function (c) {
      const audience = S.students.filter(function (s) { return challengeAppliesTo(s, c); });
      const achieved = audience.filter(function (s) { return challengeProgress(s.admission_no, c) >= c.goal; });
      const active = inRange(today, c.start, c.end);
      return '<div class="panel">' +
        '<div class="row-between"><div><h3 class="panel-title">' + esc(c.title) + "</h3>" +
          '<p class="small muted" style="margin:4px 0 0">' + fmtDate(c.start) + " – " + fmtDate(c.end) +
          " · goal " + c.goal + " books · " + esc(c.grade || "All") + "</p></div>" +
          '<span class="chip ' + (active ? "ok" : "") + '">' + (active ? "Running" : "Ended") + "</span></div>" +
        '<div class="progress-row mt"><span>' + achieved.length + " of " + audience.length + " students reached the goal</span><span>" + (audience.length ? Math.round(achieved.length / audience.length * 100) : 0) + "%</span></div>" +
        '<div class="progress"><div class="progress-bar gold" style="width:' + (audience.length ? Math.round(achieved.length / audience.length * 100) : 0) + '%"></div></div>' +
        '<div class="row mt"><span class="badge-earned">' + esc(c.badge || "Badge") + "</span>" +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="edit-challenge" data-challenge="' + esc(c.id) + '">Edit</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="delete-challenge" data-challenge="' + esc(c.id) + '">Delete</button></div>' +
        '<p class="field-hint mt">' + esc(c.note || "") + "</p>" +
        (achieved.length ? '<div class="pill-list mt">' + achieved.slice(0, 10).map(function (s) { return '<span class="chip warn">' + esc(s.name) + "</span>"; }).join("") + "</div>" : "") +
        "</div>";
    }).join("");
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Challenges</h2>' +
        '<p class="page-sub">A challenge counts <b>different finished books</b> (reading logs marked finished and books marked read) inside its dates.</p></div>' +
        '<div class="page-head-actions"><button type="button" class="btn" data-action="new-challenge">+ New challenge</button></div></div>' +
      (cards ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">' + cards + "</div>"
        : emptyState("🏅", "No challenges yet. Create one, for example “Read 5 books this month”."));
  }

  function openChallengeModal(id) {
    const c = id ? S.challenges.find(function (x) { return x.id === id; }) : null;
    const today = isoToday();
    openModal({
      title: c ? "Edit challenge" : "New reading challenge",
      sub: "Students see the progress bar and earn the badge automatically.",
      body: '<form id="challengeForm" data-form="save-challenge">' +
        '<input type="hidden" name="id" value="' + esc(c ? c.id : "") + '">' +
        '<div class="form-grid">' +
          '<div class="full"><label for="chTitle">Title *</label><input type="text" id="chTitle" name="title" required maxlength="100" value="' + esc(c ? c.title : "Read 5 books this month") + '"></div>' +
          '<div><label for="chGoal">Books to finish *</label><input type="number" id="chGoal" name="goal" min="1" max="100" required value="' + (c ? c.goal : 5) + '"></div>' +
          '<div><label for="chStart">Start</label><input type="date" id="chStart" name="start" value="' + (c ? c.start : monthStart(today)) + '"></div>' +
          '<div><label for="chEnd">End</label><input type="date" id="chEnd" name="end" value="' + (c ? c.end : monthEnd(today)) + '"></div>' +
          '<div><label for="chGrade">Who</label><select id="chGrade" name="grade">' +
            ["All", "KG", "P1", "P2", "P3", "P4", "P5", "P6", "P7"].map(function (g) {
              return '<option' + (c && c.grade === g ? " selected" : "") + ">" + g + "</option>";
            }).join("") + "</select></div>" +
          '<div><label for="chBadge">Badge name</label><input type="text" id="chBadge" name="badge" maxlength="60" value="' + esc(c ? c.badge : "⭐ Super Reader") + '"></div>' +
          '<div class="full"><label for="chNote">Note for students</label><input type="text" id="chNote" name="note" maxlength="160" value="' + esc(c ? c.note : "Finish 5 different books before the month ends.") + '"></div>' +
        "</div></form>",
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="submit" form="challengeForm" class="btn">' + (c ? "Save challenge" : "Create challenge") + "</button>"
    });
  }

  async function saveChallenge(data) {
    const goal = Number(data.goal) || 1;
    const start = data.start || monthStart(isoToday());
    const end = data.end || monthEnd(isoToday());
    if (end < start) { toast("The end date must be after the start date.", "bad"); return; }
    const existing = data.id ? S.challenges.find(function (c) { return c.id === data.id; }) : null;
    const record = {
      id: existing ? existing.id : uid("ch"),
      title: data.title,
      goal: goal,
      start: start,
      end: end,
      grade: data.grade || "All",
      badge: data.badge || "⭐ Super Reader",
      note: data.note || "",
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await DB.put("challenges", record);
    closeModal();
    await refresh();
    toast(existing ? "Challenge updated." : "Challenge created.", "ok");
  }

  /* ------------------------------------------------------------
     Teacher — Quizzes
     ------------------------------------------------------------ */
  function viewTeacherQuizzes() {
    const q = S.filters.quizq.trim().toLowerCase();
    const rows = S.books.filter(function (b) {
      if (!q) return true;
      return String(b.title).toLowerCase().indexOf(q) >= 0 || String(b.id).toLowerCase().indexOf(q) >= 0;
    });
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Quizzes</h2>' +
        '<p class="page-sub">Each quiz has 3–5 multiple-choice questions and must be answerable from the book itself. Book quizzes are built in; paper-book quizzes are written by the teacher.</p></div></div>' +
      '<div class="toolbar"><div class="search-box"><input type="search" id="quizq" value="' + esc(S.filters.quizq) + '" placeholder="Search a book to edit its quiz"></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Book</th><th>Category</th><th>Type</th><th class="num">Questions</th><th></th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (b) {
        const quiz = quizFor(b.id);
        return "<tr><td><div class=\"cell-title\">" + esc(b.title) + '</div><div class="cell-sub">' + esc(b.id) + "</div></td>" +
          "<td>" + categoryChip(b.category) + "</td>" +
          "<td>" + (isEbook(b) ? '<span class="chip eb">Book</span>' : '<span class="chip">Paper</span>') + "</td>" +
          '<td class="num">' + (quiz ? '<span class="chip ok">' + quiz.questions.length + "</span>" : '<span class="chip">none</span>') + "</td>" +
          '<td class="num"><button type="button" class="btn btn-sm btn-ghost" data-action="edit-quiz" data-book="' + esc(b.id) + '">' + (quiz ? "Edit quiz" : "Create quiz") + "</button></td></tr>";
      }).join("") : '<tr><td colspan="5" class="muted">No books match.</td></tr>') +
      "</tbody></table></div>";
  }

  let quizDraft = null;

  function openQuizEditor(bookId) {
    const b = bookById(bookId);
    if (!b) return;
    const existing = quizFor(bookId);
    quizDraft = {
      bookId: bookId,
      questions: existing ? JSON.parse(JSON.stringify(existing.questions)) : []
    };
    if (!quizDraft.questions.length) quizDraft.questions.push(emptyQuestion());
    renderQuizEditor();
  }

  function emptyQuestion() {
    return { q: "", options: ["", "", "", ""], answer: 0, explain: "", level: 2, concept: "", hint: "" };
  }

  function renderQuizEditor() {
    if (!quizDraft) return;
    const b = bookById(quizDraft.bookId);
    const body = '<div class="notice blue">📝 <div>Write questions using only what is inside “' + esc(b.title) + '”. Students see the explanation after every answer.</div></div>' +
      '<div id="quizEditorBlocks" class="mt">' + quizDraft.questions.map(function (qq, i) {
        return '<div class="panel" style="margin-bottom:12px;padding:14px" data-qblock="' + i + '">' +
          '<div class="row-between"><b>Question ' + (i + 1) + "</b>" +
            '<button type="button" class="btn btn-sm btn-ghost" data-action="quiz-del-q" data-i="' + i + '">Remove</button></div>' +
          '<div class="mt"><label>Question text</label><input type="text" data-qfield="q" data-i="' + i + '" value="' + esc(qq.q) + '" placeholder="What does Nia put the seed in?"></div>' +
          '<div class="form-grid mt">' + qq.options.map(function (opt, oi) {
            return '<div><label>Option ' + "ABCD"[oi] + (qq.answer === oi ? " · correct" : "") + "</label>" +
              '<input type="text" data-qfield="opt' + oi + '" data-i="' + i + '" value="' + esc(opt) + '" placeholder="Option ' + "ABCD"[oi] + '"></div>';
          }).join("") + "</div>" +
          '<div class="form-grid mt">' +
            '<div><label>Correct answer</label><select data-qfield="answer" data-i="' + i + '">' +
              [0, 1, 2, 3].map(function (n) { return '<option value="' + n + '"' + (qq.answer === n ? " selected" : "") + ">" + "ABCD"[n] + "</option>"; }).join("") +
            "</select></div>" +
            '<div><label>Level</label><select data-qfield="level" data-i="' + i + '">' +
              [1, 2, 3].map(function (n) { return '<option value="' + n + '"' + (Number(qq.level) === n ? " selected" : "") + ">Level " + n + "</option>"; }).join("") +
            "</select></div>" +
            '<div><label>Concept tag</label><input type="text" data-qfield="concept" data-i="' + i + '" value="' + esc(qq.concept || "") + '" placeholder="e.g. setting"></div>' +
          "</div>" +
          '<div class="mt"><label>Hint (shown when the answer is wrong)</label><input type="text" data-qfield="hint" data-i="' + i + '" value="' + esc(qq.hint || "") + '" placeholder="Look at page 2."></div>' +
          '<div class="mt"><label>Explanation (quotes or points to the page)</label><input type="text" data-qfield="explain" data-i="' + i + '" value="' + esc(qq.explain || "") + '" placeholder="Page 2 says, …"></div>' +
          "</div>";
      }).join("") + "</div>" +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="quiz-add-q">+ Add question</button>' +
      '<p class="field-hint mt">Aim for 3–5 questions. Levels 1–3 feed the adaptive practice (1 = recall, 3 = thinking).</p>';
    const modal = $("#modalRoot .modal");
    const footer = '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="button" class="btn" data-action="save-quiz">Save quiz</button>';
    if (modal) {
      const scroll = modal.scrollTop;
      modal.innerHTML = '<div class="modal-head"><div><h3>Quiz · ' + esc(b.title) + '</h3>' +
        '<p class="modal-sub">Questions must come from the book’s own text.</p></div>' +
        '<button type="button" class="modal-close" data-action="close-modal" aria-label="Close">✕</button></div>' +
        body + '<div class="modal-actions">' + footer + "</div>";
      modal.scrollTop = scroll;
    } else {
      openModal({ title: "Quiz · " + b.title, sub: "Questions must come from the book’s own text.", wide: true, body: body, footer: footer });
    }
  }

  function collectQuizDraft() {
    if (!quizDraft) return;
    quizDraft.questions = quizDraft.questions.map(function (qq, i) {
      const get = function (field) {
        const el = document.querySelector('[data-qfield="' + field + '"][data-i="' + i + '"]');
        return el ? el.value : "";
      };
      return {
        q: get("q"),
        options: [get("opt0"), get("opt1"), get("opt2"), get("opt3")],
        answer: Number(get("answer")) || 0,
        explain: get("explain"),
        hint: get("hint"),
        concept: get("concept"),
        level: Number(get("level")) || 2
      };
    });
  }

  async function saveQuizDraft() {
    collectQuizDraft();
    if (!quizDraft) return;
    const qs = quizDraft.questions.filter(function (q) { return q.q.trim(); });
    if (!qs.length) { toast("Add at least one question.", "bad"); return; }
    if (qs.length < 3) { toast("A quiz needs at least 3 questions.", "bad"); return; }
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i];
      if (q.options.some(function (o) { return !String(o).trim(); })) {
        toast("Question " + (i + 1) + " needs all four options.", "bad");
        return;
      }
      if (!q.explain.trim()) { toast("Question " + (i + 1) + " needs an explanation.", "bad"); return; }
    }
    if (qs.length > 5) toast("More than 5 questions — students will only see the first 5 in a quiz.", "warn");
    const b = bookById(quizDraft.bookId);
    await DB.put("quizzes", {
      bookId: quizDraft.bookId,
      title: b ? b.title : quizDraft.bookId,
      questions: qs,
      source: isEbook(b) ? "teacher-edited" : "teacher",
      updatedAt: new Date().toISOString()
    });
    quizDraft = null;
    closeModal();
    await refresh();
    toast("Quiz saved.", "ok");
  }

  /* ------------------------------------------------------------
     Teacher — Progress tracker
     ------------------------------------------------------------ */
  function viewTeacherProgress() {
    const bookId = S.filters.trackerBook || (quizFor(A.EBOOKS[0].id) ? A.EBOOKS[0].id : (S.books[0] && S.books[0].id));
    const book = bookById(bookId);
    const rows = S.students.map(function (s) {
      const best = bestScore(s.admission_no, bookId);
      const attempts = S.scores.filter(function (x) { return x.student === s.admission_no && x.bookId === bookId; }).length;
      const rep = reportFor(s.admission_no, bookId);
      return { s: s, best: best, attempts: attempts, report: rep };
    });
    const quizDone = rows.filter(function (r) { return r.best; }).length;
    const reportDone = rows.filter(function (r) { return r.report; }).length;
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Quiz &amp; Report Tracker</h2>' +
        '<p class="page-sub">See, book by book, who has taken the quiz and who has written a short book report.</p></div></div>' +
      '<div class="toolbar"><div style="flex:1 1 300px"><label for="trackerBook">Book</label><select id="trackerBook" data-change="tracker-book">' +
        S.books.map(function (b) {
          return '<option value="' + esc(b.id) + '"' + (b.id === bookId ? " selected" : "") + ">" + esc(b.title) + (quizFor(b.id) ? " · quiz ✓" : "") + "</option>";
        }).join("") + "</select></div>" +
        '<button type="button" class="btn btn-ghost" data-action="export" data-kind="scores">Export quiz scores</button></div>' +
      (book ? '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-label">Quiz completed</div><div class="stat-value">' + quizDone + "<small>/" + rows.length + "</small></div></div>" +
        '<div class="stat"><div class="stat-label">Reports written</div><div class="stat-value">' + reportDone + "<small>/" + rows.length + "</small></div></div>" +
        '<div class="stat"><div class="stat-label">Quiz questions</div><div class="stat-value">' + (quizFor(bookId) ? quizFor(bookId).questions.length : 0) + "</div></div>" +
      "</div>"
        : '<div class="notice">Add a book first.</div>') +
      '<div class="table-wrap"><table><thead><tr><th>Student</th><th>Class</th><th>Quiz</th><th>Best score</th><th>Attempts</th><th>Book report</th><th></th></tr></thead><tbody>' +
      rows.map(function (r) {
        return "<tr><td><div class=\"cell-title\">" + esc(r.s.name) + '</div><div class="cell-sub">' + esc(r.s.admission_no) + "</div></td>" +
          "<td>" + esc(r.s.grade || "—") + "</td>" +
          "<td>" + (r.best ? '<span class="chip ok">Done</span>' : '<span class="chip">Not yet</span>') + "</td>" +
          "<td>" + (r.best ? r.best.score + "/" + r.best.total + " (" + r.best.percent + "%)" : "—") + "</td>" +
          '<td class="num">' + r.attempts + "</td>" +
          "<td>" + (r.report ? '<span class="chip warn">Written ' + fmtDate(r.report.date) + "</span>" : '<span class="chip">—</span>') + "</td>" +
          '<td class="num">' + (r.report ? '<button type="button" class="btn btn-sm btn-ghost" data-action="view-report" data-student="' + esc(r.s.admission_no) + '" data-book="' + esc(bookId) + '">Read</button>' : "") + "</td></tr>";
      }).join("") +
      "</tbody></table></div>";
  }

  /* ------------------------------------------------------------
     Teacher — Settings
     ------------------------------------------------------------ */
  function viewTeacherSettings() {
    return '' +
      '<div class="page-head"><div><h2 class="page-title">Settings</h2>' +
        '<p class="page-sub">App information, backup and data controls.</p></div></div>' +
      '<div class="split"><div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">ℹ️</span>This app</h3></div>' +
        '<div class="stack" style="gap:8px">' +
          '<div class="row-between"><span class="muted">Version</span><b>v' + A.APP_VERSION + "</b></div>" +
          '<div class="row-between"><span class="muted">Books</span><b>' + S.books.length + " titles · " + bookCopiesTotal() + " paper copies</b></div>" +
          '<div class="row-between"><span class="muted">Students</span><b>' + S.students.length + "</b></div>" +
          '<div class="row-between"><span class="muted">Loans / reading / scores / reports</span><b>' + S.loans.length + " / " + S.reading.length + " / " + S.scores.length + " / " + S.reports.length + "</b></div>" +
          '<div class="row-between"><span class="muted">Storage</span><span class="chip ' + (memMode ? "bad" : "ok") + '">' + (memMode ? "Preview memory only" : "IndexedDB amen-library-db") + "</span></div>" +
          '<div class="row-between"><span class="muted">Offline app shell</span><span class="chip ' + ("serviceWorker" in navigator ? "ok" : "") + '">' + ("serviceWorker" in navigator ? "Service worker ready" : "Not available") + "</span></div>" +
        "</div>" +
        '<div class="divider"></div>' +
        '<h3 class="panel-title"><span class="emoji">💾</span>Full backup</h3>' +
        '<p class="small muted mt">One JSON file with every book, student, loan, reading log, challenge, quiz, score and report. Use this before changing devices.</p>' +
        '<button type="button" class="btn btn-subtle" data-action="export" data-kind="backup">Download full backup</button>' +
      "</div>" +
      '<div class="panel"><div class="panel-head"><h3 class="panel-title"><span class="emoji">🔐</span>Privacy</h3></div>' +
        '<p class="small">Children’s records never leave this device on their own. There is no server, no account and no external AI call. A teacher decides when to export. Keep the device and its backups safe.</p>' +
        '<div class="divider"></div>' +
        '<h3 class="panel-title"><span class="emoji">🧹</span>Erase all data</h3>' +
        '<p class="small muted mt">Deletes every book, student, loan, reading log, challenge, quiz, score and report on this device. Export a backup first — this cannot be undone.</p>' +
        '<button type="button" class="btn btn-danger" data-action="erase-data">Erase all data…</button>' +
      "</div></div>";
  }
  /* ------------------------------------------------------------
     Quiz engine (student)
     ------------------------------------------------------------ */
  let QZ = null;

  async function takeQuiz(bookId) {
    const quiz = quizFor(bookId);
    if (!quiz || !quiz.questions.length) {
      toast("There is no quiz for this book yet.", "warn");
      return;
    }
    await requireStudent(function () {
      const questions = quiz.questions.slice(0, 5).map(function (q, i) { return Object.assign({}, q, { i: i }); });
      QZ = { bookId: bookId, title: quiz.title, questions: questions, idx: 0, score: 0, answers: [], feedback: null };
      renderQuiz();
      navOpen("quiz", function () { closeQuiz(true); });
    });
  }

  function closeQuiz(fromBack) {
    if (!fromBack && QZ) navClosed("quiz");
    QZ = null;
    const el = $("#quizOverlay");
    if (el) el.remove();
    document.body.style.overflow = S.reader ? "hidden" : "";
    refresh();
  }

  function renderQuiz() {
    let old = $("#quizOverlay");
    if (old) old.remove();
    if (!QZ) return;
    const wrap = document.createElement("div");
    wrap.id = "quizOverlay";
    wrap.className = "quiz-overlay";
    const q = QZ.questions[QZ.idx];
    let inner;
    if (!q) {
      const percent = Math.round(QZ.score / QZ.questions.length * 100);
      const emoji = percent >= 80 ? "🏆" : percent >= 50 ? "🌟" : "📖";
      inner = '<div class="quiz-card"><div class="quiz-result">' +
        '<div class="result-emoji">' + emoji + "</div>" +
        '<div class="result-score">' + QZ.score + " / " + QZ.questions.length + "</div>" +
        "<p class=\"muted\">" + percent + "% correct · saved for " + esc(studentName(S.student)) + "</p>" +
        '<p class="small muted">Every answer is explained in the book. Read the pages again and try to beat your score.</p>' +
        '<div class="row" style="justify-content:center;margin-top:16px">' +
          '<button type="button" class="btn" data-action="quiz-close">Done</button>' +
          '<button type="button" class="btn btn-ghost" data-action="quiz-retry" data-book="' + esc(QZ.bookId) + '">Try again</button>' +
        "</div></div></div>";
    } else {
      const answered = !!QZ.feedback;
      inner = '<div class="quiz-card">' +
        '<div class="quiz-progress"><span class="small muted nowrap">Question ' + (QZ.idx + 1) + " of " + QZ.questions.length + "</span>" +
          '<div class="progress"><div class="progress-bar" style="width:' + Math.round(QZ.idx / QZ.questions.length * 100) + '%"></div></div>' +
          '<span class="small muted nowrap">' + QZ.score + " correct</span></div>" +
        '<p class="tiny muted" style="margin:0">' + esc(QZ.title) + "</p>" +
        '<div class="quiz-q">' + esc(q.q) + "</div>" +
        '<div class="options">' + q.options.map(function (opt, i) {
          let cls = "option";
          if (answered) {
            if (i === q.answer) cls += " correct";
            else if (i === QZ.feedback.chosen) cls += " wrong";
          }
          return '<button type="button" class="' + cls + '" data-action="quiz-answer" data-i="' + i + '"' + (answered ? " disabled" : "") + ">" +
            '<span class="opt-letter">' + "ABCD"[i] + "</span><span>" + esc(opt) + "</span></button>";
        }).join("") + "</div>" +
        (answered
          ? '<div class="explain"><b>' + (QZ.feedback.correct ? "Correct! 🎉" : "Not quite. 💡") + "</b> " + esc(q.explain || "") + "</div>" +
            '<div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-action="quiz-next">' +
            (QZ.idx + 1 >= QZ.questions.length ? "See my score" : "Next question") + " →</button></div>"
          : "") +
        '<p class="field-hint mt">Quiz questions come from this book only.</p>' +
        "</div>";
    }
    wrap.innerHTML = inner;
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
  }

  async function quizAnswer(i) {
    if (!QZ || QZ.feedback) return;
    const q = QZ.questions[QZ.idx];
    const correct = i === q.answer;
    if (correct) QZ.score += 1;
    QZ.feedback = { chosen: i, correct: correct };
    renderQuiz();
  }

  async function quizNext() {
    if (!QZ) return;
    QZ.idx += 1;
    QZ.feedback = null;
    if (QZ.idx >= QZ.questions.length) {
      renderQuiz();
      const record = {
        id: uid("score"),
        student: S.student,
        bookId: QZ.bookId,
        score: QZ.score,
        total: QZ.questions.length,
        percent: Math.round(QZ.score / QZ.questions.length * 100),
        date: isoToday(),
        mode: "quiz",
        createdAt: new Date().toISOString()
      };
      await DB.put("scores", record);
      S.scores.push(record);
    } else {
      renderQuiz();
    }
  }

  /* ------------------------------------------------------------
     Adaptive practice
     ------------------------------------------------------------ */
  function startPractice() {
    const e = tutorBook();
    const quiz = quizFor(e.id);
    if (!quiz || !quiz.questions.length) { toast("No questions for this book yet.", "warn"); return; }
    const questions = quiz.questions.map(function (q, i) { return Object.assign({}, q, { i: i }); });
    S.tutor.practice = {
      bookId: e.id, questions: questions, level: 1, used: [], current: null,
      feedback: null, retry: null, correct: 0, total: 0, done: false
    };
    S.tutor.practice.current = pickPracticeQuestion(1);
    render();
  }

  function pickPracticeQuestion(preferLevel) {
    const pr = S.tutor.practice;
    if (!pr) return null;
    const unused = pr.questions.filter(function (q) { return pr.used.indexOf(q.i) < 0; });
    if (!unused.length) return null;
    const exact = unused.filter(function (q) { return Number(q.level || 2) === preferLevel; });
    const pool = exact.length ? exact : unused;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function practiceAnswer(i) {
    const pr = S.tutor.practice;
    if (!pr || !pr.current || pr.feedback) return;
    const q = pr.current;
    const correct = i === q.answer;
    pr.feedback = { chosen: i, correct: correct };
    pr.used.push(q.i);
    pr.total += 1;
    if (correct) {
      pr.correct += 1;
      pr.level = Math.min(3, pr.level + 1);
      pr.retry = null;
    } else {
      const similar = pr.questions.find(function (x) {
        return pr.used.indexOf(x.i) < 0 && x.concept && q.concept && x.concept === q.concept;
      });
      pr.retry = similar ? similar.i : null;
    }
    render();
  }

  function practiceNext() {
    const pr = S.tutor.practice;
    if (!pr) return;
    if (pr.total >= 8) { pr.done = true; render(); return; }
    let next = null;
    if (pr.retry != null) next = pr.questions.find(function (q) { return q.i === pr.retry; });
    if (!next) next = pickPracticeQuestion(pr.level);
    if (!next) { pr.done = true; render(); return; }
    pr.current = next;
    pr.feedback = null;
    pr.retry = null;
    render();
  }

  /* ------------------------------------------------------------
     Reading Helper — ask + book reports
     ------------------------------------------------------------ */
  function askTutor(question) {
    const e = tutorBook();
    const text = String(question || "").trim();
    if (!text) return;
    S.tutor.chat.push({ role: "user", text: text });
    const result = askBook(e, text);
    S.tutor.chat.push({
      role: "bot",
      answer: result.answer,
      quote: result.ok ? result.quote : null,
      page: result.ok ? result.page : null
    });
    S.tutor.tab = "ask";
    render();
    const chat = $("#tutorChat");
    if (chat) chat.scrollTop = chat.scrollHeight;
  }

  function openReportModal(bookId) {
    requireStudent(async function (studentNo) {
      const b = bookById(bookId);
      const existing = reportFor(studentNo, bookId);
      openModal({
        title: "Book report · " + (b ? b.title : bookId),
        sub: "Write a few short English sentences: what happened, and what you liked.",
        wide: true,
        body: '<form id="reportForm" data-form="save-report">' +
          '<input type="hidden" name="bookId" value="' + esc(bookId) + '">' +
          '<label for="reportText">My report</label>' +
          '<textarea id="reportText" name="text" rows="7" maxlength="1200" required placeholder="This book is about…">' + esc(existing ? existing.text : "") + "</textarea>" +
          '<p class="field-hint mt"><span id="reportWords">0</span> words. Aim for 20–80 words.</p>' +
          "</form>",
        footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
          '<button type="submit" form="reportForm" class="btn">Save report</button>'
      });
      const ta = $("#reportText");
      const counter = $("#reportWords");
      const update = function () {
        if (!counter) return;
        const n = String(ta.value).trim().split(/\s+/).filter(Boolean).length;
        counter.textContent = n;
      };
      if (ta && counter) {
        ta.addEventListener("input", update);
        update();
        ta.focus();
      }
    });
  }

  /* ------------------------------------------------------------
     Import / export helpers
     ------------------------------------------------------------ */
  function csvEscape(value) {
    const s = String(value == null ? "" : value);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(headers, rows) {
    return "\ufeff" + [headers.map(csvEscape).join(",")].concat(rows.map(function (r) {
      return r.map(csvEscape).join(",");
    })).join("\r\n");
  }
  function download(filename, text, mime) {
    const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 800);
  }
  function stamp() { return isoToday().replace(/-/g, ""); }

  function buildExport(kind) {
    const generated = new Date().toISOString();
    if (kind === "backup" || kind === "json") {
      const payload = {
        app: "amen-library",
        app_version: A.APP_VERSION,
        generated_at: generated,
        students: S.students,
        books: S.books,
        loans: S.loans,
        reading_logs: S.reading,
        challenges: S.challenges,
        quizzes: Object.keys(S.quizzes).map(function (k) { return S.quizzes[k]; }),
        quiz_scores: S.scores,
        book_reports: S.reports,
        ebook_progress: Object.keys(S.progress).map(function (k) { return S.progress[k]; })
      };
      if (kind === "backup") return { name: "amen-library-backup-" + stamp() + ".json", text: JSON.stringify(payload, null, 2), mime: "application/json" };
      return { name: "amen-library-data-" + stamp() + ".json", text: JSON.stringify(payload, null, 2), mime: "application/json" };
    }
    if (kind === "students") {
      const rows = S.students.map(function (s) {
        return [s.admission_no, s.name, s.grade || ""];
      });
      return { name: "amen-library-students-" + stamp() + ".csv", text: toCSV(["admission_no", "name", "grade"], rows), mime: "text/csv;charset=utf-8" };
    }
    if (kind === "loans") {
      const rows = S.loans.slice().sort(function (a, b) { return String(a.borrowedAt).localeCompare(String(b.borrowedAt)); }).map(function (l) {
        const b = bookById(l.bookId);
        return [l.student, studentName(l.student), l.bookId, b ? b.title : "", l.borrowedAt, l.dueAt, l.returnedAt || "",
          l.returnedAt ? (l.returnedAt > l.dueAt ? "returned late" : "returned") : (l.dueAt < isoToday() ? "overdue" : "on loan")];
      });
      return { name: "amen-library-loans-" + stamp() + ".csv", text: toCSV(["admission_no", "name", "book_id", "title", "borrowed_at", "due_at", "returned_at", "status"], rows), mime: "text/csv;charset=utf-8" };
    }
    if (kind === "reading") {
      const rows = S.reading.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).map(function (r) {
        const b = bookById(r.bookId);
        return [r.student, studentName(r.student), r.bookId, b ? b.title : "", r.date, r.pages || 0, r.minutes || 0, r.finished === false ? "no" : "yes"];
      });
      return { name: "amen-library-reading-" + stamp() + ".csv", text: toCSV(["admission_no", "name", "book_id", "title", "date", "pages", "minutes", "finished"], rows), mime: "text/csv;charset=utf-8" };
    }
    if (kind === "challenges") {
      const rows = [];
      S.challenges.forEach(function (c) {
        S.students.forEach(function (s) {
          if (!challengeAppliesTo(s, c)) return;
          const progress = challengeProgress(s.admission_no, c);
          rows.push([s.admission_no, s.name, c.title, fmtDate(c.start), fmtDate(c.end), c.goal, progress, progress >= c.goal ? "achieved" : "in progress", progress >= c.goal ? (c.badge || "") : ""]);
        });
      });
      return { name: "amen-library-challenges-" + stamp() + ".csv", text: toCSV(["admission_no", "name", "challenge", "start", "end", "goal_books", "progress_books", "status", "badge"], rows), mime: "text/csv;charset=utf-8" };
    }
    if (kind === "scores") {
      const rows = S.scores.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).map(function (s) {
        const b = bookById(s.bookId);
        return [s.student, studentName(s.student), s.bookId, b ? b.title : "", s.score, s.total, s.percent, s.date, s.mode || "quiz"];
      });
      return { name: "amen-library-quiz-scores-" + stamp() + ".csv", text: toCSV(["admission_no", "name", "book_id", "title", "score", "total", "percent", "date", "mode"], rows), mime: "text/csv;charset=utf-8" };
    }
    if (kind === "reports") {
      const rows = S.reports.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).map(function (r) {
        const b = bookById(r.bookId);
        return [r.student, studentName(r.student), r.bookId, b ? b.title : "", r.date, (r.text || "").trim().split(/\s+/).filter(Boolean).length, (r.text || "").replace(/\s+/g, " ").trim()];
      });
      return { name: "amen-library-book-reports-" + stamp() + ".csv", text: toCSV(["admission_no", "name", "book_id", "title", "date", "words", "report"], rows), mime: "text/csv;charset=utf-8" };
    }
    return null;
  }

  function runExport(kind) {
    const out = buildExport(kind);
    if (!out) { toast("Nothing to export.", "warn"); return; }
    download(out.name, out.text, out.mime);
    toast("Exported " + out.name, "ok");
  }

  /* ------------------------------------------------------------
     Back button (phones)
     Every full-screen layer — the story reader, a book, a quiz, a dialog —
     adds one browser history step when it opens. The phone's back button then
     closes only the top layer instead of leaving the library. When a layer is
     closed by its own button, its step is taken back again (history.go) so the
     history always matches what is on screen. Opening a layer while that is
     still pending waits for it, so close-then-open sequences stay in order.
     ------------------------------------------------------------ */
  const NAV = { layers: [], back: 0, flushing: false, waitPush: 0 };
  function navPushState() {
    try { history.pushState({ amen: 1, d: NAV.layers.length }, ""); } catch (e) { /* history not available */ }
  }
  function navOpen(name, closeFn) {
    if (NAV.layers.some(function (l) { return l.name === name; })) return;
    NAV.layers.push({ name: name, close: closeFn });
    if (NAV.back || NAV.flushing) NAV.waitPush++;
    else navPushState();
  }
  function navClosed(name) {
    for (let i = NAV.layers.length - 1; i >= 0; i--) {
      if (NAV.layers[i].name !== name) continue;
      NAV.layers.splice(i, 1);
      NAV.back++;
      if (NAV.back === 1 && !NAV.flushing) setTimeout(navFlush, 0);
      return;
    }
  }
  function navFlush() {
    if (!NAV.back) return;
    const n = NAV.back;
    NAV.back = 0;
    NAV.flushing = true;
    try { history.go(-n); } catch (e) { NAV.flushing = false; }
  }
  window.addEventListener("popstate", function (ev) {
    if (NAV.flushing) {                       // our own history.go() finished
      NAV.flushing = false;
      if (NAV.back) { navFlush(); return; }
      while (NAV.waitPush > 0) { NAV.waitPush--; navPushState(); }
      return;
    }
    // The phone's back (or forward) button: close layers down to this step.
    const st = ev.state;
    const depth = st && st.amen ? st.d : 0;
    while (NAV.layers.length > depth) {
      const top = NAV.layers.pop();
      try { top.close(); } catch (e) { /* keep going */ }
    }
  });

  /* ------------------------------------------------------------
     Modal helpers
     ------------------------------------------------------------ */
  function openModal(opts) {
    const root = $("#modalRoot");
    if (!root) return;
    const wasOpen = !!root.innerHTML;
    root.innerHTML = '<div class="modal-backdrop" data-backdrop="1">' +
      '<div class="modal' + (opts.wide ? " wide" : "") + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
        '<div class="modal-head"><div><h3>' + esc(opts.title) + "</h3>" +
          (opts.sub ? '<p class="modal-sub">' + opts.sub + "</p>" : "") + "</div>" +
          '<button type="button" class="modal-close" data-action="close-modal" aria-label="Close">✕</button></div>' +
        '<div class="modal-body">' + opts.body + "</div>" +
        (opts.footer ? '<div class="modal-actions">' + opts.footer + "</div>" : "") +
      "</div></div>";
    document.body.style.overflow = "hidden";
    if (!wasOpen) navOpen("modal", function () { closeModal(true); });
    const focusTarget = root.querySelector("input:not([type=hidden]), select, textarea, button");
    if (focusTarget) setTimeout(function () { try { focusTarget.focus(); } catch (e) {} }, 30);
  }

  function closeModal(fromBack) {
    const root = $("#modalRoot");
    if (root) root.innerHTML = "";
    if (!fromBack) navClosed("modal");
    if (!S.reader && !QZ) document.body.style.overflow = "";
    else document.body.style.overflow = "hidden";
  }

  let NEXT_PICK = null;
  function nextStoryCandidates(finishedId) {
    const finished = ebookById(finishedId);
    const unread = function (e) {
      if (e.id === finishedId) return false;
      if (!S.student) return true;
      const p = progressFor(S.student, e.id);
      return !(p && p.read);
    };
    const same = A.EBOOKS.filter(function (e) { return finished && e.level === finished.level && unread(e); });
    const other = A.EBOOKS.filter(function (e) { return (!finished || e.level !== finished.level) && unread(e); });
    return same.concat(other);
  }
  function nextPickCard(e) {
    const n = readCount(e.id);
    return '<div class="next-pick">' +
      '<div class="next-cover" style="background:' + esc(e.color) + '" aria-hidden="true">' + e.emoji + "</div>" +
      '<div class="book-meta" style="justify-content:center">' + categoryChip(e.level) + "</div>" +
      '<div class="next-title">' + esc(e.title) + "</div>" +
      '<div class="small muted">' + esc(e.author) + "</div>" +
      '<p class="small" style="margin:8px 0 0">' + esc(e.blurb) + "</p>" +
      '<p class="tiny muted" style="margin:8px 0 0">' + e.pages.length + " pages · " + n + (n === 1 ? " read" : " reads") + " on this device</p>" +
    "</div>";
  }
  function renderNextPick() {
    if (!NEXT_PICK) return;
    const list = NEXT_PICK.list;
    if (!list.length) {
      openModal({
        title: "Pick your next story!",
        sub: "You have read every book in the library. Well done!",
        body: '<p class="small">Choose any book to read again, or take a quiz to reach Level 3.</p>',
        footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Maybe later</button>' +
          '<button type="button" class="btn btn-gold" data-action="next-go-books">Books</button>'
      });
      return;
    }
    const e = list[NEXT_PICK.i % list.length];
    openModal({
      title: "Pick your next story!",
      sub: "You finished a book — here is a good one to read next.",
      body: nextPickCard(e),
      footer: '<button type="button" class="btn btn-ghost" data-action="next-prev">‹ Prev</button>' +
        '<button type="button" class="btn btn-gold" data-action="next-read" data-book="' + esc(e.id) + '">Read it</button>' +
        '<button type="button" class="btn btn-ghost" data-action="next-next">Next ›</button>'
    });
  }
  function showNextStory(finishedId) {
    NEXT_PICK = { list: nextStoryCandidates(finishedId), i: 0 };
    renderNextPick();
  }

  /* ------------------------------------------------------------
     Data mutations + refresh
     ------------------------------------------------------------ */
  async function refresh() {
    await loadAll();
    render();
  }

  async function borrowBook(bookId) {
    await requireStudent(async function (studentNo) {
      const book = bookById(bookId);
      const st = studentById(studentNo);
      if (!book || isEbook(book)) { toast("Books do not need borrowing — just open and read.", "warn"); return; }
      const mine = activeLoans(bookId).find(function (l) { return l.student === studentNo; });
      if (mine) { toast("You already have this book until " + fmtDate(mine.dueAt) + ".", "warn"); return; }
      if (copiesAvailable(book) <= 0) { toast("All copies are out. Ask the teacher when one comes back.", "bad"); return; }
      const loan = {
        id: uid("loan"), bookId: bookId, student: studentNo,
        borrowedAt: isoToday(), dueAt: addDays(isoToday(), A.LOAN_DAYS), returnedAt: null,
        createdAt: new Date().toISOString()
      };
      await DB.put("loans", loan);
      await refresh();
      toast("Borrowed “" + book.title + "”. Due back " + fmtDate(loan.dueAt) + ".", "ok");
    });
  }

  async function addStudent(data) {
    const no = String(data.admission_no || "").trim();
    if (!no || !data.name) { toast("Admission number and name are required.", "bad"); return; }
    const existing = studentById(no);
    if (existing && !data.editing) { toast("Admission no " + no + " already exists.", "bad"); return; }
    const record = {
      admission_no: no,
      name: data.name,
      grade: data.grade || "",
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await DB.put("students", record);
    closeModal();
    await refresh();
    toast(existing ? "Student updated." : "Student added.", "ok");
  }

  async function deleteStudent(no) {
    const st = studentById(no);
    if (!st) return;
    const out = activeLoans().filter(function (l) { return l.student === no; });
    if (out.length) { toast(st.name + " still has " + out.length + " book(s) out. Return them first.", "bad"); return; }
    openModal({
      title: "Delete student?",
      sub: esc(st.name) + " · " + esc(no),
      body: '<p class="small">This removes the student and their reading logs, quiz scores, book reports and book progress from this device. Loan history for the library stays.</p>',
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="button" class="btn btn-danger" data-action="confirm-delete-student" data-student="' + esc(no) + '">Delete student</button>'
    });
  }

  async function confirmDeleteStudent(no) {
    await DB.del("students", no);
    const r1 = S.reading.filter(function (r) { return r.student === no; });
    const r2 = S.scores.filter(function (r) { return r.student === no; });
    const r3 = S.reports.filter(function (r) { return r.student === no; });
    const r4 = Object.keys(S.progress).map(function (k) { return S.progress[k]; }).filter(function (p) { return p.student === no; });
    for (const r of r1) await DB.del("reading", r.id);
    for (const r of r2) await DB.del("scores", r.id);
    for (const r of r3) await DB.del("reports", r.id);
    for (const r of r4) await DB.del("progress", r.id);
    if (S.student === no) { S.student = null; localStorage.removeItem("amen.student"); }
    closeModal();
    await refresh();
    toast("Student removed.", "ok");
  }

  async function deleteBook(id) {
    const b = bookById(id);
    if (!b) return;
    if (isEbook(b)) { toast("E-books are built into the app and cannot be deleted.", "warn"); return; }
    const out = activeLoans(id);
    if (out.length) { toast("“" + b.title + "” still has " + out.length + " copy out on loan.", "bad"); return; }
    openModal({
      title: "Delete book?",
      sub: esc(b.title) + " · " + esc(b.id),
      body: '<p class="small">This removes the title from the shelf and its quiz. Past loan records stay for reporting.</p>',
      footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="button" class="btn btn-danger" data-action="confirm-delete-book" data-book="' + esc(id) + '">Delete book</button>'
    });
  }

  async function confirmDeleteBook(id) {
    await DB.del("books", id);
    if (S.quizzes[id]) await DB.del("quizzes", id);
    closeModal();
    await refresh();
    toast("Book removed.", "ok");
  }

  async function eraseAll() {
    const input = $("#eraseConfirm");
    if (!input || input.value.trim().toUpperCase() !== "DELETE") {
      toast("Type DELETE to confirm.", "bad");
      return;
    }
    for (const store of Object.keys(STORE_KEYS)) {
      if (store === "meta") continue;
      await DB.clear(store);
    }
    await DB.put("meta", { key: "seeded", value: true, at: new Date().toISOString() });
    await ensureBuiltins(); // the built-in e-books and their quizzes are part of the app, not user data
    S.student = null;
    localStorage.removeItem("amen.student");
    closeModal();
    await refresh();
    toast("All data erased. The built-in books were kept.", "ok");
  }

  /* ------------------------------------------------------------
     Global events
     ------------------------------------------------------------ */
  async function handleClick(event) {
    const el = event.target.closest ? event.target.closest("[data-action]") : null;
    if (!el) {
      if (event.target.classList && event.target.classList.contains("modal-backdrop")) closeModal();
      else if (sceneClick(event.target)) event.stopPropagation();
      return;
    }
    const action = el.getAttribute("data-action");
    const ds = el.dataset;
    try {
      switch (action) {
        case "close-modal": closeModal(); break;
        case "toggle-mode": setMode(S.mode === "kids" ? "teacher" : "kids"); break;
        case "go": go(ds.tab); break;
        case "trend-prev":
        case "trend-next": {
          const row = document.getElementById("trendRow");
          if (row) row.scrollBy({ left: (action === "trend-next" ? 1 : -1) * 300, behavior: "smooth" });
          break;
        }
        case "next-prev":
        case "next-next": {
          if (!NEXT_PICK || !NEXT_PICK.list.length) break;
          const d = action === "next-next" ? 1 : -1;
          NEXT_PICK.i = (NEXT_PICK.i + d + NEXT_PICK.list.length) % NEXT_PICK.list.length;
          renderNextPick();
          break;
        }
        case "next-read": {
          const book = ds.book;
          closeModal();
          closeReader();
          openReader(book);
          break;
        }
        case "next-go-books":
          closeModal();
          closeReader();
          go("library");
          break;
        case "open-student-picker": openStudentPicker(); break;
        case "pick-student": await pickStudent(ds.student); break;
        case "lib-cat": S.filters.libcat = ds.cat; render(); break;
        case "lib-type": S.filters.libtype = ds.type || "all"; render(); break;
        case "lib-clear":
          S.filters.libcat = "All"; S.filters.libtype = "all"; S.filters.libavail = false; S.filters.libq = "";
          render();
          break;
        case "browse":
          closeModal();
          S.filters.libcat = ds.cat || "All"; S.filters.libtype = ds.type || "all"; S.filters.libavail = false; S.filters.libq = "";
          if (S.tab === "library") render({ resetScroll: true }); else go("library");
          break;
        case "open-book": openBookDetail(ds.book); break;
        case "detail-borrow": closeModal(); await borrowBook(ds.book); break;
        case "ask-helper":
          if (ebookById(ds.book)) { S.tutor.bookId = ds.book; S.tutor.chat = []; S.tutor.practice = null; }
          closeModal();
          go("tutor");
          break;
        case "shelf-scroll": {
          const row = document.getElementById(ds.row);
          if (row) row.scrollBy({ left: Number(ds.dir) * Math.max(240, row.clientWidth * 0.8), behavior: prefersStill() ? "auto" : "smooth" });
          break;
        }
        case "flow-step": flowMove((S.flow || 0) + Number(ds.dir)); break;
        case "flow-card": {
          const i = Number(ds.i);
          if (i === S.flow) openBookDetail(ds.book); else flowMove(i);
          break;
        }
        case "borrow": await borrowBook(ds.book); break;
        case "return-loan": await returnLoan(ds.loan); break;
        case "open-reader": closeModal(); openReader(ds.book); break;
        case "sr-level": srPick("level", ds.level, "level", ds.level); break;
        case "sr-quiz": srPick("quiz", ds.quiz, "quiz", ds.quiz === "1"); break;
        case "reader-close": closeReader(); render(); break;
        case "reader-focus": setReaderFocus(!isReaderFocus()); break;
        case "reader-prev": await readerTurn(-1); break;
        case "reader-next": await readerTurn(1); break;
        case "reader-page": {
          if (!S.reader) break;
          const target = Number(ds.page) || 1;
          const step = target - S.reader.page;
          S.reader.page = target;
          await saveProgress(S.reader.bookId, { lastPage: target });
          renderReader(step === 0 ? 0 : step > 0 ? 1 : -1);
          break;
        }
        case "reader-level": setReadLevel(ds.level); break;
        case "scene-replay": if (scenePlay) playFrom(scenePlay, 0); break;
        case "reader-size":
          S.size = ["s", "m", "l"].indexOf(ds.size) >= 0 ? ds.size : "m";
          localStorage.setItem("amen.fontsize", S.size);
          if (S.reader) S.reader.size = S.size;
          renderReader();
          break;
        case "reader-mark-read": {
          if (!S.reader) break;
          const readBook = S.reader.bookId, readPage = S.reader.page;
          // Progress is saved per student, so ask who is reading before claiming it was saved.
          await requireStudent(async function () {
            await saveProgress(readBook, { read: true, readAt: isoToday(), lastPage: readPage });
            renderReader();
            toast("Marked as read — it counts towards your challenge.", "ok");
            showNextStory(readBook);
          });
          break;
        }
        case "take-quiz": closeModal(); await takeQuiz(ds.book); break;
        case "quiz-answer": await quizAnswer(Number(ds.i)); break;
        case "quiz-next": await quizNext(); break;
        case "quiz-close": closeQuiz(); break;
        case "quiz-retry": {
          const book = ds.book;
          closeQuiz();
          setTimeout(function () { takeQuiz(book); }, 200);
          break;
        }
        case "tutor-tab": S.tutor.tab = ds.tab; render(); break;
        case "tutor-ask-suggestion": askTutor(ds.q); break;
        case "practice-start": startPractice(); break;
        case "practice-answer": practiceAnswer(Number(ds.i)); break;
        case "practice-next": practiceNext(); break;
        case "open-report": openReportModal(ds.book); break;
        case "add-book": openBookModal(null); break;
        case "edit-book": openBookModal(ds.book); break;
        case "delete-book": await deleteBook(ds.book); break;
        case "save-book-anyway": {
          const pending = S.pendingBookSave;
          S.pendingBookSave = null;
          if (pending) await saveBook(pending);
          break;
        }
        case "add-student": openStudentModal(null); break;
        case "edit-student": openStudentModal(ds.student); break;
        case "delete-student": await deleteStudent(ds.student); break;
        case "confirm-delete-student": await confirmDeleteStudent(ds.student); break;
        case "confirm-delete-book": await confirmDeleteBook(ds.book); break;
        case "open-import": openImportModal(); break;
        case "run-import": await runStudentImport(); break;
        case "loan-pick-student":
          S.loanStudent = ds.student;
          S.filters.loanq = "";
          render();
          break;
        case "clear-loan-student": S.loanStudent = null; render(); break;
        case "lend": await lendBook(); break;
        case "new-challenge": openChallengeModal(null); break;
        case "edit-challenge": openChallengeModal(ds.challenge); break;
        case "delete-challenge": {
          const c = S.challenges.find(function (x) { return x.id === ds.challenge; });
          if (!c) break;
          openModal({
            title: "Delete challenge?",
            sub: esc(c.title),
            body: '<p class="small">Student progress is kept as reading records; only the challenge disappears.</p>',
            footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
              '<button type="button" class="btn btn-danger" data-action="confirm-delete-challenge" data-challenge="' + esc(c.id) + '">Delete</button>'
          });
          break;
        }
        case "confirm-delete-challenge":
          await DB.del("challenges", ds.challenge);
          closeModal();
          await refresh();
          toast("Challenge deleted.", "ok");
          break;
        case "edit-quiz": openQuizEditor(ds.book); break;
        case "quiz-add-q":
          collectQuizDraft();
          quizDraft.questions.push(emptyQuestion());
          renderQuizEditor();
          break;
        case "quiz-del-q":
          collectQuizDraft();
          quizDraft.questions.splice(Number(ds.i), 1);
          if (!quizDraft.questions.length) quizDraft.questions.push(emptyQuestion());
          renderQuizEditor();
          break;
        case "save-quiz": await saveQuizDraft(); break;
        case "export": runExport(ds.kind); break;
        case "erase-data":
          openModal({
            title: "Erase all data?",
            sub: "This cannot be undone.",
            body: '<div class="notice bad">⚠️ <div>Every book, student, loan, reading log, challenge, quiz, score and report on this device will be deleted.</div></div>' +
              '<p class="small mt">Type <b>DELETE</b> below to confirm. Export a backup first if you might need the records.</p>' +
              '<input type="text" id="eraseConfirm" placeholder="DELETE" autocomplete="off">',
            footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
              '<button type="button" class="btn btn-danger" data-action="confirm-erase">Erase everything</button>'
          });
          break;
        case "confirm-erase": await eraseAll(); break;
        case "view-report": {
          const rep = reportFor(ds.student, ds.book);
          const b = bookById(ds.book);
          openModal({
            title: "Book report",
            sub: esc(studentName(ds.student)) + " · " + esc(b ? b.title : ds.book),
            wide: true,
            body: rep ? '<div class="quote" style="font-size:1rem">' + esc(rep.text) + '<span class="quote-src">' + fmtDate(rep.date) + "</span></div>"
              : '<p class="muted">No report yet.</p>',
            footer: '<button type="button" class="btn btn-ghost" data-action="close-modal">Close</button>'
          });
          break;
        }
        default: break;
      }
    } catch (err) {
      console.error("Action failed:", action, err);
      toast("Something went wrong. Please try again.", "bad");
    }
  }

  async function handleSubmit(event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    const kind = form.getAttribute("data-form");
    const fd = new FormData(form);
    try {
      if (kind === "search") {
        S.filters.libq = String(fd.get("q") || "").trim();
        S.filters.libcat = "All"; S.filters.libtype = "all"; S.filters.libavail = false;
        go("library");
        return;
      }
      if (kind === "reading-log") {
        await requireStudent(async function (studentNo) {
          const bookId = String(fd.get("bookId") || "");
          const book = bookById(bookId);
          if (!book) { toast("Choose a book.", "bad"); return; }
          const record = {
            id: uid("read"), student: studentNo, bookId: bookId,
            date: String(fd.get("date") || isoToday()),
            pages: Number(fd.get("pages")) || 0,
            minutes: Number(fd.get("minutes")) || 0,
            finished: fd.get("finished") === "on",
            createdAt: new Date().toISOString()
          };
          await DB.put("reading", record);
          S.reading.push(record);
          await refresh();
          toast("Reading saved" + (record.finished ? " — well done finishing the book!" : "."), "ok");
        });
      } else if (kind === "save-book") {
        const data = {
          originalId: String(fd.get("originalId") || ""),
          title: String(fd.get("title") || "").trim(),
          author: String(fd.get("author") || "").trim(),
          category: String(fd.get("category") || A.CATEGORIES[0]),
          copies: Number(fd.get("copies")) || 1,
          id: String(fd.get("id") || "").trim() || suggestBookId()
        };
        if (!data.title) { toast("A title is required.", "bad"); return; }
        const dup = findSimilarBook(data.title, data.originalId);
        if (dup && dup.sim > 0 && (dup.sim >= 0.84 || normalizeTitle(dup.book.title) === normalizeTitle(data.title))) {
          showDuplicateWarning(data, dup);
        } else {
          await saveBook(data);
        }
      } else if (kind === "save-student") {
        const editing = fd.get("editing") === "1";
        await addStudent({
          admission_no: String(fd.get("admission_no") || "").trim(),
          name: String(fd.get("name") || "").trim(),
          grade: String(fd.get("grade") || ""),
          editing: editing
        });
      } else if (kind === "save-challenge") {
        await saveChallenge({
          id: String(fd.get("id") || ""),
          title: String(fd.get("title") || "").trim(),
          goal: Number(fd.get("goal")) || 1,
          start: String(fd.get("start") || ""),
          end: String(fd.get("end") || ""),
          grade: String(fd.get("grade") || "All"),
          badge: String(fd.get("badge") || ""),
          note: String(fd.get("note") || "")
        });
      } else if (kind === "tutor-ask") {
        askTutor(fd.get("q"));
      } else if (kind === "save-report") {
        const bookId = String(fd.get("bookId") || "");
        const text = String(fd.get("text") || "").trim();
        const words = text.split(/\s+/).filter(Boolean).length;
        if (words < 5) { toast("Write a little more — at least 5 words.", "bad"); return; }
        await requireStudent(async function (studentNo) {
          const existing = reportFor(studentNo, bookId);
          if (existing) {
            existing.text = text;
            existing.date = isoToday();
            existing.updatedAt = new Date().toISOString();
            await DB.put("reports", existing);
          } else {
            const record = {
              id: uid("report"), student: studentNo, bookId: bookId, text: text,
              date: isoToday(), createdAt: new Date().toISOString()
            };
            await DB.put("reports", record);
            S.reports.push(record);
          }
          closeModal();
          await refresh();
          toast("Book report saved.", "ok");
        });
      }
    } catch (err) {
      console.error("Form failed:", kind, err);
      toast("Something went wrong. Please try again.", "bad");
    }
  }

  function studentRelative(no) {
    return !!studentById(String(no || ""));
  }

  function handleInput(event) {
    const id = event.target.id;
    if (id === "libq") { S.filters.libq = event.target.value; render(); }
    else if (id === "bookq") { S.filters.bookq = event.target.value; render(); }
    else if (id === "sq") { S.filters.sq = event.target.value; render(); }
    else if (id === "quizq") { S.filters.quizq = event.target.value; render(); }
    else if (id === "loanStudentSearch") { S.filters.loanq = event.target.value; S.loanStudent = null; render(); }
  }

  function handleChange(event) {
    const el = event.target;
    if (el.getAttribute("data-change") === "tutor-book") {
      const id = el.value;
      if (ebookById(id)) {
        S.tutor.bookId = id;
        S.tutor.chat = [];
        S.tutor.practice = null;
        render();
      }
    } else if (el.getAttribute("data-change") === "tracker-book") {
      S.filters.trackerBook = el.value;
      render();
    } else if (el.getAttribute("data-change") === "lib-sort") {
      S.filters.libsort = el.value === "az" ? "az" : "popular";
      render();
    } else if (el.getAttribute("data-change") === "lib-avail") {
      S.filters.libavail = !!el.checked;
      render();
    } else if (el.getAttribute("data-change") === "trend-level") {
      S.filters.trendLevel = el.value;
      render();
    }
  }

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol !== "http:" && location.protocol !== "https:") return;
    const hadWorker = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (hadWorker && !reloaded) { reloaded = true; location.reload(); }  // a new version took over: show it now
    });
    const start = function () {
      navigator.serviceWorker.register("./sw.js").then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function (err) { console.warn("Service worker not registered:", err); });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
  }

  async function init() {
    adoptStorybooks();
    try {
      await DB.init();
      await ensureSeed();
      await ensureBuiltins();
      await loadAll();
    } catch (err) {
      console.error("Could not open the library:", err);
      $("#main").innerHTML = '<div class="notice bad">The library could not open its local database. Try reloading, or use a browser that allows IndexedDB.</div>';
      return;
    }
    const savedStudent = localStorage.getItem("amen.student");
    if (savedStudent && studentById(savedStudent)) S.student = savedStudent;
    const savedMode = localStorage.getItem("amen.mode");
    S.mode = savedMode === "teacher" ? "teacher" : "kids";
    S.tab = S.mode === "teacher" ? "dashboard" : "home";
    S.size = localStorage.getItem("amen.fontsize") || "m";
    if (S.size !== "s" && S.size !== "m" && S.size !== "l") S.size = "m";
    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit);
    document.addEventListener("input", handleInput);
    document.addEventListener("change", handleChange);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if ($("#modalRoot") && $("#modalRoot").innerHTML) { closeModal(); return; }
        if (QZ) { closeQuiz(); return; }
        if (S.reader) {
          if (isReaderFocus()) { setReaderFocus(false); return; }        // the first Esc leaves full screen, the next closes the book
          if (Date.now() - lastFocusExit < 500) return;                  // the browser already used this Esc to leave full screen
          closeReader(); render(); return;
        }
      }
      // Arrow keys turn the reader's pages while it is open.
      if (!S.reader || e.altKey || e.ctrlKey || e.metaKey) return;
      if (QZ || ($("#modalRoot") && $("#modalRoot").innerHTML)) return; // a dialog above the reader keeps the keys
      const tag = (e.target && e.target.tagName) || "";
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); readerTurn(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); readerTurn(-1); }
      else if (e.key === "f" || e.key === "F") { e.preventDefault(); setReaderFocus(!isReaderFocus()); }
    });
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);
    if (navigator.storage && navigator.storage.persist) {
      try { navigator.storage.persist(); } catch (e) { /* optional */ }
    }
    render();
    registerServiceWorker();
    if (memMode) {
      toast("Preview mode: this browser blocked storage, so data will not be kept after reload.", "warn");
    }
  }

  /* Debug/testing handle (read-only helpers) */
  window.AmenLibrary = {
    get state() { return S; },
    get storeNames() { return Object.keys(STORE_KEYS); },
    version: A.APP_VERSION,
    exportData: buildExport,
    askBook: askBook
  };

  init();
})();
