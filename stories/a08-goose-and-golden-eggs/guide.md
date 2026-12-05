# goose-and-golden-eggs — The Goose and the Golden Eggs — 연출 가이드

*교훈: Greed can make you lose everything. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- goose — 외형: 흰색 거위 · 포즈: idle, lay-egg, sleep, scared
- farmer — 외형: 소박한 옷차림의 농부 · 포즈: idle, hold-egg, greedy, sad, walk, happy

## 사물 시트
- golden-egg — 상태: laid → held → sold
- coin — 상태: paid → carried

## s1 — The goose arrives
- 배경: bg-01
- 등장: farmer idle [0.3, 0.7]; goose idle [0.6, 0.7]
- 카메라: k1 zoom-in goose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter farmer from left, pose idle
  - c2: enter goose from right, pose idle
  - c3: move farmer to [0.5, 0.7], pose idle
  - c4: pose goose sleep
  - c5: fx warm light
- 문장 (Int1):
  1. "One morning a farmer found a white goose in his garden." — c1, c2, k1
  2. "'What a lovely goose,' he said, and took her home." — c3
  3. "He gave her corn and a warm place to sleep." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s2 — The golden egg
- 배경: bg-02
- 등장: goose lay-egg [0.4, 0.7]; farmer hold-egg [0.6, 0.7]
- 카메라: k1 focus farmer 1.2x 1000ms
- 연출:
  - c1: pose goose lay-egg
  - c2: pose golden-egg laid
  - c3: enter farmer from left, pose idle
  - c4: pose farmer hold-egg
  - c5: pose golden-egg held
  - c6: pose farmer happy
- 문장 (Int1):
  1. "The next morning the farmer found a shiny golden egg." — c1, c2, c3
  2. "'A golden egg!' he shouted with joy." — c6, k1
  3. "He held it up to the morning light." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c6
- Easy 연결: 1→c1, c2 · 2→c6, k1
- Int2 연결: 1→c1, c3 · 2→c6 · 3→c4, c5

## s3 — Market day
- 배경: bg-03
- 등장: farmer walk [0.5, 0.7]
- 연출:
  - c1: enter farmer from left, pose walk
  - c2: move golden-egg to [0.8, 0.7], pose sold
  - c3: pose coin paid
  - c4: pose farmer happy
  - c5: move farmer to [0.7, 0.7], pose walk
  - c6: move coin to [0.6, 0.8], pose carried
- 문장 (Int1):
  1. "He sold the egg at the busy market for many coins." — c1, c2, c3
  2. "'I feel rich!' he laughed on the way home." — c4, c5, c6
- Starter 연결: 1→c2, c3 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4, c5
- Int2 연결: 1→c2, c3 · 2→c4 · 3→c5, c6

## s4 — One egg a day
- 배경: bg-02
- 등장: goose lay-egg [0.4, 0.7]; farmer greedy [0.6, 0.7]
- 카메라: k1 zoom-in farmer 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose goose lay-egg
  - c2: pose golden-egg laid
  - c3: pose farmer greedy
  - c4: emphasise farmer greedy
- 문장 (Int1):
  1. "Each day the goose laid one more golden egg." — c1, c2
  2. "But the farmer grew greedy and wanted more gold." — c3, k1
  3. "'Why only one egg each day?' he grumbled." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, k1

## s5 — The dark plan
- 배경: bg-02
- 등장: farmer greedy [0.4, 0.7]; goose scared [0.6, 0.7]
- 카메라: k1 focus goose 1.2x 1000ms
- 연출:
  - c1: pose farmer greedy
  - c2: move farmer to [0.55, 0.7], pose greedy
  - c3: react goose scared
  - c4: fx barn light dims and the scene fades to dark
- 문장 (Int1):
  1. "'Perhaps all the gold is hiding inside her,' he thought." — c1, k1
  2. "So he made a plan to look inside the goose." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s6 — Nothing left
- 배경: bg-02
- 등장: farmer sad [0.5, 0.7]; goose idle [0.6, 0.7]
- 카메라: k1 zoom-out farmer 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose farmer sad
  - c2: exit goose to fade
  - c3: fx soft sad sound
- 문장 (Int1):
  1. "But he found nothing inside, not one piece of gold." — c1
  2. "Now no golden eggs would ever come again." — c1, c3
  3. "The farmer had lost his wonderful goose forever." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c1 · 3→c2, k1
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the farmer do with the golden egg?' · 선택지: Sell it, Keep it, Give it away · 정답: Sell it · 힌트: He goes to the market.
- i2: tap, after s3 — 'Tap the farmer to see his happy dance.' · 대상: farmer · 반응: happy react
- i3: tap, after s4 — 'Tap the farmer to see his greedy look.' · 대상: farmer · 반응: greedy react
- i4: quiz, after s6 — 'What did the farmer find inside the goose?' · 선택지: Gold, Nothing, More eggs · 정답: Nothing · 힌트: The goose is not made of gold.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 명확한 목소리
- 효과음: s2 알 낳는 소리, s3 시장 소리, s6 슬픈 소리

## 일러스트 명세
- 배경 (3장): bg-01 sunny garden; bg-02 warm little barn; bg-03 busy market
- 인물 포즈: goose idle, lay-egg, sleep, scared; farmer idle, hold-egg, greedy, sad, walk, happy
- 핵심 사물: golden-egg laid; golden-egg held; golden-egg sold; coin paid; coin carried
- 총 파일 수: 18개 (상한 24개)
