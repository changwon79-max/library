# mill — The Mill — 연출 가이드

*교훈: Waiting is part of the work. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀, 아버지를 돕는다 · 포즈: lift, carry-bag, swing-bag, count, watch, happy, complain, nod, boast
- Okello — 외형: 아버지, 자루를 운반한다 · 포즈: lift, carry-sack, smile, sit, pour, speak
- Simba — 외형: 개, 가족과 함께 걷는다 · 포즈: idle, trot, wag-tail
- farmers — 외형: 자루를 든 농부들 · 포즈: wait

## 사물 시트
- maize-sack — 상태: full → lifted → poured
- flour — 상태: absent → flowing → bagged
- queue — 상태: long → moving → short

## s1 — The heavy sack
- 배경: bg-01
- 등장: Akello lift [0.3, 0.7]; Okello lift [0.6, 0.7]
- 카메라: k1 zoom-in maize-sack 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose lift
  - c2: enter Okello from right, pose lift
  - c3: emphasise maize-sack full
  - c4: pose Okello speak
  - c5: pose Akello boast
- 문장 (Int1):
  1. "One sunny morning, Akello helped her father Okello lift a heavy sack." — c1, c2, c3
  2. "'It is full of maize,' said Okello." — c3, c4
  3. "'I am strong!' said Akello." — c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, c3 · 2→c3, c4 · 3→c5

## s2 — The road to the mill
- 배경: bg-02
- 등장: Akello carry-bag [0.2, 0.7]; Okello carry-sack [0.5, 0.7]; Simba trot [0.7, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move Akello to [0.4, 0.7], pose carry-bag
  - c2: move Okello to [0.6, 0.7], pose carry-sack
  - c3: enter Simba from left, pose trot
  - c4: pose Simba wag-tail
  - c5: pose Akello swing-bag
- 문장 (Int1):
  1. "Akello and Okello walked along the dusty road to the mill." — c1, c2, k1
  2. "Simba trotted beside them happily." — c3, c4
  3. "Akello swung her small cloth bag." — c5
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5 · 4→c2

## s3 — The long queue
- 배경: bg-03
- 등장: farmers wait [0.5, 0.6]; Akello complain [0.3, 0.7]; Okello smile [0.6, 0.7]; Simba idle [0.7, 0.75]
- 카메라: k1 zoom-in queue 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter farmers from right, pose wait
  - c2: emphasise queue long
  - c3: pose Akello complain
  - c4: pose Okello smile
  - c5: enter Simba from left, pose idle
- 문장 (Int1):
  1. "Outside the mill stood a long queue of people with sacks." — c1, c2, k1
  2. "Many farmers waited with heavy bags." — c1
  3. "'The queue is so long, Papa!' said Akello." — c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c1
- Int2 연결: 1→c1, c2, k1 · 2→c1 · 3→c3, c4

## s4 — Waiting lesson
- 배경: bg-03
- 등장: Akello complain [0.3, 0.6]; Okello sit [0.5, 0.6]; farmers wait [0.7, 0.5]
- 카메라: k1 focus Okello 1.2x 1200ms
- 연출:
  - c1: pose Akello complain
  - c2: pose Okello sit
  - c3: pose Okello smile
  - c4: pose Okello speak
  - c5: pose Akello nod
- 문장 (Int1):
  1. "'We will wait for hours!' said Akello." — c1
  2. "'Do not worry, because waiting is part of the work,' said Okello." — c3, c4
  3. "Akello nodded slowly." — c5
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4 · 4→c4

## s5 — Patient waiting
- 배경: bg-03
- 등장: Akello count [0.3, 0.6]; Okello smile [0.5, 0.6]; farmers wait [0.7, 0.5]; Simba idle [0.2, 0.7]
- 연출:
  - c1: pose Akello count
  - c3: react farmers wait
  - c4: fx machine hum
- 문장 (Int1):
  1. "Akello waited patiently and counted the sacks." — c1
  2. "The loud machine hummed like a big bee." — c4
  3. "Slowly the queue moved forward." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c4 · 3→c3

## s6 — Grinding maize
- 배경: bg-04
- 등장: Okello pour [0.4, 0.6]; Akello watch [0.6, 0.6]
- 카메라: k1 zoom-in flour 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Okello pour
  - c2: fx flour flowing
  - c3: pose Akello happy
- 문장 (Int1):
  1. "At last, their turn came and the mill ground the maize." — c1
  2. "White flour poured out like sand." — c2, k1
  3. "'It smells good!' said Akello." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s7 — Carrying flour home
- 배경: bg-02
- 등장: Okello carry-sack [0.4, 0.6]; Akello carry-bag [0.6, 0.6]; Simba trot [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move Okello to [0.7, 0.6], pose carry-sack
  - c2: move Akello to [0.8, 0.6], pose carry-bag
  - c3: move Simba to [0.6, 0.7], pose trot
  - c4: pose Okello speak
  - c5: pose Akello happy
- 문장 (Int1):
  1. "Akello and Okello carried the flour home, happy at last." — c1, c2, c3
  2. "'The flour feels heavier now!' laughed Akello." — c5
  3. "'Good things come to those who wait,' said Okello." — c4
- Starter 연결: 1→c1, c2 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c5
- Int2 연결: 1→c1, c2, c3 · 2→c5 · 3→c4 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello learn to wait patiently?' · 선택지: Yes, No · 정답: Yes · 힌트: Okello teaches her that waiting is part of the work.
- i2: tap, after s4 — 'Tap Okello to see him smile.' · 대상: Okello · 반응: smile react
- i3: tap, after s6 — 'Tap Akello to see her smile.' · 대상: Akello · 반응: happy react
- i4: quiz, after s7 — 'What did Okello say about waiting?' · 선택지: 'Waiting is part of the work.', 'Waiting is wasted time.' · 정답: 'Waiting is part of the work.' · 힌트: He said it at the mill and again on the way home.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 인내심 있는 목소리
- 효과음: s3 기계 소리, s6 맷돌 가는 소리, s7 발걸음 소리

## 일러스트 명세
- 배경 (4장): bg-01 home morning; bg-02 dusty road; bg-03 queue outside mill; bg-04 inside mill
- 인물 포즈: Akello lift, carry-bag, swing-bag, count, watch, happy, complain, nod, boast; Okello lift, carry-sack, smile, sit, pour, speak; Simba idle, trot, wag-tail; farmers wait
- 핵심 사물: flour flowing
- 총 파일 수: 24개 (상한 24개)