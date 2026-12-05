# library-book — The Library Book — 연출 가이드

*교훈: Look after what you borrow. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, walk, read, search, worried, happy, hold-book
- Madam Rose — 외형: 친절한 교사 · 포즈: idle, smile, lend
- Etop — 외형: 어린 소년 · 포즈: idle, shrug
- Simba — 외형: 개 · 포즈: sleep, wag-tail

## 사물 시트
- library-book — 상태: in-bag → lost → found → returned
- cloth-bag — 상태: with-book → empty

## s1 — Friday at school
- 배경: bg-01
- 등장: Madam Rose idle [0.3, 0.6]; Akello idle [0.7, 0.6]
- 카메라: k1 zoom-in library-book 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: pose Madam Rose lend
  - c4: pose Akello hold-book
  - c5: pose Madam Rose smile
  - c6: pose cloth-bag with-book
- 문장 (Int1):
  1. "One Friday, Madam Rose gave Akello a library book to take home." — c1, c2, c3
  2. "'Please look after it,' said Madam Rose with a smile." — c5
  3. "Akello put the book in her small cloth bag." — c4, c6
- Starter 연결: 1→c1, c2, c3 · 2→c5
- Easy 연결: 1→c1, c2, c3 · 2→c5
- Int2 연결: 1→c1, c2, c3 · 2→c5 · 3→c4, c6

## s2 — Reading under the mango tree
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Simba sleep [0.6, 0.75]; Etop idle [0.4, 0.65]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: move Akello to [0.5, 0.7], pose idle
  - c3: pose Akello read
  - c4: enter Simba from right, pose sleep
  - c5: pose Etop idle
- 문장 (Int1):
  1. "Akello walked home along the dusty red path." — c1, k1
  2. "She sat under the big mango tree and read her new book." — c2, c3
  3. "Her dog Simba slept at her feet." — c4
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5

## s3 — The book is gone
- 배경: bg-03
- 등장: Akello worried [0.5, 0.6]
- 카메라: k1 zoom-in cloth-bag 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello worried
  - c2: pose cloth-bag empty
  - c3: pose Akello search
  - c4: pose library-book lost
  - c5: pose Akello worried
- 문장 (Int1):
  1. "On Monday morning, the book was gone." — c1, c2, k1
  2. "Akello looked in her bag, on the table and under the mat." — c3, c4
  3. "'Where is my book?' she cried." — c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5

## s4 — Searching the house
- 배경: bg-03
- 등장: Akello search [0.3, 0.6]; Etop idle [0.7, 0.6]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose Akello search
  - c2: enter Etop from left, pose idle
  - c3: pose Etop shrug
  - c4: pose Akello worried
- 문장 (Int1):
  1. "Akello searched the kitchen and the garden." — c1, k1
  2. "She asked her little brother Etop, but he had not seen it." — c2, c3
  3. "Her heart felt heavy with worry." — c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s5 — Found under the bed
- 배경: bg-04
- 등장: Akello search [0.5, 0.6]
- 카메라: k1 zoom-in library-book 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter Akello from left, pose search
  - c2: pose Akello search
  - c3: pose library-book found
  - c4: pose Akello happy
  - c5: pose Akello hold-book
- 문장 (Int1):
  1. "That evening, Akello looked under her bed for her other sandal." — c1, c2
  2. "Her fingers touched something hard and smooth." — c3
  3. "'The library book!' she shouted with joy." — c4, c5, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5, k1

## s6 — Returning the book
- 배경: bg-01
- 등장: Akello hold-book [0.3, 0.6]; Madam Rose idle [0.7, 0.6]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose hold-book
  - c2: enter Madam Rose from right, pose idle
  - c3: pose Akello idle
  - c4: pose Madam Rose smile
  - c5: pose library-book returned
  - c6: pose cloth-bag empty
- 문장 (Int1):
  1. "The next day, Akello gave the book back to Madam Rose." — c1, c2, c3
  2. "'Thank you for keeping it safe,' said Madam Rose." — c4, k1
  3. "Akello promised to look after everything she borrowed." — c5, c6
- Starter 연결: 1→c1, c2, c3 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, k1
- Int2 연결: 1→c1, c2, c3 · 2→c4, k1 · 3→c4 · 4→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Where will Akello find the library book?' · 선택지: In her bag, Under her bed, In the garden · 정답: Under her bed · 힌트: She looks for her sandal there.
- i2: tap, after s2 — 'Tap Simba to see him wag his tail.' · 대상: Simba · 반응: wag-tail react
- i3: tap, after s5 — 'Tap Akello to see her cheer.' · 대상: Akello · 반응: happy react
- i4: quiz, after s6 — 'What did Madam Rose say to Akello on Friday?' · 선택지: 'Read it quickly', 'Please look after it', 'Bring it back tomorrow' · 정답: 'Please look after it' · 힌트: She said it with a smile.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 책 넘기는 소리, s3 안타까운 한숨, s5 기쁜 차임, s6 밝은 음표

## 일러스트 명세
- 배경 (4장): bg-01 school classroom; bg-02 dusty path with mango tree; bg-03 home kitchen; bg-04 bedroom
- 인물 포즈: Akello idle, walk, read, search, worried, happy, hold-book; Madam Rose idle, smile, lend; Etop idle, shrug; Simba sleep, wag-tail
- 핵심 사물: library-book in-bag; library-book lost; library-book found; library-book returned; cloth-bag with-book; cloth-bag empty
- 총 파일 수: 24개 (상한 24개)
