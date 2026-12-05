# crow-and-pitcher — The Crow and the Pitcher — 연출 가이드

*교훈: Where there is a will, there is a way. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- crow — 외형: 검은 깃털의 까마귀 · 포즈: idle, thirsty, think, pick, drop, drink, happy, hopeful

## 사물 시트
- pitcher — 상태: standing
- water-level — 상태: low → mid → high
- pebble — 상태: on-ground → in-beak → sunk

## s1 — A thirsty crow
- 배경: bg-01
- 등장: crow thirsty [0.3, 0.65]
- 카메라: k1 focus water-level 1.2x 1200ms
- 연출:
  - c1: enter crow from left, pose thirsty
  - c2: pose pitcher standing
  - c3: pose water-level low
  - c4: fx bright sunlight
- 문장 (Int1):
  1. "A thirsty crow found a pitcher with water." — c1, c2
  2. "The water looked cool and inviting in the hot sun." — c3, k1
  3. "The sun shone brightly on the ground." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s2 — Too low to reach
- 배경: bg-01
- 등장: crow thirsty [0.4, 0.7]
- 카메라: k1 zoom-in water-level 1.0x → 1.4x 1500ms
- 연출:
  - c1: move crow to [0.5, 0.7], pose thirsty
  - c2: pose water-level low
  - c3: pose crow hopeful
- 문장 (Int1):
  1. "The crow tried to reach the water." — c1
  2. "But the level was too low." — c2, k1
  3. "The crow felt frustrated but hopeful." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — A clever plan
- 배경: bg-01
- 등장: crow think [0.5, 0.6]
- 카메라: k1 focus crow 1.2x 1200ms
- 연출:
  - c1: pose crow think
  - c2: fx bright idea sparkle
  - c3: move crow to [0.35, 0.65], pose pick
- 문장 (Int1):
  1. "The bird thought of a clever plan." — c1
  2. "He decided to drop small stones." — c1, c2, k1
  3. "A bright idea sparkled in his mind." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## s4 — Pebbles, one by one
- 배경: bg-01
- 등장: crow pick [0.35, 0.65]
- 카메라: k1 focus water-level 1.2x 1200ms
- 연출:
  - c1: move crow to [0.35, 0.65], pose pick
  - c2: pose pebble in-beak
  - c3: move crow to [0.65, 0.7], pose drop
  - c4: move pebble to [0.7, 0.7], pose sunk
  - c5: pose water-level mid
  - c6: fx soft plop sound
- 문장 (Int1):
  1. "The crow picked up pebbles one by one." — c1, c2
  2. "Each pebble fell into the pitcher." — c3, c4, c5
  3. "The sound of stones echoed softly." — c6
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c5 · 2→c5, k1 · 3→c3

## s5 — The water rises
- 배경: bg-01
- 등장: crow drink [0.4, 0.65]
- 카메라: k1 zoom-out water-level 1.4x → 1.0x 2000ms
- 연출:
  - c1: pose water-level high
  - c2: pose crow drink
  - c3: fx water glitter
- 문장 (Int1):
  1. "Slowly the water rose higher and higher." — c1, k1
  2. "Soon the crow could drink easily." — c2
  3. "The water glittered like tiny stars." — c1, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c2 · 2→c2 · 3→c3

## s6 — A happy drink
- 배경: bg-01
- 등장: crow drink [0.45, 0.65]
- 연출:
  - c1: pose crow drink
  - c2: pose crow happy
  - c3: fx happy tune notes
- 문장 (Int1):
  1. "The crow drank the fresh water happily." — c1
  2. "He felt proud of his smart idea." — c2
  3. "The crow sang a happy tune." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'How will the crow raise the water?' · 선택지: Drop stones, Tip the pitcher, Wait for rain · 정답: Drop stones · 힌트: Think about what sinks in water.
- i2: tap, after s2 — 'Tap the pitcher to see the water level.' · 대상: pitcher · 반응: standing react
- i3: tap, after s4 — 'Tap the crow to help him drop a pebble.' · 대상: crow · 반응: drop react
- i4: quiz, after s5 — 'How did the crow raise the water?' · 선택지: He dropped pebbles, He tipped the pitcher, He waited for rain · 정답: He dropped pebbles · 힌트: Remember the small stones.

## 오디오
- 내레이션: 영국식 영어, 차분하고 명확한 목소리
- 효과음: s4 돌 떨어지는 소리, s5 물 올라오는 소리, s6 기쁜 휘파람 소리

## 일러스트 명세
- 배경 (1장): bg-01 sun-baked dry ground
- 인물 포즈: crow idle, thirsty, think, pick, drop, drink, happy, hopeful
- 핵심 사물: pitcher standing; water-level low; water-level mid; water-level high; pebble on-ground; pebble in-beak; pebble sunk
- 총 파일 수: 16개 (상한 24개)
