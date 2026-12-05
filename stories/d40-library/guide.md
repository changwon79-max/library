# library — The Library — 연출 가이드

*교훈: Books open new worlds. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, walk, happy, amazed, read, write
- Opolot — 외형: 소년 · 포즈: idle, walk
- Auma — 외형: 소녀 · 포즈: idle, walk
- Simba — 외형: 개 · 포즈: idle, trot
- Madam Rose — 외형: 교사 · 포즈: idle, explain, greet

## 사물 시트
- book — 상태: on-shelf → chosen → borrowed → opened
- borrowing-book — 상태: blank → name-written

## s1 — The library news
- 배경: bg-01
- 등장: Madam Rose idle [0.3, 0.6]; Akello idle [0.7, 0.6]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: pose Madam Rose explain
  - c5: pose Akello amazed
- 문장 (Int1):
  1. "One morning Madam Rose told Akello about a library in Soroti town." — c1, c2, c3
  2. "'You can borrow books there,' Madam Rose said with a smile." — k1
  3. "'Meet me there on market day,' said Madam Rose." — c3
- Starter 연결: 1→c1, c2, c3 · 2→c3
- Easy 연결: 1→c1, c2, c3 · 2→c5 · 3→c3
- Int2 연결: 1→c1, c2, c3 · 2→c3 · 3→c5 · 4→c3

## s2 — Walk to town
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.25, 0.7]; Auma walk [0.3, 0.7]; Simba trot [0.35, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from left, pose walk
  - c3: enter Auma from left, pose walk
  - c4: enter Simba from left, pose trot
  - c5: move Akello to [0.7, 0.7], pose walk
  - c6: move Opolot to [0.65, 0.7], pose walk
  - c7: move Auma to [0.6, 0.7], pose walk
  - c8: move Simba to [0.75, 0.75], pose trot
- 문장 (Int1):
  1. "Akello walked to town with Opolot and Auma." — c1, c2, k1
  2. "They passed the borehole and the big mango tree." — c5, c6, c7
  3. "Simba the dog trotted happily beside them." — c8
- Starter 연결: 1→c1, c2, c3 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c5, c6, c7 · 3→c8
- Int2 연결: 1→c1, c2, k1 · 2→c5, c6, c7 · 3→c8

## s3 — Arrive at library
- 배경: bg-03
- 등장: Akello idle [0.2, 0.6]; Opolot idle [0.3, 0.6]; Auma idle [0.4, 0.6]; Simba idle [0.5, 0.65]; Madam Rose greet [0.8, 0.6]
- 카메라: k1 focus Akello 1.2x 1200ms; k2 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Opolot from left, pose idle
  - c3: enter Auma from left, pose idle
  - c4: enter Simba from left, pose idle
  - c5: pose Akello amazed
  - c6: enter Madam Rose from right, pose greet
- 문장 (Int1):
  1. "They arrived at the library building." — c1, c2, c3
  2. "The shelves were full of books from the floor to the roof." — c5, k1
  3. "Madam Rose greeted them with a smile." — c6, k2
- Starter 연결: 1→c1, c2, c3 · 2→c5
- Easy 연결: 1→c1, c2, c3 · 2→c5, k1
- Int2 연결: 1→c1, c2, c3 · 2→c5, k1 · 3→c6, k2

## s4 — Choosing a book
- 배경: bg-04
- 등장: Madam Rose explain [0.3, 0.6]; Akello amazed [0.7, 0.6]
- 카메라: k1 zoom-in book 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose explain
  - c2: enter Akello from right, pose amazed
  - c3: pose Madam Rose explain
  - c4: pose Akello happy
  - c5: pose book chosen
- 문장 (Int1):
  1. "Madam Rose helped Akello pick a thick book about animals." — c1, c2, c3
  2. "It had pictures of lions, elephants and birds." — c5, k1
  3. "'This one is my favourite,' Akello said." — c4
- Starter 연결: 1→c1, c2, c3 · 2→c5
- Easy 연결: 1→c1, c2, c3 · 2→c5, k1
- Int2 연결: 1→c1, c2, c3 · 2→c5, k1 · 3→c4

## s5 — Borrowing the book
- 배경: bg-05
- 등장: Akello write [0.4, 0.6]; Madam Rose idle [0.6, 0.6]
- 카메라: k1 zoom-in borrowing-book 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello happy
  - c2: pose book borrowed
  - c3: pose Akello write
  - c4: pose borrowing-book name-written
  - c6: react Akello happy
- 문장 (Int1):
  1. "Akello borrowed the thick book for the first time." — c1, c2
  2. "She wrote her name in the big borrowing book." — c3, c4
  3. "'Now the book is yours for one week,' Madam Rose said." — c6
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c6
- Int2 연결: 1→c2, c4 · 2→c3 · 3→c6

## s6 — Reading at home
- 배경: bg-05
- 등장: Akello read [0.4, 0.6]; Simba idle [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Akello from left, pose read
  - c3: pose Akello read
  - c6: pose book opened
  - c7: pose Akello happy
- 문장 (Int1):
  1. "At home, Akello sat under the mango tree with her book." — c1, c6
  2. "She read about animals until the sun went down." — c3
  3. "'Books open new worlds,' Akello said with a happy smile." — c7
- Starter 연결: 1→c1, c3 · 2→c7
- Easy 연결: 1→c1, c6 · 2→c3 · 3→c7
- Int2 연결: 1→c1, c6 · 2→c3 · 3→c7
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What kind of book will Akello choose?' · 선택지: Animals, Plants, Vehicles · 정답: Animals · 힌트: Madam Rose helps her pick a book about animals.
- i2: tap, after s4 — 'Tap the book to see it open.' · 대상: book · 반응: opened react
- i3: tap, after s6 — 'Tap Simba to see him trot.' · 대상: Simba · 반응: trot react
- i4: quiz, after s5 — 'What did Akello write in the borrowing book?' · 선택지: Her name, The date, The book title · 정답: Her name · 힌트: She wrote her name for the first time.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 책장 넘기는 소리, s5 연필 쓰는 소리, s6 개 짖는 소리

## 일러스트 명세
- 배경 (5장): bg-01 school classroom; bg-02 dusty road to town; bg-03 library entrance; bg-04 library shelves interior; bg-05 home mango tree
- 인물 포즈: Akello idle, walk, happy, amazed, read, write; Opolot idle, walk; Auma idle, walk; Simba idle, trot; Madam Rose idle, explain, greet
- 핵심 사물: book chosen; book borrowed; borrowing-book name-written; book opened
- 총 파일 수: 24개 (상한 24개)