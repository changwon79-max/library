# Amen Christian School Library

An offline-first library web app for Amen Christian School (KG–P7 learners), built as plain static files, written in British English to match the school’s curriculum. No server, no account, no external AI service — the whole library lives on the device.

**Version 1.5.5** · 6 original books and quizzes built in · App version, book count and student count are always visible in the header.

**Live site:** https://changwon79-max.github.io/library/

## What is inside

| File | Purpose |
|---|---|
| `index.html` | App shell and page structure |
| `styles.css` | All styling (responsive, large touch targets for young readers) |
| `data.js` | Built-in e-books, starter books/students and the app version |
| `app.js` | All application logic (offline reading helper included) |
| `sw.js` | Service worker: caches the app shell only, **never touches IndexedDB** |
| `manifest.json`, `icon.svg` | Installable PWA metadata and icon |

Data is stored in IndexedDB under the database name `amen-library-db` (stores: books, students, loans, reading, challenges, quizzes, scores, reports, progress, meta). The app works after the first load with no internet. Saved data is not cleared by a service-worker update.

## Look and feel (v1.1)

The reader-facing side was redesigned in the style of online children's story libraries: a warm paper background, a clean white header with underline tabs, painted book covers with a coloured **reading-level band** (Level 1 KG–P2 sunflower, Level 2 P3–P5 mango, Level 3 P6–P7 grape, Reference pink), and four tabs for children: **Discover**, **Browse**, **My Shelf**, **Challenges** (plus the Reading Helper).

- **Discover** — hero with a search box, continue-reading and challenge cards, a *Pick your next story!* cover-flow carousel, shelves for the child's own level, e-books and paper books, and level tiles.
- **Browse** — all books with a filter sidebar (level, e-book or paper, only books available now), sort and search.
- **Book page** — tapping any book opens its page: cover, level, copies left on the shelf, due date if the child has it, and the Read / Borrow / Quiz / Ask the Reading Helper buttons.
- **My Shelf** — borrowed books as cards with a friendly "back by" label that turns amber and red as the date nears.

Teacher Desk keeps its quiet, flat look and every feature below is unchanged.

## Illustrated story books (v1.4: story reader)

Since v1.4.0 the app's Aesop shelf opens the **story reader** in `stories/reader/` (four reading levels, guide cues and camera, the guide's interactions, moral at the end, offline). The earlier in-app picture-book reader (v1.2–v1.3) is no longer used for these books.

