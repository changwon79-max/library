# goose-and-golden-eggs — The Goose and the Golden Eggs — 연출 가이드

*교훈: Greed can make you lose everything. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- goose — 외형: 흰색 거위 · 포즈: idle, lay-egg, sleep, walk
- farmer — 외형: 소박한 옷차림의 농부 · 포즈: idle, hold-egg, greedy, sad, walk

## s1 — A farmer finds a white goose in his garden and takes it home.
- 배경: A farmer finds a white goose in his garden and takes it home.
- 등장: farmer idle [0.3, 0.7]; goose idle [0.6, 0.7]
- 카메라: k1 zoom-in goose 1.3x 1500ms
- 연출:
  - c1: enter farmer from left, pose idle
  - c2: enter goose from right, pose idle
  - c3: move farmer towards goose, pose idle
  - c4: emphasise farmer happy
  - c5: pose goose sleep
  - c6: fx warm light
- 문장 (Int1):
  1. "One morning a farmer found a white goose in his garden." — c1, c2, k1
  2. "'What a lovely goose,' he said, and took her home." — c3, c4
  3. "He gave her corn and a warm place to sleep." — c5, c6

## s2 — The next morning the goose lays a shiny golden egg.
- 배경: The next morning the goose lays a shiny golden egg.
- 등장: goose lay-egg [0.4, 0.7]; farmer idle [0.6, 0.7]
- 카메라: k1 focus farmer 1.2x 1000ms
- 연출:
  - c1: pose goose lay-egg
  - c2: enter farmer from left, pose idle
  - c3: pose farmer hold-egg
  - c4: emphasise farmer joy
  - c5: move farmer hold-egg up
- 문장 (Int1):
  1. "The next morning the farmer found a shiny golden egg." — c1, c2
  2. "'A golden egg!' he shouted with joy." — c3, c4
  3. "He held it up to the morning light." — c5, k1

## s3 — The farmer sells the egg at the market and feels rich.
- 배경: The farmer sells the egg at the market and feels rich.
- 등장: farmer walk [0.5, 0.7]
- 카메라: k1 pan market 1.0x 2000ms
- 연출:
  - c1: enter farmer from left, pose walk
  - c2: pose farmer hold-egg
  - c3: emphasise farmer happy
  - c4: move farmer to right
- 문장 (Int1):
  1. "He sold the egg at the busy market for many coins." — c1, c2, k1
  2. "'I feel rich!' he laughed on the way home." — c3, c4

## s4 — The goose lays one egg each day, but the farmer wants more.
- 배경: The goose lays one egg each day, but the farmer wants more.
- 등장: goose lay-egg [0.4, 0.7]; farmer greedy [0.6, 0.7]
- 카메라: k1 zoom-in farmer 1.3x 1500ms
- 연출:
  - c1: pose goose lay-egg
  - c2: pose farmer greedy
  - c3: emphasise farmer greedy
  - c4: pose farmer idle
- 문장 (Int1):
  1. "Each day the goose laid one more golden egg." — c1
  2. "But the farmer grew greedy and wanted more gold." — c2, k1
  3. "'Why only one egg each day?' he grumbled." — c3, c4

## s5 — The farmer looks inside the goose for all the gold.
- 배경: The farmer looks inside the goose for all the gold.
- 등장: farmer greedy [0.4, 0.7]; goose idle [0.6, 0.7]
- 카메라: k1 focus goose 1.2x 1000ms
- 연출:
  - c1: pose farmer greedy
  - c2: move farmer to goose, pose idle
  - c3: emphasise goose react scared
  - c4: pose farmer sad
- 문장 (Int1):
  1. "'Perhaps all the gold is hiding inside her,' he thought." — c1, k1
  2. "So he made a plan to look inside the goose." — c2, c3

## s6 — The farmer finds nothing and has lost his wonderful goose.
- 배경: The farmer finds nothing and has lost his wonderful goose.
- 등장: farmer sad [0.5, 0.7]
- 카메라: k1 zoom-out farmer 1.0x 2000ms
- 연출:
  - c1: pose farmer sad
  - c2: emphasise farmer sad
  - c3: fx sad sound
- 문장 (Int1):
  1. "But he found nothing inside, not one piece of gold." — c1
  2. "Now no golden eggs would ever come again." — c2
  3. "The farmer had lost his wonderful goose forever." — c2, c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the farmer do with the golden egg?' · 선택지: Sell it, Keep it, Give it away · 정답: Sell it · 힌트: He goes to the market.
- i2: tap, after s3 — 'Tap the farmer to see his happy dance.' · 반응: farmer react happy dance
- i3: predict, after s4 — 'Will the farmer be patient?' · 선택지: Yes, No · 정답: No · 힌트: He grows greedy.
- i4: quiz, after s5 — 'What does the farmer find inside the goose?' · 선택지: Gold, Nothing, More eggs · 정답: Nothing · 힌트: The goose is not made of gold.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 명확한 목소리
- 효과음: s2 알 낳는 소리, s3 시장 소리, s6 슬픈 소리

## 일러스트 명세
- 배경 (6장): bg-01 garden; bg-02 nest; bg-03 market; bg-04 home; bg-05 home examining; bg-06 empty home
- 인물 포즈: goose idle, lay-egg, sleep, walk; farmer idle, hold-egg, greedy, sad, walk
- 핵심 사물 (3–5개): golden egg; corn; coins; market stall; nest
- 총 파일 수: 20개 (상한 24개)
