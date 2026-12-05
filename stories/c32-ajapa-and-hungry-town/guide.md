# ajapa-and-hungry-town — Ajapa and the Hungry Town — 연출 가이드

*교훈: Keep the rules, and blessings come; break them, and you lose. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Ajapa — 외형: 작은 거북이 · 포즈: idle, walk, carry, speak, shout, sad
- people — 외형: 굶주린 마을 사람들 · 포즈: hungry, cheer, beg, ask

## 사물 시트
- golden-tree — 상태: glowing → speaking → vanished
- golden-fruit — 상태: on-tree → carried → eaten

## s1 — The dry season
- 배경: bg-01
- 등장: people hungry [0.3, 0.7]; people hungry [0.7, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter people from left, pose hungry
  - c2: enter people from right, pose hungry
  - c3: fx dry wind sound
- 문장 (Int1):
  1. "The long dry season came to the town." — c1, c2, k1
  2. "No rain fell, the market stood empty and everyone was hungry." — c1, c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s2 — Ajapa enters the forest
- 배경: bg-02
- 등장: Ajapa walk [0.2, 0.7]
- 카메라: k1 pan right 0.5
- 연출:
  - c1: enter Ajapa from left, pose walk
  - c2: move Ajapa to [0.6, 0.7], pose walk
  - c3: pose Ajapa speak
- 문장 (Int1):
  1. "Ajapa the tortoise walked into the forest." — c1, c2, k1
  2. "'I must find food for my town,' he said." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3

## s3 — The golden tree
- 배경: bg-03
- 등장: Ajapa idle [0.3, 0.6]; golden-tree glowing [0.7, 0.5]
- 카메라: k1 zoom-in golden-tree 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Ajapa from left, pose idle
  - c2: emphasise golden-tree glowing
  - c3: pose golden-tree speaking
  - c4: pose Ajapa speak
- 문장 (Int1):
  1. "Deep in the forest he found a golden tree." — c1, c2, k1
  2. "'Take my fruit,' said the tree, 'but keep one rule.'" — c3, c4
  3. "'Never tell anyone where it comes from.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3 · 4→c4

## s4 — Feeding the town
- 배경: bg-01
- 등장: Ajapa carry [0.3, 0.7]; people cheer [0.5, 0.6]; people cheer [0.7, 0.6]
- 카메라: k1 zoom-out people 1.3x → 1.0x 2000ms
- 연출:
  - c1: move Ajapa to [0.5, 0.7], pose carry
  - c2: react people cheer
  - c3: pose people cheer
  - c4: fx cooking sound
- 문장 (Int1):
  1. "Ajapa carried the fruit home." — c1
  2. "He fed the hungry town, and the people smiled again." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1

## s5 — The curious people
- 배경: bg-01
- 등장: Ajapa idle [0.4, 0.6]; people ask [0.6, 0.6]; people ask [0.8, 0.6]
- 카메라: k1 focus Ajapa 1.2x 1200ms
- 연출:
  - c1: pose Ajapa idle
  - c2: react people ask
  - c3: pose Ajapa speak
  - c4: pose people beg
- 문장 (Int1):
  1. "'Where does the food come from?' the curious people asked every day." — c2, c4
  2. "Ajapa said nothing, but the question never stopped." — c1, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c2 · 2→c4
- Int2 연결: 1→c2 · 2→c4 · 3→c1, c3, k1

## s6 — The tree is gone
- 배경: bg-03
- 등장: Ajapa shout [0.5, 0.6]; golden-tree vanished [0.5, 0.5]
- 카메라: k1 zoom-out golden-tree 1.3x → 1.0x 2500ms
- 연출:
  - c1: move Ajapa to [0.5, 0.6], pose shout
  - c2: emphasise golden-tree vanished
  - c3: pose Ajapa sad
  - c4: fx sad wind sound
- 문장 (Int1):
  1. "'It is my golden tree!' Ajapa cried at last." — c1
  2. "When he went back, the tree was gone." — c2, k1
  3. "Keep the rules, and blessings come; break them, and you lose." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1 · 4→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Ajapa keep the tree's secret?' · 선택지: Yes, No · 정답: No · 힌트: The people ask every day.
- i2: quiz, after s5 — 'What was the tree's one rule?' · 선택지: Never tell where the food comes from, Share the fruit, Plant more trees · 정답: Never tell where the food comes from · 힌트: The tree spoke in the forest.
- i3: tap, after s4 — 'Tap the people to hear them cheer.' · 대상: people · 반응: cheer react
- i4: tap, after s6 — 'Tap Ajapa to see him sad.' · 대상: Ajapa · 반응: sad react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 조용한 목소리
- 효과음: s1 마른 바람 소리, s4 요리 소리, s6 슬픈 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 empty town market; bg-02 forest path; bg-03 deep forest clearing
- 인물 포즈: Ajapa idle, walk, carry, speak, shout, sad; people hungry, cheer, beg, ask
- 핵심 사물: golden-tree glowing; golden-tree speaking; golden-tree vanished; golden-fruit on-tree; golden-fruit carried; golden-fruit eaten
- 총 파일 수: 19개 (상한 24개)