- A story is on the shelf once the story reader can play it, i.e. `stories/<story>/code/data.json` exists (made by `stories/reader/tools/convert.py`, see `stories/reader/README.md`). Then run `python3 tools/build_storybooks.py` (shelf entry + cover) and `python3 stories/reader/tools/build.py` (reader bundle).
- Tapping *Read* on a story book opens `stories/reader/index.html#story=<story>&from=app` **full screen** in a full-page frame over the app (v1.4.2). The reader's top bar has a full-screen button that switches between full screen and normal screen; its back button closes the reader and returns to the app. Where a browser has no full-screen support (e.g. iPhone Safari) the frame still fills the whole window.
- v1.5.0: the story book page lets the child choose the **reading level** (Starter, Easy, Intermediate 1, Intermediate 2) and **Just read / Read and do the quiz** before tapping *Read now*; the choice is passed to the reader. In the reader the picture is bigger, the top menu stays hidden until the pointer goes to the top of the screen (or the ☰ tab is tapped), quiz questions appear as pop-ups and move on by themselves once answered.
- v1.5.1: tidier story book page — short blurb, one line of facts, and the level / reading-mode choice in one compact panel; the "no need to borrow it" e-book note is removed.
- v1.5.3: the story book page shows the usual book facts again (collection, kind, reads, quiz, book ID) in one compact row; the level / reading-mode buttons are smaller.
- v1.5.4: all 50 Aesop (A01–A50) and 50 Talmud (B01–B50) story books are in the reader; the app cache name changes so devices that already had the app pick up the new book list.
- v1.5.5: new "Everyday Stories" shelf (D01–D50, Akello's life in Soroti, green) — and an "African Folk Tales" shelf ready for the C stories (red earth); each shelf appears once its books are built.
- v1.5.2: new **Talmud Stories** shelf (amber) under Aesop's Fables. `tools/build_storybooks.py` now takes `stories/aNN-…` (Aesop) and `stories/bNN-…` (Talmud) folders; B01 *The Ugly Bowl* is the first Talmud book.
- Story books not yet connected are hidden from the shelves (their records stay on the device and come back when the story is connected).

## Features

1. **Books** — register title, author, category (KG–P2 / P3–P5 / P6–P7 / Reference), copies and book ID. Search the shelf. When a new title is ≥84% similar to an existing one (lower-case, punctuation-stripped, Levenshtein comparison), the teacher gets a duplicate warning before saving.
2. **Borrow / Return** — find a student by name or admission number, lend a book with a 14-day due date, return it, see on-loan and overdue lists. The same student cannot borrow the same title twice, and no copy can be lent when all copies are out.
3. **Reading Log** — record book, date, pages, minutes and “finished”. Students see their own history and finished books.
4. **Reading Challenges** — the teacher sets a goal (for example 5 books this month), a date window, an audience and a badge. Students get a progress bar and the badge when they reach it. Only *different finished books* count.
5. **Book Quizzes** — 3–5 multiple-choice questions per book, instantly marked with an explanation, score saved per student. E-book quizzes are built in and grounded in the story text; teachers can write quizzes for paper books.
6. **E-Book Reader** — six original English stories (2 × KG–P2, 2 × P3–P5, 2 × P6–P7), 4–6 pages each, with page turning by button, keyboard arrow keys or a left/right touch swipe (a mostly-vertical drag still scrolls the page), S/M/L text size, saved page and a “Read” mark. Turning a page is a real paper turn in 3D: the page underneath is painted and fully opaque before the turn starts, and only a clone of the page being turned swings on the spine (`rotateY`, `transform-origin: left center`) with a fold shadow and a cast shadow that follow it, then is removed — so nothing flickers, nothing fades and the dark backdrop never shows through. During a swipe the sheet follows the finger and either completes the turn or settles back. With *reduce motion* on, pages change without the 3D turn. **Full screen:** the corner button (or the F key) hides every button so only the book page is on screen, and also asks the browser to go full screen where it allows it (an iPhone in Safari cannot; installing the app to the Home Screen gives the same effect). In full screen, tap the left or right edge to turn the page, tap the middle to show or hide the buttons, and press Esc or the corner button to leave. No library and no network: pure CSS 3D and vanilla JavaScript.
7. **Offline Reading Helper** — no network calls:
   - *Reading Guide*: easy summary, words to know and which page to read next.
   - *Ask about this book*: retrieval over the book’s sentences (TF-IDF style scoring). It answers in one short sentence and shows the original quote with its page. If the answer is not in the book it replies exactly: `I don't know that yet — ask your teacher.`
   - *Quiz Practice*: adaptive — correct answers move the learner 1 → 2 → 3; a wrong answer gives a hint and a similar question on the same concept.
   - *My work*: per-student quiz scores, book reports and completion.
8. **Student Sync** — import students from CSV/JSON keyed by `admission_no`; export loans, reading logs, challenge progress, quiz scores and book reports as CSV or a full JSON backup. Students can also be registered directly in the app.

## Run it locally

```bash
cd library
python3 -m http.server 8080
# open http://localhost:8080
```

A local server is needed for the service worker (opening `index.html` as a `file://` URL still runs the app, but without offline caching).

## Put it on GitHub Pages

1. Create a repository and upload the contents of this folder to the root of the `main` branch.
2. In **Settings → Pages**, choose **Deploy from a branch → main → / (root)**.
3. Open `https://<account>.github.io/<repository>/`.

All paths are relative, so the same folder also works in a subdirectory of a school server (Apache, IIS, nginx) with no build step.

## First use (teacher)

1. Switch to **Teacher Desk** (button in the header).
2. **Students** → add children one by one, or **Import CSV/JSON**. Example CSV:

   ```csv
   admission_no,name,grade
   ACS-2026-001,Aisha Nakato,P3
   ACS-2026-002,Daniel Okello,P6
   ```

3. **Books** → adjust the starter shelf (ten sample titles are pre-loaded on first install) or add your own.
4. **Challenges** → create a challenge such as “Read 5 books this month”, with a badge.
5. On a child’s device (or the same tablet), tap the student chip in the header and choose the child’s name.

To start with an empty library, use **Teacher Desk → Settings → Erase all data** (type `DELETE`). Export a backup first.

## Notes and limits

- Data is per browser and per device. Use **Settings → Download full backup** before changing devices or clearing browser data.
- The reading helper is rule-based and retrieves from the selected e-book only; it is deliberately allowed to say it does not know rather than invent an answer.
- E-books are original stories written for this pilot, so there are no licence restrictions on them.
- Paper-book quizzes have to be written by the teacher (the app has no copy of those books’ text).
- The service worker caches the app shell; changing `app.js` requires bumping `CACHE` in `sw.js` (and `APP_VERSION` in `data.js`) to publish an update.
- All user-facing text is British English, matching the KG–P7 British curriculum: British spellings (`grey`, `harbour`, `kilometre`, `practise` as a verb), `class` rather than `grade`, `Mr Opio` without a full stop, and dates such as `3 Dec 2026`. Code identifiers and data keys (`color`, `grade`, `center`) are deliberately unchanged, so saved data and imports still work.

### v1.3 Story motion
*(Replaced in v1.4.0: story books now open in the story reader, `stories/reader/`.)*
Illustrated story books now play the guide's cues (actors walk in/out, move, change pose, camera pan/zoom, sound-effect chips) sentence by sentence. Tap a sentence to replay from it, tap a character to make it react, or press Replay. With reduced motion the final picture is shown still.
