# market-day — The Market Day — 연출 가이드

*교훈: Count carefully, and customers trust you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, pick-tomatoes, pack-basket, smile, ride-boda, arrange-tomatoes
- Apio — 외형: 엄마 · 포즈: idle, speak, ride-boda, spread-mat
- Simba — 외형: 개 · 포즈: idle, wag
- Jajja — 외형: 할머니 · 포즈: idle
- Driver — 외형: 보다 보다 운전자 · 포즈: idle, speak
- Customer — 외형: 손님 · 포즈: buy, smile

## 사물 시트
- basket — 상태: empty → packed → on-boda → at-stall
- tomatoes — 상태: on-vine → in-basket → on-mat
- mat — 상태: folded → spread
- money — 상태: none → counted

## s1 — Picking tomatoes
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Apio idle [0.7, 0.7]
- 카메라: k1 zoom-in basket 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Apio from right, pose idle
  - c3: pose Akello pick-tomatoes
  - c5: pose Apio speak
  - c6: pose Akello pack-basket
  - c7: pose Akello smile
- 문장 (Int1):
  1. "Early in the morning, Akello helped her mum Apio pick red tomatoes." — c1, c2, c3
  2. "'We must pack the big basket, Akello,' said Apio." — c5
  3. "Akello packed the basket and smiled at her mum." — c6, c7
- Starter 연결: 1→c1, c2 · 2→c6
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c6
- Int2 연결: 1→c1, c2, c3 · 2→c5, c6 · 3→c6, c7

## s2 — Riding to market
- 배경: bg-02
- 등장: Akello ride-boda [0.3, 0.6]; Apio ride-boda [0.5, 0.6]; Driver idle [0.7, 0.5]; basket on-boda [0.4, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose ride-boda
  - c2: enter Apio from left, pose ride-boda
  - c3: enter Driver from left, pose idle
  - c4: pose Driver speak
  - c5: emphasise basket on-boda
- 문장 (Int1):
  1. "They rode a boda boda to the market in Soroti." — c1, c2, c3
  2. "The basket sat between them on the boda boda." — c5
  3. "'Hold on tight!' called the driver." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, c3 · 2→c5
- Int2 연결: 1→c1, c2, c3 · 2→c5 · 3→c4

## s3 — Setting up the stall
- 배경: bg-03
- 등장: Akello idle [0.3, 0.7]; Apio idle [0.7, 0.7]; mat folded [0.5, 0.5]; tomatoes in-basket [0.4, 0.6]; basket at-stall [0.6, 0.6]
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Apio from right, pose idle
  - c3: pose mat spread
  - c4: pose Apio spread-mat
  - c5: move tomatoes to [0.5, 0.5], pose on-mat
  - c6: pose Akello arrange-tomatoes
- 문장 (Int1):
  1. "At the market, they put a clean mat on the stall." — c1, c2, c3
  2. "Akello placed the tomatoes on the mat in neat rows." — c5, c6
- Starter 연결: 1→c1, c2 · 2→c5, c6
- Easy 연결: 1→c1, c2, c3 · 2→c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c5, c6

## s4 — Customer counts change
- 배경: bg-03
- 등장: Akello idle [0.3, 0.6]; Apio idle [0.5, 0.6]; Customer buy [0.7, 0.6]
- 카메라: k1 zoom-in Customer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Customer from right, pose buy
  - c2: pose Akello idle
  - c3: pose Akello smile
  - c4: react Customer smile
- 문장 (Int1):
  1. "A customer bought two bags of tomatoes and paid with a big note." — c1, k1
  2. "Akello counted the change carefully, coin by coin." — c2
  3. "'Here is your change, madam,' said Akello." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s5 — More customers arrive
- 배경: bg-03
- 등장: Customer smile [0.3, 0.6]; Akello smile [0.5, 0.6]; Apio speak [0.7, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Customer smile
  - c2: pose Akello smile
  - c3: pose Apio speak
- 문장 (Int1):
  1. "The happy customer told her friends about Akello." — c1, k1
  2. "More people came to buy tomatoes from their stall." — c2
  3. "'Everyone says your tomatoes are sweet,' a man said." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3
## s6 — Sunset and homecoming
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Apio idle [0.5, 0.7]; Jajja idle [0.7, 0.6]; Simba idle [0.4, 0.8]
- 카메라: k1 zoom-in money 1.0x → 1.3x 1500ms; k2 pan right 0.4
- 연출:
  - c1: pose Akello idle
  - c2: pose Apio idle
  - c3: pose money counted
  - c4: emphasise Akello smile
  - c5: fx clap sound
  - c6: move Akello to [0.2, 0.7], pose smile
  - c8: enter Jajja from right, pose idle
  - c10: enter Simba from bottom, pose wag
- 문장 (Int1):
  1. "At sunset, Apio and Akello counted the money." — c1, c3, k1
  2. "'We sold everything!' said Akello happily." — c4, c5
  3. "They travelled home to tell Jajja, and Simba wagged his tail." — c6, c8, c10
- Starter 연결: 1→c1, c3 · 2→c6
- Easy 연결: 1→c1, c3, k1 · 2→c4, c5 · 3→c6, c8, c10
- Int2 연결: 1→c1, c2, k1 · 2→c4, c5 · 3→c6, c8, k2 · 4→c10

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Akello to see her pack the basket.' · 대상: Akello · 반응: pack-basket react
- i2: predict, after s3 — 'Will Akello count the change correctly?' · 선택지: Yes, No · 정답: Yes · 힌트: She counts carefully every coin.
- i3: quiz, after s5 — 'How many bags of tomatoes did the customer buy?' · 선택지: One, Two, Three · 정답: Two · 힌트: The customer bought two bags.
- i4: tap, after s6 — 'Tap Simba to see him wag his tail.' · 대상: Simba · 반응: wag react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 보다 보다 엔진 소리, s4 동전 세는 소리, s6 심바 꼬리 흔드는 소리

## 일러스트 명세
- 배경 (3장): bg-01 home garden; bg-02 dusty road to Soroti; bg-03 market stall
- 인물 포즈: Akello idle, pick-tomatoes, pack-basket, smile, ride-boda, arrange-tomatoes; Apio idle, speak, ride-boda, spread-mat; Simba idle, wag; Jajja idle; Driver idle, speak; Customer buy, smile
- 핵심 사물: basket on-boda; mat spread; tomatoes on-mat; money counted
- 총 파일 수: 24개 (상한 24개)