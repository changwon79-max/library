# clean-classroom — The Clean Classroom — 연출 가이드

*교훈: A clean room helps a clear mind. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: young girl in school uniform · 포즈: idle, carry-broom, wash, speak, proud
- Opolot — 외형: young boy in school uniform · 포즈: idle, carry-water, sweep, proud
- Auma — 외형: young girl in school uniform · 포즈: idle, carry-soap, tidy-books, proud
- Madam Rose — 외형: teacher in smart dress · 포즈: idle, speak, praise
- class — 외형: group of children in uniform · 포즈: idle, cheer

## 사물 시트
- broom — 상태: unused → used
- floor — 상태: dusty → clean
- books — 상태: messy → tidy

## s1 — Madam Rose finds mess
- 배경: bg-01
- 등장: Madam Rose idle [0.5, 0.5]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose idle
  - c2: pose Madam Rose idle
  - c3: pose Madam Rose speak
- 문장 (Int1):
  1. "One morning Madam Rose walked into the classroom and stopped." — c1
  2. "Paper lay on the floor and dust covered the desks." — c2
  3. "'This room is not clean,' she said. 'We need a cleaning day!'" — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — Class chooses Saturday
- 배경: bg-01
- 등장: class idle [0.5, 0.5]; Akello idle [0.3, 0.6]; Opolot idle [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: react class cheer
  - c2: pose Akello speak
  - c3: react class cheer
- 문장 (Int1):
  1. "The children talked quickly and then raised their hands." — c1
  2. "'Saturday!' said Akello, and the whole class agreed happily." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Friends bring supplies
- 배경: bg-01
- 등장: Akello carry-broom [0.2, 0.7]; Opolot carry-water [0.5, 0.7]; Auma carry-soap [0.8, 0.7]
- 연출:
  - c1: enter Akello from left, pose carry-broom
  - c2: enter Opolot from right, pose carry-water
  - c3: enter Auma from right, pose carry-soap
  - c4: pose Akello proud
  - c5: enter broom from left, pose used
- 문장 (Int1):
  1. "On Saturday morning Akello, Opolot and Auma came to school early." — c1, c2, c3
  2. "Akello carried a broom, Opolot carried water and Auma carried soap." — c1, c2, c3
- Starter 연결: 1→c1, c2, c3 · 2→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c1, c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c4, c5

## s4 — Cleaning the classroom
- 배경: bg-01
- 등장: Opolot sweep [0.3, 0.7]; Akello wash [0.7, 0.7]; class cheer [0.5, 0.4]
- 연출:
  - c1: pose Opolot sweep
  - c2: pose Akello wash
  - c3: react class cheer
  - c4: pose floor clean
- 문장 (Int1):
  1. "The three friends worked together in the morning sun." — c1, c2
  2. "Opolot swept the floor with long, careful strokes." — c1, c4
  3. "Akello washed the desks and the windows with warm soapy water." — c2, c3
- Starter 연결: 1→c1, c2 · 2→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c4
- Int2 연결: 1→c1, c2 · 2→c1, c4 · 3→c2, c3

## s5 — Auma tidies books
- 배경: bg-01
- 등장: Auma tidy-books [0.5, 0.6]; class cheer [0.5, 0.4]
- 연출:
  - c1: pose Auma tidy-books
  - c2: pose Auma proud
  - c3: react class cheer
  - c4: pose books tidy
- 문장 (Int1):
  1. "Inside, Auma tidied all the books on the shelf." — c1, c4
  2. "Soon the classroom looked clean and tidy." — c2, c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, c4 · 2→c2, c3

## s6 — Praise and moral
- 배경: bg-01
- 등장: Madam Rose idle [0.5, 0.5]; Akello proud [0.3, 0.7]; Opolot proud [0.5, 0.7]; Auma proud [0.7, 0.7]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose idle
  - c2: pose Madam Rose praise
  - c3: pose Akello proud
  - c4: pose Opolot proud
  - c5: pose Auma proud
  - c6: fx cheering
- 문장 (Int1):
  1. "Madam Rose smiled when she saw the shining room." — c1
  2. "'Well done, children,' she said. 'A clean room helps a clear mind.'" — c2, k1
  3. "Akello, Opolot and Auma felt very proud." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4, c5
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1 · 4→c3, c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What day will they choose for cleaning day?' · 선택지: Saturday, Sunday, Monday · 정답: Saturday · 힌트: Akello's mother sells tomatoes on Saturday.
- i2: quiz, after s4 — 'What did Opolot sweep?' · 선택지: the floor, the desks, the windows · 정답: the floor · 힌트: He used long careful strokes.
- i3: tap, after s3 — 'Tap the broom to see Akello sweep.' · 대상: broom · 반응: sweep react
- i4: tap, after s5 — 'Tap the books to see Auma tidy them.' · 대상: books · 반응: tidy-books react
- i5: tap, after s6 — 'Tap Madam Rose to hear the moral.' · 대상: Madam Rose · 반응: praise react

## 오디오
- 내레이션: 영국식 영어, warm and clear voice
- 효과음: s1 door creak, s3 footsteps, s4 sweeping sound, s5 book stacking sound, s6 cheering

## 일러스트 명세
- 배경 (1장): bg-01 empty classroom
- 인물 포즈: Akello idle, carry-broom, wash, speak, proud; Opolot idle, carry-water, sweep, proud; Auma idle, carry-soap, tidy-books, proud; Madam Rose idle, speak, praise; class idle, cheer
- 핵심 사물: broom unused; broom used; floor clean; books messy; books tidy
- 총 파일 수: 24개 (상한 24개)
