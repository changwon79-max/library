# sell-dear-dont-sell-cheap — Sell Dear, Don't Sell Cheap — 연출 가이드

*교훈: One wise word can bring great blessing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- husband — 외형: 평범한 옷을 입은 남자 · 포즈: idle, walk-carry, select, speak, count-money, happy, listen
- wife — 외형: 평범한 옷을 입은 여자 · 포즈: idle, speak, greet, smile
- villagers — 외형: 시장 사람들 무리 · 포즈: idle, listen, pay

## 사물 시트
- basket — 상태: full → empty
- purse — 상태: empty → full
- mangoes — 상태: displayed → sold

## s1 — Wise Advice
- 배경: bg-01
- 등장: wife idle [0.3, 0.6]; husband idle [0.7, 0.6]
- 카메라: k1 zoom-in wife 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wife from left, pose idle
  - c2: enter husband from right, pose idle
  - c3: pose wife speak
  - c4: pose husband listen
- 문장 (Int1):
  1. "The wife gave her husband very clear advice." — c1, c2
  2. "She said 'Sell dear, don't sell cheap' today." — c3, k1
  3. "He listened carefully and promised to remember her words." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s2 — Road to Market
- 배경: bg-02
- 등장: husband walk-carry [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter husband from left, pose walk-carry
  - c2: pose husband walk-carry
- 문장 (Int1):
  1. "The husband began his walk to market." — c1, k1
  2. "He carried a basket of ripe fruit." — c2
  3. "The dusty road stretched far ahead." — c1, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1, k1

## s3 — Market Mangoes
- 배경: bg-03
- 등장: husband idle [0.3, 0.6]; villagers idle [0.7, 0.5]
- 카메라: k1 zoom-in mangoes 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter husband from left, pose idle
  - c2: pose husband select
  - c3: emphasise mangoes displayed
- 문장 (Int1):
  1. "He saw many bright goods on stalls." — c1, c2
  2. "The mangoes looked fresh and sweet." — c3, k1
  3. "He chose the best mangoes with care." — c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c2, c3

## s4 — High Price
- 배경: bg-03
- 등장: husband speak [0.4, 0.6]; villagers listen [0.7, 0.5]
- 카메라: k1 focus husband 1.2x 1200ms
- 연출:
  - c1: pose husband speak
  - c2: pose husband speak
  - c3: react villagers listen
- 문장 (Int1):
  1. "He set a high price for mangoes." — c1
  2. "He remembered his wife's wise words." — c2
  3. "'They are dear,' he said, 'but they are very good.'" — c1, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c1, k1

## s5 — Sold Out
- 배경: bg-03
- 등장: husband count-money [0.4, 0.6]; villagers pay [0.7, 0.5]
- 카메라: k1 zoom-out husband 1.3x → 1.0x 2000ms
- 연출:
  - c1: react villagers pay
  - c2: pose husband count-money
  - c3: emphasise basket empty
  - c4: emphasise purse full
- 문장 (Int1):
  1. "Buyers paid the high price gladly." — c1
  2. "Soon the basket was empty." — c3
  3. "The husband had sold every mango before noon." — c2, c4, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c3 · 3→c2, c4, k1

## s6 — Homecoming
- 배경: bg-01
- 등장: husband happy [0.3, 0.6]; wife greet [0.7, 0.6]
- 연출:
  - c1: enter husband from left, pose happy
  - c2: enter wife from right, pose greet
  - c3: pose husband speak
  - c4: pose wife smile
- 문장 (Int1):
  1. "He returned home with a full purse." — c1
  2. "The happy wife smiled and praised him warmly." — c2, c4
  3. "'Your words were wise,' he said, and they both smiled." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the husband remember his wife''s advice at the market?' · 선택지: Yes, No · 정답: Yes · 힌트: He promised to remember her words.
- i2: tap, after s3 — 'Tap the mangoes to see them glow.' · 대상: mangoes · 반응: displayed react
- i3: tap, after s5 — 'Tap the purse to see it fill.' · 대상: purse · 반응: full react
- i4: quiz, after s6 — 'What did the wife say before the husband left?' · 선택지: 'Sell dear, don''t sell cheap', 'Walk fast, sell fast' · 정답: 'Sell dear, don''t sell cheap' · 힌트: The wise word brought great blessing.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s2 발자국 소리, s3 시장 소음, s5 동전 소리, s6 기쁜 재회 음악

## 일러스트 명세
- 배경 (3장): bg-01 home interior; bg-02 dusty road; bg-03 market stalls
- 인물 포즈: husband idle, walk-carry, select, speak, count-money, happy, listen; wife idle, speak, greet, smile; villagers idle, listen, pay
- 핵심 사물: basket full; basket empty; purse empty; purse full; mangoes displayed; mangoes sold
- 총 파일 수: 23개 (상한 24개)
