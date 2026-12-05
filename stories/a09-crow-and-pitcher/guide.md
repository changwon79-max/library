# crow-and-pitcher — The Crow and the Pitcher — 연출 가이드

*교훈: Where there is a will, there is a way. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- crow — 외형: 밝은 3D 렌더링풍 검은 깃털의 까마귀 · 포즈: idle, thirsty, think, pick, drop, drink, happy

## s1 — A thirsty crow finds a pitcher with water in it.
- 배경: A thirsty crow finds a pitcher with water in it.
- 등장: crow idle [0.3, 0.65]
- 카메라: k1 zoom-in pitcher 1.3x 1500ms
- 연출:
  - c1: enter crow from left, pose idle
  - c2: pose crow thirsty
  - c3: emphasise pitcher glint
- 문장 (Int1):
  1. "A thirsty crow found a pitcher with water." — c1, c2
  2. "The water looked cool and inviting in the hot sun." — c3, k1
  3. "The sun shone brightly on the ground." — c2

## s2 — The crow cannot reach the low water inside the pitcher.
- 배경: The crow cannot reach the low water inside the pitcher.
- 등장: crow thirsty [0.4, 0.7]
- 카메라: k1 zoom-in water level 1.4x 1500ms
- 연출:
  - c1: move crow stretch neck, pose thirsty
  - c2: react crow frustrated, head tilt
  - c3: pose crow hopeful
- 문장 (Int1):
  1. "The crow tried to reach the water." — c1
  2. "But the level was too low." — c2, k1
  3. "The crow felt frustrated but hopeful." — c3

## s3 — The crow thinks of a clever plan.
- 배경: The crow thinks of a clever plan.
- 등장: crow think [0.5, 0.6]
- 카메라: k1 focus crow 1.2x 1200ms
- 연출:
  - c1: pose crow think
  - c2: emphasise lightbulb sparkle
  - c3: pose crow pick
- 문장 (Int1):
  1. "The bird thought of a clever plan." — c1
  2. "He decided to drop small stones." — c2, k1
  3. "A bright idea sparkled in his mind." — c2, c3

## s4 — The crow drops pebbles into the pitcher one by one.
- 배경: The crow drops pebbles into the pitcher one by one.
- 등장: crow pick [0.35, 0.65]
- 연출:
  - c1: move crow pick pebble, pose pick
  - c2: move crow drop pebble, pose drop
  - c3: fx soft plop sound
- 문장 (Int1):
  1. "The crow picked up pebbles one by one." — c1
  2. "Each pebble fell into the pitcher." — c2
  3. "The sound of stones echoed softly." — c3

## s5 — The water rises until the crow can reach it.
- 배경: The water rises until the crow can reach it.
- 등장: crow drop [0.4, 0.65]
- 카메라: k1 zoom-out pitcher 1.0x 2000ms
- 연출:
  - c1: fx water rise animation
  - c2: pose crow drink
  - c3: emphasise water glitter
- 문장 (Int1):
  1. "Slowly the water rose higher and higher." — c1
  2. "Soon the crow could drink easily." — c2
  3. "The water glittered like tiny stars." — c3, k1

## s6 — The crow drinks the cool water and feels proud.
- 배경: The crow drinks the cool water and feels proud.
- 등장: crow drink [0.45, 0.65]
- 연출:
  - c1: pose crow drink
  - c2: pose crow happy
  - c3: fx happy tune notes
- 문장 (Int1):
  1. "The crow drank the fresh water happily." — c1
  2. "He felt proud of his smart idea." — c2
  3. "The crow sang a happy tune." — c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s1 — 'What will the crow do next?' · 선택지: Fly away, Try to reach the water, Break the pitcher · 정답: Try to reach the water · 힌트: The crow is very thirsty.
- i2: tap, after s2 — 'Tap the pitcher to see the water level.' · 반응: water ripple effect, level shown low
- i3: predict, after s3 — 'How will the crow raise the water?' · 선택지: Drop stones, Tip the pitcher, Wait for rain · 정답: Drop stones · 힌트: Think about what sinks in water.
- i4: tap, after s4 — 'Tap to help the crow drop a pebble.' · 반응: crow drop pebble, water rises slightly

## 오디오
- 내레이션: 영국식 영어, 차분하고 명확한 목소리
- 효과음: s4 돌 떨어지는 소리, s5 물 올라오는 소리, s6 기쁜 휘파람 소리

## 일러스트 명세
- 배경 (6장): bg-01 thirsty crow finds pitcher; bg-02 crow cannot reach water; bg-03 crow thinks of plan; bg-04 crow drops pebbles; bg-05 water rises; bg-06 crow drinks proudly
- 인물 포즈: crow idle, thirsty, think, pick, drop, drink, happy
- 핵심 사물 (3–5개): pitcher; pebbles; water surface; sparkling water effect; musical notes
- 총 파일 수: 18개 (상한 24개)
