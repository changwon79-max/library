# promise — The Promise — 연출 가이드

*교훈: A promise is a promise. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, promise, run, sad, pack, give
- Auma — 외형: 어린 소녀 · 포즈: idle, ask, sad, happy, read
- Madam Rose — 외형: 교사 · 포즈: smile
- Opolot — 외형: 소년, 아켈로의 친구 · 포즈: smile
- Nono — 외형: 염소 · 포즈: idle
- Simba — 외형: 개 · 포즈: idle

## 사물 시트
- book — 상태: at-home → packed → given
- cloth-bag — 상태: empty → with-book

## s1 — The promise at school
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Auma idle [0.7, 0.7]; Madam Rose smile [0.5, 0.5]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Auma from right, pose idle
  - c3: enter Madam Rose from top, pose smile
  - c4: pose Akello promise
  - c5: pose Auma ask
- 문장 (Int1):
  1. "'Akello, may I read your new book?' asked Auma." — c2, c5
  2. "'Yes, I will bring it tomorrow,' promised Akello." — c1, c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c2, c5 · 2→c1, c4
- Int2 연결: 1→c1, c2 · 2→c2, c5 · 3→c1, c4 · 4→c3

## s2 — Playing and forgetting
- 배경: bg-02
- 등장: Akello idle [0.5, 0.7]; Nono idle [0.3, 0.75]; Simba idle [0.7, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Nono from bottom, pose idle
  - c3: enter Simba from right, pose idle
  - c4: pose Akello run
  - c5: fx laughter sound
  - c6: emphasise Akello idle
- 문장 (Int1):
  1. "At home, Akello played with Nono the goat and Simba the dog." — c1, c2, c3
  2. "She laughed all afternoon and forgot her promise." — c5, c6
- Starter 연결: 1→c1 · 2→c6
- Easy 연결: 1→c1, c2, c3 · 2→c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c6

## s3 — Empty bag at the gate
- 배경: bg-03
- 등장: Akello run [0.3, 0.7]; Auma idle [0.7, 0.7]
- 카메라: k1 zoom-in cloth-bag 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose run
  - c2: enter Auma from right, pose idle
  - c3: pose Akello sad
  - c4: emphasise cloth-bag empty
- 문장 (Int1):
  1. "The next morning, Akello hurried to school." — c1, k1
  2. "Her small cloth bag was empty." — c3, c4
  3. "Oh no, she had forgotten the book!" — c3
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c3

## s4 — Sorry under the tree
- 배경: bg-01
- 등장: Auma sad [0.5, 0.7]; Akello sad [0.3, 0.7]
- 카메라: k1 focus Auma 1.2x 1200ms
- 연출:
  - c1: enter Auma from left, pose sad
  - c2: enter Akello from right, pose sad
  - c3: pose Akello idle
  - c4: pose Auma idle
- 문장 (Int1):
  1. "Auma waited near the classroom. Her face was sad." — c1, k1
  2. "'I am sorry, Auma,' said Akello. 'I forgot the book.'" — c2, c3
  3. "'A promise is a promise,' Auma said quietly." — c1, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3 · 3→c1, c4
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c1, c4

## s5 — Finding and packing the book
- 배경: bg-04
- 등장: Akello run [0.3, 0.7]
- 카메라: k1 zoom-in book 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose run
  - c2: pose Akello sad
  - c3: emphasise book at-home
  - c4: pose Akello pack
  - c5: emphasise cloth-bag with-book
- 문장 (Int1):
  1. "After school, Akello ran home." — c1
  2. "She found her book under her bed." — c2, c3, k1
  3. "She packed it in her cloth bag carefully." — c4, c5
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c2, c3 · 2→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5

## s6 — The promise kept
- 배경: bg-01
- 등장: Akello give [0.3, 0.7]; Auma happy [0.7, 0.7]; Opolot smile [0.5, 0.5]
- 카메라: k1 zoom-out Auma 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Akello from left, pose give
  - c2: enter Auma from right, pose happy
  - c3: enter Opolot from top, pose smile
  - c4: pose Auma read
  - c5: pose Akello idle
  - c6: emphasise book given
  - c7: fx cheering sound
- 문장 (Int1):
  1. "The next day, Akello gave the book to Auma." — c1, c2, c6
  2. "'Thank you, Akello!' smiled Auma. 'You kept your promise.'" — c2, c4
  3. "The two friends read the book together happily." — c4, c5, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2, c4
- Int2 연결: 1→c1, c2, c6 · 2→c2, c4 · 3→c4, c5 · 4→c3, c7

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello remember to bring the book tomorrow?' · 선택지: Yes, No · 정답: No · 힌트: Her bag is empty and she looks worried.
- i2: quiz, after s4 — 'What does Auma say about promises?' · 선택지: 'A promise is a promise', 'Promises can be broken', 'Forgetting is okay' · 정답: 'A promise is a promise' · 힌트: She says it quietly in scene four.
- i3: tap, after s1 — 'Tap Akello to hear her promise.' · 대상: Akello · 반응: promise react
- i4: tap, after s6 — 'Tap Auma to share the joy.' · 대상: Auma · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s2 laughter sound, s3 gasp sound, s6 cheering sound

## 일러스트 명세
- 배경 (4장): bg-01 school classroom; bg-02 home yard with mango tree; bg-03 school gate; bg-04 home bedroom
- 인물 포즈: Akello idle, promise, run, sad, pack, give; Auma idle, ask, sad, happy, read; Madam Rose smile; Opolot smile; Nono idle; Simba idle
- 핵심 사물: book at-home; book packed; book given; cloth-bag empty; cloth-bag with-book
- 총 파일 수: 24개 (상한 24개)
