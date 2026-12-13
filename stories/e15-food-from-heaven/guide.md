# food-from-heaven — Food from Heaven — 연출 가이드

*교훈: God gives us what we need each day. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- moses — 외형: 지팡이를 든 지도자 남자 · 포즈: idle, speak, listen
- crowd — 외형: 천막 앞 이스라엘 백성 무리 · 포즈: idle, gather, thank
- child — 외형: 바구니를 든 작은 아이 · 포즈: idle, gather, smile

## 사물 시트
- manna — 상태: scattered → gathered
- quail — 상태: landed
- basket — 상태: empty → full

## s1 — Hungry in the desert
- 배경: bg-01
- 등장: crowd idle [0.55, 0.8]; moses listen [0.35, 0.75]
- 카메라: k1 zoom-in crowd 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose crowd idle
  - c2: idle moses listen
  - c3: fx hot wind blows
- 문장 (Int1):
  1. "God's people walked through the hot, empty desert." — c1, c3, k1
  2. "Soon their food was gone, and they felt hungry." — c1
  3. "They cried to Moses, 'We need food to eat!'" — c1, c2
- Starter 연결: 1→c1, k1 · 2→c1, c2
- Easy 연결: 1→c1, c3, k1 · 2→c1, c2
- Int2 연결: 1→c1, c3, k1 · 2→c1 · 3→c1, c2

## s2 — God promises bread
- 배경: bg-01
- 등장: moses listen [0.5, 0.75]
- 카메라: k1 zoom-in moses 1.0x → 1.3x 1500ms
- 연출:
  - c1: idle moses listen
  - c2: fx warm light from above
  - c3: react moses speak
- 문장 (Int1):
  1. "God told Moses, 'I have heard my people crying.'" — c1, c2
  2. "'I will rain down bread from heaven for them.'" — c3, k1
  3. "'Everyone will gather enough food for each day.'" — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3

## s3 — Quail in the evening
- 배경: bg-01
- 등장: crowd idle [0.5, 0.8]; quail landed [0.7, 0.85]
- 카메라: k1 zoom-out crowd 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter quail from top
  - c2: pose crowd gather
  - c3: fx soft fluttering wings
- 문장 (Int1):
  1. "That evening, many quail flew into the camp." — c1, c3
  2. "The birds landed all around the people's tents." — c1
  3. "Everyone ate meat that night and felt full." — c2, k1
- Starter 연결: 1→c1, c3 · 2→c2, k1
- Easy 연결: 1→c1, c3 · 2→c2, k1
- Int2 연결: 1→c1, c3 · 2→c1 · 3→c2, k1

## s4 — Manna in the morning
- 배경: bg-02
- 등장: child idle [0.4, 0.78]; manna scattered [0.65, 0.85]
- 카메라: k1 zoom-in manna 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter manna from fade
  - c2: pose child idle
  - c3: emphasise manna scattered
- 문장 (Int1):
  1. "In the morning, dew lay all over the ground." — c1
  2. "When the dew dried, white manna appeared everywhere." — c1, c3
  3. "It was thin and sweet, like wafers with honey." — c2, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2, k1

## s5 — Gathering enough
- 배경: bg-02
- 등장: crowd gather [0.45, 0.8]; child gather [0.65, 0.78]; basket full [0.72, 0.85]; manna scattered [0.12, 0.8]
- 카메라: k1 zoom-in crowd 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose crowd gather
  - c2: pose child gather
  - c3: emphasise basket full
  - c4: enter manna from fade
- 문장 (Int1):
  1. "Each morning, families gathered manna into their baskets." — c1, c2, c4, k1
  2. "God always gave enough for every single person." — c3
  3. "Before the rest day, they gathered twice as much." — c1, c3
- Starter 연결: 1→c1, c2, c4, k1 · 2→c3
- Easy 연결: 1→c1, c2, c4, k1 · 2→c3
- Int2 연결: 1→c1, c2, c4, k1 · 2→c3 · 3→c1, c3

## s6 — Trusting God daily
- 배경: bg-01
- 등장: crowd thank [0.5, 0.8]; moses speak [0.3, 0.75]; child smile [0.7, 0.78]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose crowd thank
  - c2: pose moses speak
  - c3: react child smile
- 문장 (Int1):
  1. "Day after day, God fed his people in the desert." — c1
  2. "They learned to trust him for each new morning." — c3, k1
  3. "God gives us what we need each day." — c2
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c3, k1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What food will God send?' · 선택지: Manna from heaven / Fish from the sea · 정답: Manna from heaven · 힌트: God promised bread from heaven.
- i2: tap, after s3 — 'Tap the quail.' · 대상: quail · 반응: landed react
- i3: tap, after s5 — 'Tap the full basket.' · 대상: basket · 반응: full react
- i4: quiz, after s6 — 'What was the white food called?' · 선택지: Manna / Rice · 정답: Manna · 힌트: It tasted sweet like honey.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 메추라기 날갯짓 소리, s4 아침 새소리

## 일러스트 명세
- 배경 (2장): bg-01 사막의 빈 캠프 자리; bg-02 이슬 내린 사막 땅
- 인물 포즈: moses idle, speak, listen; crowd idle, gather, thank; child idle, gather, smile
- 핵심 사물: manna scattered; manna gathered; quail landed; basket empty; basket full
- 총 파일 수: 16개 (상한 24개)
