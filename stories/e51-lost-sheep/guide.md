# lost-sheep — The Lost Sheep — 연출 가이드

*교훈: God searches for every lost one. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- shepherd — 외형: 지팡이를 든 목자, 단순한 옷 · 포즈: count, search, call, carry-sheep, rejoice
- lost-sheep — 외형: 작은 흰 양 · 포즈: wander, lost, cry, carried
- flock — 외형: 양 떼 · 포즈: graze, rest

## 사물 시트
- staff — 상태: held
- gate — 상태: open → closed

## s1 — One hundred sheep
- 배경: bg-01
- 등장: shepherd count [0.4, 0.75]; flock graze [0.65, 0.82]; staff held [0.42, 0.68]
- 카메라: k1 zoom-in shepherd 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose shepherd count
  - c2: pose flock graze
- 문장 (Int1):
  1. "A shepherd had one hundred sheep on the hills." — c1, k1
  2. "He knew each sheep and loved them all." — c1
  3. "Every evening he counted them into the fold." — c1
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c1

## s2 — One wanders away
- 배경: bg-02
- 등장: lost-sheep wander [0.55, 0.78]; flock graze [0.12, 0.78]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move lost-sheep to [0.75, 0.78], pose wander
  - c2: pose lost-sheep lost
  - c3: fx soft wind on hills
  - c4: enter flock from left, pose graze
- 문장 (Int1):
  1. "One day, one little sheep wandered far away." — c1
  2. "It followed butterflies over the rocky hills." — c1
  3. "Soon the little sheep was completely lost." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c1 · 3→c2, c3

## s3 — One is missing
- 배경: bg-01
- 등장: shepherd count [0.45, 0.75]; flock rest [0.7, 0.85]; gate closed [0.85, 0.75]
- 카메라: k1 zoom-out shepherd 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose shepherd count
  - c2: move shepherd to [0.3, 0.75], pose search
- 문장 (Int1):
  1. "That evening the shepherd counted his sheep carefully." — c1
  2. "Ninety-nine... but one sheep was missing!" — c1
  3. "He left the flock safely and went searching." — c2, k1
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1

## s4 — Searching the hills
- 배경: bg-02
- 등장: shepherd search [0.45, 0.75]; staff held [0.88, 0.8]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: move shepherd to [0.65, 0.75], pose search
  - c2: pose shepherd call
  - c3: fx shepherd calling, echo
  - c4: enter staff from fade
- 문장 (Int1):
  1. "The shepherd searched over hills, staff in hand." — c1, c4
  2. "'Little sheep, where are you?' he called." — c2, c3
  3. "He listened carefully as darkness began to fall." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2

## s5 — Found at last
- 배경: bg-02
- 등장: shepherd carry-sheep [0.5, 0.75]; lost-sheep carried [0.5, 0.6]
- 카메라: k1 zoom-in shepherd 1.0x → 1.3x 1200ms
- 연출:
  - c1: fx small frightened sheep cry
  - c2: pose lost-sheep cry
  - c3: pose shepherd carry-sheep
- 문장 (Int1):
  1. "At last, he heard a small frightened cry." — c1, c2
  2. "There was his sheep, stuck among the bushes." — c2
  3. "Joyfully he lifted it onto his shoulders." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3

## s6 — Rejoice with me
- 배경: bg-03
- 등장: shepherd rejoice [0.5, 0.75]; lost-sheep carried [0.5, 0.6]; flock rest [0.78, 0.85]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: move shepherd to [0.6, 0.75], pose carry-sheep
  - c2: pose shepherd rejoice
  - c3: fx joyful celebration
- 문장 (Int1):
  1. "He carried the sheep home on his shoulders." — c1
  2. "'Rejoice with me; my lost sheep is found!'" — c2, c3, k1
  3. "Heaven rejoices when one lost person is found." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the little sheep.' · 대상: lost-sheep · 반응: wander react
- i2: predict, after s3 — 'What will the shepherd do?' · 선택지: search for the lost sheep / stay home and forget it · 정답: search for the lost sheep · 힌트: He loves every sheep.
- i3: tap, after s5 — 'Tap the shepherd.' · 대상: shepherd · 반응: carry-sheep react
- i4: quiz, after s6 — 'How many sheep did the shepherd have?' · 선택지: one hundred sheep / ten sheep · 정답: one hundred sheep · 힌트: Ninety-nine were safe in the fold.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 목자의 부르는 소리, s5 양 울음소리

## 일러스트 명세
- 배경 (3장): bg-01 푸른 언덕과 양 우리; bg-02 바위 많은 언덕; bg-03 마을 집 앞
- 인물 포즈: shepherd count, search, call, carry-sheep, rejoice; lost-sheep wander, lost, cry, carried; flock graze, rest
- 핵심 사물: staff held; gate open; gate closed
- 총 파일 수: 17개 (상한 24개)
