# leuk-and-bouki — Leuk the Hare and Bouki the Hyena — 연출 가이드

*교훈: Thinking can be faster than running. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Leuk — 외형: 갈색 털과 긴 귀를 가진 토끼 · 포즈: idle, sit, think, hop, hold, cheer
- Bouki — 외형: 점박이 무늬의 하이에나 · 포즈: idle, run, laugh, tired
- king — 외형: 왕관을 쓴 사자 왕 · 포즈: idle, announce
- lion — 외형: 황금 갈기의 수사자 · 포즈: idle, drink
## 사물 시트
- golden-bracelet — 상태: lost → found → presented

## s1 — The announcement
- 배경: bg-01
- 등장: king announce [0.5, 0.4]; Bouki laugh [0.7, 0.6]; Leuk idle [0.3, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter king from left, pose announce
  - c3: enter Bouki from right, pose laugh
  - c4: enter Leuk from left, pose idle
  - c5: emphasise king announce
- 문장 (Int1):
  1. "One day the king called every animal to his palace." — c1
  2. "'The lion has lost his golden bracelet,' he said." — c5, k1
  3. "'Whoever finds it will win a fine prize!'" — c5
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c1 · 2→c5
- Int2 연결: 1→c1 · 2→c5, k1 · 3→c5

## s2 — The search begins
- 배경: bg-02
- 등장: Bouki run [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move Bouki to [0.8, 0.7], pose run
  - c3: pose Bouki laugh
- 문장 (Int1):
  1. "All the animals dashed off across the hot savannah." — c1, k1
  2. "Bouki the hyena ran fastest of all." — c1
  3. "'You are too slow, Leuk!' Bouki shouted with a laugh." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c3

## s3 — Leuk thinks
- 배경: bg-03
- 등장: Leuk sit [0.4, 0.6]; Bouki run [0.8, 0.5]
- 연출:
  - c1: enter Leuk from left, pose sit
  - c2: pose Leuk think
  - c3: move Bouki to [0.9, 0.5], pose run
  - c4: pose Bouki laugh
  - c5: pose Leuk think
- 문장 (Int1):
  1. "But Leuk the hare sat quietly under a shady tree." — c1, c2
  2. "'I will think first,' he said, 'and run later.'" — c2, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4 · 4→c2, c5

## s4 — Leuk remembers
- 배경: bg-03
- 등장: Leuk think [0.5, 0.6]
- 연출:
  - c1: pose Leuk think
  - c2: emphasise Leuk think
  - c3: fx thought bubble river
- 문장 (Int1):
  1. "Leuk thought hard about the lion and his habits." — c1
  2. "The lion loved to drink at the river each morning." — c2
  3. "'Perhaps the bracelet slipped off there,' Leuk said." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2

## s5 — The discovery
- 배경: bg-04
- 등장: Leuk hop [0.2, 0.7]; golden-bracelet found [0.5, 0.7]
- 카메라: k1 zoom-in golden-bracelet 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter Leuk from left, pose hop
  - c2: move Leuk to [0.5, 0.7], pose think
  - c3: pose Leuk hold
  - c4: enter golden-bracelet from fade, pose found
  - c5: emphasise golden-bracelet found
- 문장 (Int1):
  1. "So Leuk hopped to the wide, brown river." — c1, c2
  2. "He searched the wet bank carefully, sniffing the mud." — c2
  3. "Something shiny sparkled there — the lion's golden bracelet!" — c3, c4, k1
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c2 · 3→c3, c4, k1
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3, c4 · 4→c5, k1

## s6 — The prize
- 배경: bg-01
- 등장: king idle [0.5, 0.4]; Leuk hold [0.3, 0.6]; Bouki tired [0.7, 0.6]; golden-bracelet presented [0.5, 0.5]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter king from left, pose idle
  - c3: enter Leuk from left, pose hold
  - c4: move Leuk to [0.5, 0.5], pose hold
  - c5: pose king announce
  - c6: enter Bouki from right, pose tired
  - c8: emphasise golden-bracelet presented
- 문장 (Int1):
  1. "Leuk carried the bracelet back to the palace." — c3, c4, c8
  2. "'Here is the golden bracelet, Your Majesty,' he said." — c4, c8
  3. "The king smiled, and Bouki could only stare." — c5, c6, k1
- Starter 연결: 1→c3, c4 · 2→c5
- Easy 연결: 1→c3, c4, c8 · 2→c5, c6
- Int2 연결: 1→c3, c4, c8 · 2→c6 · 3→c5, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Where will Leuk find the golden bracelet?' · 선택지: By the river, At the palace, Under the tree · 정답: By the river · 힌트: Leuk remembers the lion drinks at the river.
- i2: quiz, after s6 — 'What did the king declare at the end?' · 선택지: Thinking can be faster than running, Running wins the prize, The lion is the king · 정답: Thinking can be faster than running · 힌트: The moral of the story.
- i3: tap, after s2 — 'Tap Bouki to see her run.' · 대상: Bouki · 반응: run react
- i4: tap, after s6 — 'Tap Leuk to celebrate.' · 대상: Leuk · 반응: cheer react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s3 바람 소리, s5 물 소리, s6 환호 소리

## 일러스트 명세
- 배경 (4장): bg-01 palace courtyard; bg-02 savannah plain; bg-03 shady tree; bg-04 river bank
- 인물 포즈: Leuk idle, sit, think, hop, hold, cheer; Bouki idle, run, laugh, tired; king idle, announce; lion idle, drink
- 핵심 사물: golden-bracelet lost; golden-bracelet found; golden-bracelet presented
- 총 파일 수: 21개 (상한 24개)