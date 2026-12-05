# fox-and-grapes — The Fox and the Grapes — 연출 가이드

*교훈: It is easy to say you do not want what you cannot have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: 주황 털과 풍성한 꼬리를 가진 어린 여우 · 포즈: idle, walk, stretch, jump, tumble, sit, glare, march

## s1 — A hungry fox walks through a sunny garden looking for food.
- 배경: A hungry fox walks through a sunny garden looking for food.
- 등장: fox idle [0.3, 0.7]
- 카메라: k1 pan garden 1.0x 1500ms
- 연출:
  - c1: enter fox from left, pose idle
  - c2: pose fox walk
  - c3: emphasise fox sniffing
  - c4: fx soft tummy rumble
- 문장 (Int1):
  1. "One warm afternoon, a young fox trotted through a quiet garden." — c1, c2
  2. "He was very hungry because he had not eaten all day." — c2, c4
  3. "'I need something tasty,' he said to himself." — c3

## s2 — The fox spots a bunch of purple grapes hanging high on a vine.
- 배경: The fox spots a bunch of purple grapes hanging high on a vine.
- 등장: fox stretch [0.5, 0.6]
- 카메라: k1 zoom-in grapes 1.3x 1500ms
- 연출:
  - c1: pose fox stretch
  - c2: emphasise fox looking up
  - c3: react fox ears perk
  - c4: fx gentle sparkle on the grapes
- 문장 (Int1):
  1. "Soon he stopped under an old tree and looked up." — c1, c2
  2. "A fat bunch of purple grapes hung high on the vine." — c2, c4, k1

## s3 — The fox stretches on his tiptoes but cannot reach the grapes.
- 배경: The fox stretches on his tiptoes but cannot reach the grapes.
- 등장: fox stretch [0.5, 0.6]
- 카메라: k1 focus fox 1.2x 1000ms
- 연출:
  - c1: pose fox stretch
  - c2: react fox drops back down, ears drooping
  - c3: emphasise fox straining
  - c4: fx soft disappointed sigh
- 문장 (Int1):
  1. "The fox stood on his tiptoes and stretched out his nose." — c1, c3
  2. "But the grapes were just too high for him to reach." — c2, c4, k1

## s4 — The fox runs and jumps again and again, but always falls down.
- 배경: The fox runs and jumps again and again, but always falls down.
- 등장: fox jump [0.4, 0.7]
- 카메라: k1 pan following jumps 1.0x 2000ms
- 연출:
  - c1: move fox jump, pose jump
  - c2: pose fox tumble
  - c3: emphasise fox panting
- 문장 (Int1):
  1. "He backed away, ran fast and made a huge leap into the air." — c1
  2. "Again and again he jumped, but he only tumbled down." — c1, c2
  3. "'Nearly!' he panted, shaking the leaves from his coat." — c3

## s5 — Tired and cross, the fox sits on the grass and glares up at the grapes.
- 배경: Tired and cross, the fox sits on the grass and glares up at the grapes.
- 등장: fox sit [0.5, 0.75]
- 카메라: k1 zoom-in fox face 1.3x 1500ms
- 연출:
  - c1: pose fox sit
  - c2: pose fox glare
  - c3: emphasise fox stamp paw
- 문장 (Int1):
  1. "At last the fox sat on the grass, hot and tired." — c1
  2. "He glared up at the grapes and stamped his paw." — c2, c3, k1

## s6 — The fox gives up and walks away, telling himself the grapes are sour.
- 배경: The fox gives up and walks away, telling himself the grapes are sour.
- 등장: fox march [0.3, 0.7]
- 카메라: k1 zoom-out garden 1.0x 2000ms
- 연출:
  - c1: pose fox march
  - c2: emphasise fox nose in air
  - c3: react fox tail high
- 문장 (Int1):
  1. "'Sour grapes!' he snapped." — c1, c2
  2. "'I never wanted them anyway.'" — c2
  3. "Then he marched off home with his nose in the air." — c1, c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the fox reach the grapes?' · 선택지: Yes, No · 정답: No · 힌트: The grapes are very high.
- i2: tap, after s3 — 'Tap the fox to see him jump.' · 반응: fox react jump, then tumble
- i3: predict, after s4 — 'Will the fox try again?' · 선택지: Yes, No · 정답: No · 힌트: He is tired and cross, and he sits down instead.
- i4: quiz, after s5 — 'How does the fox feel?' · 선택지: Happy, Cross, Sleepy · 정답: Cross · 힌트: He stamps his paw.
- i5: predict, after s6 — 'What will the fox say about the grapes?' · 선택지: They are sweet, They are sour · 정답: They are sour · 힌트: He cannot reach them.

## 오디오
- 내레이션: 영국식 영어, clear and expressive voice
- 효과음: s3 stretching sound, s4 jumping and tumbling sounds, s6 marching footsteps

## 일러스트 명세
- 배경 (6장): bg-01 sunny garden; bg-02 old tree with grapes; bg-03 fox stretching; bg-04 fox jumping; bg-05 fox sitting; bg-06 garden path
- 인물 포즈: fox idle, walk, stretch, jump, tumble, sit, glare, march
- 핵심 사물 (3–5개): purple grapes; old vine; garden grass; garden path
- 총 파일 수: 18개 (상한 24개)
