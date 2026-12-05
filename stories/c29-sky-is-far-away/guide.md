# sky-is-far-away — Why the Sky Is Far Away — 연출 가이드

*교훈: Treat good things with care, or they will leave you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- woman — 외형: 긴 나무 절구를 든 여자 · 포즈: idle, pound, angry, poke, sad, look-up
- sky — 외형: 땅 가까이 낮게 드리운 하늘 · 포즈: low, tremble, rise, high
- villagers — 외형: 마을 사람들 · 포즈: gasp, whisper

## 사물 시트
- pestle — 상태: held → raised → striking → lowered

## s1 — The low sky
- 배경: bg-01
- 등장: woman idle [0.3, 0.7]; sky low [0.5, 0.3]
- 카메라: k1 zoom-in sky 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter woman from left, pose idle
  - c2: enter sky from top, pose low
  - c3: emphasise sky low
  - c4: fx gentle breeze sound
- 문장 (Int1):
  1. "Long ago the sky hung close to the ground." — c1, c2
  2. "People could touch the sky with their hands." — c3
  3. "The sky felt soft and warm." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c3, c4

## s2 — Pounding grain
- 배경: bg-02
- 등장: woman pound [0.4, 0.7]; sky low [0.5, 0.3]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose woman pound
  - c2: move pestle to [0.4, 0.5], pose raised
  - c3: move pestle to [0.4, 0.7], pose striking
  - c4: fx thump sound
- 문장 (Int1):
  1. "Every day, a woman pounded grain for her family's dinner." — c1, c2
  2. "She used a long wooden pestle." — c3
  3. "Up and down, up and down, she worked." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2, c4

## s3 — Pestle bumps sky
- 배경: bg-02
- 등장: woman pound [0.4, 0.7]; sky tremble [0.5, 0.3]; villagers gasp [0.5, 0.5]
- 카메라: k1 focus sky 1.2x 1200ms
- 연출:
  - c1: move pestle to [0.4, 0.4], pose striking
  - c2: react sky tremble
  - c3: react villagers gasp
  - c4: fx loud thump sound
- 문장 (Int1):
  1. "The pestle bumped against the low sky again and again." — c1, c2
  2. "'Oh no,' the woman sighed." — c1
  3. "'The sky is in my way again.'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c2
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3

## s4 — Woman pokes sky angrily
- 배경: bg-02
- 등장: woman angry [0.4, 0.7]; sky tremble [0.5, 0.3]
- 카메라: k1 zoom-in woman 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose woman angry
  - c2: move pestle to [0.5, 0.3], pose striking
  - c3: react sky tremble
  - c4: fx sharp poke sound
- 문장 (Int1):
  1. "One day the woman felt cross and angry." — c1
  2. "She poked the sky hard with her pestle." — c2, c3
  3. "'Stop being in my way!' she shouted." — c1, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c1, c4

## s5 — Sky moves far away
- 배경: bg-03
- 등장: sky rise [0.5, 0.2]; woman look-up [0.3, 0.7]
- 카메라: k1 zoom-out sky 1.3x → 1.0x 2000ms; k2 pan up 0.4
- 연출:
  - c1: move sky to [0.5, 0.1], pose rise
  - c2: pose woman look-up
  - c3: fx whoosh sound
  - c4: move sky to [0.5, 0.05], pose high
- 문장 (Int1):
  1. "The sky jumped up with a great whoosh." — c1, c3
  2. "It rose higher and higher, far, far away." — c1, c4, k1
  3. "The woman called out, but the sky did not stop." — c2, k2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c4
- Int2 연결: 1→c1, c3 · 2→c4, k1 · 3→c2, k2

## s6 — Sky high above world
- 배경: bg-03
- 등장: sky high [0.5, 0.2]; woman sad [0.3, 0.7]; villagers whisper [0.5, 0.5]
- 카메라: k1 focus sky 1.1x 1500ms
- 연출:
  - c1: pose sky high
  - c2: pose woman sad
  - c3: react villagers whisper
  - c4: fx soft wind sound
- 문장 (Int1):
  1. "From that day, the sky stayed high above the earth." — c1
  2. "The woman was sad whenever she looked up at it." — c2
  3. "Treat good things with care, or they will leave you." — c1, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c1, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the sky do next?' · 선택지: Stay low, Move away · 정답: Move away · 힌트: The sky trembled when struck.
- i2: quiz, after s5 — 'Why did the sky move far away?' · 선택지: The woman poked it hard, It was tired, It wanted to sleep · 정답: The woman poked it hard · 힌트: She shouted at the sky.
- i3: tap, after s2 — 'Tap the woman to see her pound grain.' · 대상: woman · 반응: pound react
- i4: tap, after s4 — 'Tap the sky to see it tremble.' · 대상: sky · 반응: tremble react
- i5: tap, after s6 — 'Tap the sky to see it high above.' · 대상: sky · 반응: high react

## 오디오
- 내레이션: 영국식 영어, 차분하고 이야기하는 목소리
- 효과음: s2 절구 찧는 소리, s3 큰 쿵 소리, s4 날카로운 찌르기 소리, s5 휙 하는 바람 소리, s6 부드러운 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 low sky meadow; bg-02 village clearing; bg-03 high sky world
- 인물 포즈: woman idle, pound, angry, poke, sad, look-up; sky low, tremble, rise, high; villagers gasp, whisper
- 핵심 사물: pestle held; pestle raised; pestle striking; pestle lowered
- 총 파일 수: 19개 (상한 24개)
