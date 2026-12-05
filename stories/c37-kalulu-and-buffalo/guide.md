# kalulu-and-buffalo — Kalulu the Hare and the Buffalo — 연출 가이드

*교훈: Even the smallest can save the village when they are brave. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Kalulu — 외형: 작은 토끼 · 포즈: idle, carry, hop, stand, wait, laugh
- buffalo — 외형: 거대한 버팔로 · 포즈: idle, march, bellow, stamp, run, tired, shuffle
- villagers — 외형: 마을 사람들 무리 · 포즈: idle, scared, sing, cheer

## 사물 시트
- 없음

## s1 — Planting the field
- 배경: bg-01
- 등장: villagers idle [0.5, 0.5]; Kalulu carry [0.3, 0.7]
- 카메라: k1 zoom-in Kalulu 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter villagers from left, pose idle
  - c2: enter Kalulu from right, pose carry
  - c3: pose villagers sing
  - c4: fx birds chirping
- 문장 (Int1):
  1. "The village planted a big maize field together one bright morning." — c1, c2
  2. "Kalulu the hare helped carry the small seeds in his basket." — c2, k1
  3. "'We will share the maize,' everyone sang happily." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s2 — Buffalo claims the field
- 배경: bg-01
- 등장: buffalo march [0.5, 0.7]; villagers scared [0.3, 0.6]; Kalulu idle [0.7, 0.6]
- 카메라: k1 zoom-in buffalo 1.0x → 1.4x 1500ms; k2 pan right 0.3
- 연출:
  - c1: enter buffalo from left, pose march
  - c2: pose buffalo bellow
  - c3: react villagers scared
  - c4: fx heavy hoof stomps
- 문장 (Int1):
  1. "One day Ngombe the buffalo marched into the field." — c1, k2
  2. "'This field is mine now,' he bellowed." — c2, k1
  3. "'Go away, little animals!' he shouted, and the scared villagers ran home." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k2 · 2→c2
- Int2 연결: 1→c1, k2 · 2→c2, k1 · 3→c3

## s3 — Kalulu proposes a race
- 배경: bg-02
- 등장: villagers scared [0.5, 0.5]; Kalulu stand [0.3, 0.7]
- 카메라: k1 focus Kalulu 1.2x 1200ms
- 연출:
  - c1: react villagers scared
  - c2: pose Kalulu stand
  - c3: emphasise Kalulu stand
  - c4: fx whispering
- 문장 (Int1):
  1. "The frightened villagers sat together and wondered what to do." — c1
  2. "Small Kalulu stood up and said, 'I will race Ngombe at sunrise.'" — c2, k1
  3. "'Watch me win our field back,' he promised." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s4 — Race begins, secret path
- 배경: bg-03
- 등장: buffalo stamp [0.2, 0.7]; Kalulu hop [0.7, 0.6]; villagers idle [0.5, 0.4]
- 카메라: k1 pan right 0.4; k2 zoom-in Kalulu 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter buffalo from left, pose stamp
  - c2: move buffalo to [0.8, 0.7], pose run
  - c3: enter Kalulu from right, pose hop
  - c4: move Kalulu to [0.3, 0.6], pose wait
  - c5: fx race start roar
- 문장 (Int1):
  1. "At sunrise Ngombe stamped his hoof and the race began." — c1, c5, k1
  2. "Kalulu hopped away down a secret short path through the tall grass." — c3, c4, k2
  3. "He rested near the finish line and waited for Ngombe." — c4
- Starter 연결: 1→c1, c5 · 2→c3
- Easy 연결: 1→c1, c5, k1 · 2→c3, k2 · 3→c4
- Int2 연결: 1→c1, c5, k1 · 2→c3, c4, k2 · 3→c4

## s5 — Kalulu wins the field
- 배경: bg-01
- 등장: buffalo tired [0.5, 0.7]; Kalulu wait [0.3, 0.7]; villagers cheer [0.6, 0.5]
- 카메라: k1 zoom-out buffalo 1.3x → 1.0x 2000ms; k2 focus Kalulu 1.2x 1500ms
- 연출:
  - c1: pose buffalo tired
  - c2: move buffalo to [0.5, 0.7], pose shuffle
  - c3: pose Kalulu wait
  - c4: react villagers cheer
  - c5: emphasise Kalulu wait
  - c6: fx cheering sound
- 문장 (Int1):
  1. "Ngombe ran and ran until he was hot and tired." — c1, k1
  2. "When he arrived last, clever Kalulu was already waiting at the end." — c2, c3, k2
  3. "'You lost the race, so the field belongs to the village,' laughed Kalulu." — c3, c5, c6
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3, c4 · 3→c5, c6
- Int2 연결: 1→c1, k1 · 2→c2, c3, k2 · 3→c3, c5, c6 · 4→c4, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Who will win the race at sunrise?' · 선택지: Ngombe the buffalo, Kalulu the hare · 정답: Kalulu the hare · 힌트: Kalulu has a clever plan.
- i2: tap, after s2 — 'Tap Ngombe to hear him bellow.' · 대상: buffalo · 반응: bellow react
- i3: tap, after s4 — 'Tap Kalulu to see him hop.' · 대상: Kalulu · 반응: hop react
- i4: quiz, after s5 — 'What did Kalulu carry in his basket at the start?' · 선택지: small seeds, big stones, maize cobs · 정답: small seeds · 힌트: The first scene shows him planting.

## 오디오
- 내레이션: 영국식 영어, warm storytelling voice
- 효과음: s2 heavy hoof stomps, s4 race start roar, s5 cheering

## 일러스트 명세
- 배경 (3장): bg-01 village maize field; bg-02 village meeting place; bg-03 dusty race road with tall grass
- 인물 포즈: Kalulu idle, carry, hop, stand, wait, laugh; buffalo idle, march, bellow, stamp, run, tired, shuffle; villagers idle, scared, sing, cheer
- 핵심 사물: 없음
- 총 파일 수: 20개 (상한 24개)
