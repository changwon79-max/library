# paul-meets-jesus — Paul Meets Jesus — 연출 가이드

*교훈: Jesus can change anyone's heart. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- saul — 외형: 검은 머리의 남자, 여행 옷차림 · 포즈: walk, fall-down, pray, smile
- ananias — 외형: 갈색 머리의 남자, 단순한 옷 · 포즈: idle, pray, smile
- companions — 외형: 여행 옷차림의 남자들 · 포즈: walk, hold-hand, smile

## 사물 시트
- light — 상태: glow

## s1 — Saul travels to Damascus
- 배경: bg-01
- 등장: saul walk [0.4, 0.75]; companions walk [0.65, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter saul from left, pose walk
  - c2: enter companions from left, pose walk
  - c3: move saul to [0.55, 0.75], pose walk
- 문장 (Int1):
  1. "Saul did not believe in Jesus at all." — c1
  2. "He was unkind to people who followed Jesus." — c1, c2
  3. "He travelled to Damascus to catch Jesus' friends." — c3, k1
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, k1

## s2 — Bright light on the road
- 배경: bg-01
- 등장: saul walk [0.45, 0.75]; light glow [0.5, 0.35]; companions walk [0.7, 0.75]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from fade
  - c2: emphasise light glow
  - c3: pose saul fall-down
  - c4: fx soft bright sound, gentle wind
- 문장 (Int1):
  1. "Suddenly, a bright light from heaven shone around him." — c1, c2, k1
  2. "Saul fell to the ground in surprise." — c3
  3. "A voice said, 'Saul, Saul, why do you hurt me?'" — c2, c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c2, c4

## s3 — Jesus speaks to Saul
- 배경: bg-01
- 등장: saul fall-down [0.45, 0.8]; light glow [0.5, 0.35]
- 카메라: k1 focus saul 1.2x 1200ms
- 연출:
  - c1: idle light glow
  - c2: pose saul pray
  - c3: fx gentle voice from the light
- 문장 (Int1):
  1. "'Who are you, Lord?' Saul asked the voice." — c2, k1
  2. "'I am Jesus,' the voice answered him." — c1, c3
  3. "Saul got up, but he could not see." — c2
- Starter 연결: 1→c1, c3 · 2→c1, c3
- Easy 연결: 1→c1, c3 · 2→c1, c3
- Int2 연결: 1→c2, k1 · 2→c1, c3 · 3→c1, c3

## s4 — Saul waits and prays
- 배경: bg-02
- 등장: saul pray [0.45, 0.75]; companions hold-hand [0.65, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter companions from right, pose hold-hand
  - c2: pose saul pray
  - c3: fx quiet room, soft praying
- 문장 (Int1):
  1. "His friends led him by the hand." — c1, k1
  2. "In Damascus, Saul waited and prayed for three days." — c2, c3
  3. "He did not eat or drink anything." — c2
- Starter 연결: 1→c2, k1 · 2→c1
- Easy 연결: 1→c2, k1 · 2→c1
- Int2 연결: 1→c2, k1 · 2→c1 · 3→c2, c3

## s5 — Ananias is sent
- 배경: bg-02
- 등장: ananias idle [0.5, 0.75]; saul walk [0.12, 0.75]
- 카메라: k1 zoom-in ananias 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter ananias from fade, pose idle
  - c2: pose ananias pray
  - c3: move ananias to [0.65, 0.75], pose idle
  - c4: enter saul from left, pose walk
- 문장 (Int1):
  1. "God spoke to a man named Ananias." — c1, c2, k1
  2. "'Go and pray for Saul,' God said." — c2, c4
  3. "Ananias went, though he felt afraid." — c3
- Starter 연결: 1→c3, c4 · 2→c2
- Easy 연결: 1→c1, k1, c4 · 2→c2
- Int2 연결: 1→c1 · 2→c1, c2, k1 · 3→c3, c4

## s6 — Saul can see again
- 배경: bg-03
- 등장: ananias pray [0.35, 0.75]; saul smile [0.55, 0.75]; companions smile [0.75, 0.75]
- 카메라: k1 zoom-out saul 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose ananias pray
  - c2: pose saul smile
  - c3: enter companions from right, pose smile
  - c4: fx happy voices in the street
- 문장 (Int1):
  1. "Ananias put his hands on Saul and prayed." — c1
  2. "At once, Saul could see again clearly." — c2
  3. "Saul was baptised and told everyone about Jesus." — c3, c4, k1
- Starter 연결: 1→c2 · 2→c2, c3, k1
- Easy 연결: 1→c2 · 2→c2, c3, k1
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c2, c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the light.' · 대상: light · 반응: glow react
- i2: predict, after s3 — 'Who will help Saul in Damascus?' · 선택지: Ananias / a soldier · 정답: Ananias · 힌트: God sends a kind man.
- i3: tap, after s5 — 'Tap Ananias.' · 대상: ananias · 반응: smile react
- i4: quiz, after s6 — 'What shone around Saul on the road?' · 선택지: bright light / heavy rain · 정답: bright light · 힌트: Think about the road to Damascus.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 빛이 번지는 부드러운 소리, s6 거리에서 기뻐하는 소리

## 일러스트 명세
- 배경 (3장): bg-01 다메섹으로 가는 먼지 길, 빈 풍경; bg-02 조용한 방, 빈 장소; bg-03 다메섹 거리, 빈 풍경
- 인물 포즈: saul walk, fall-down, pray, smile; ananias idle, pray, smile; companions walk, hold-hand, smile
- 핵심 사물: light glow
- 총 파일 수: 14개 (상한 24개)
