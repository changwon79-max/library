# old-man-planting-a-tree — The Old Man Planting a Tree — 연출 가이드

*교훈: Plant today for those who come after you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- old man — 외형: 주름진 얼굴과 거친 손을 가진 노인 · 포즈: idle, dig, plant, water, point, rest-hand, smile
- young man — 외형: 호기심 어린 눈의 젊은이 · 포즈: idle, walk, watch, ask, understand, smile, nod

## 사물 시트
- fig-tree — 상태: sapling → growing → shade-giving
- spade — 상태: in-hand → resting → idle

## s1 — Planting the tree
- 배경: bg-01
- 등장: old man dig [0.3, 0.7]
- 카메라: k1 zoom-in fig-tree 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter old man from left, pose idle
  - c2: pose old man dig
  - c3: pose old man plant
  - c4: pose old man water
- 문장 (Int1):
  1. "One sunny morning, an old man dug a hole in his garden." — c1, c2
  2. "He planted a small fig tree and pressed the soft earth down." — c3, c4, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s2 — Young man arrives
- 배경: bg-02
- 등장: old man water [0.3, 0.7]; young man walk [0.8, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose old man water
  - c2: enter young man from right, pose walk
  - c3: move young man to [0.6, 0.5], pose watch
- 문장 (Int1):
  1. "A dusty road ran beside the garden." — k1
  2. "A young man came walking along it and stopped." — c2, c3
- Starter 연결: 1→c2
- Easy 연결: 1→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s3 — The question
- 배경: bg-03
- 등장: old man plant [0.3, 0.7]; young man watch [0.6, 0.5]
- 연출:
  - c1: pose young man ask
  - c2: react old man smile
  - c3: emphasise young man ask
- 문장 (Int1):
  1. "'Why are you planting a fig tree, old man?' he asked." — c1
  2. "'You are very old, and the tree will grow slowly.'" — c1, c3
  3. "'You will never taste its sweet fruit.'" — c3, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## s4 — Pointing to big trees
- 배경: bg-02
- 등장: old man point [0.3, 0.7]; young man watch [0.6, 0.5]
- 카메라: k1 zoom-in old man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose old man point
  - c2: react young man watch
  - c3: emphasise old man point
- 문장 (Int1):
  1. "The old man pointed to the big trees by the road." — c1, k1
  2. "'Others planted those trees for me long ago.'" — c1, c3
  3. "'I played in their shade and ate their fruit.'" — c3, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2

## s5 — Resting hand on the tree
- 배경: bg-01
- 등장: old man rest-hand [0.4, 0.7]; young man watch [0.6, 0.5]
- 연출:
  - c1: pose old man rest-hand
  - c2: react young man understand
  - c3: emphasise old man rest-hand
- 문장 (Int1):
  1. "The old man rested his hand on the little tree." — c1
  2. "'So now I plant for the children who come after me.'" — c1, c3, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## s6 — Understanding
- 배경: bg-01
- 등장: old man smile [0.4, 0.7]; young man understand [0.6, 0.5]
- 카메라: k1 zoom-out fig-tree 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose young man understand
  - c2: pose young man smile
  - c3: react old man smile
  - c4: pose young man nod
- 문장 (Int1):
  1. "The warm afternoon sun shone over the quiet garden." — k1
  2. "The young man understood and smiled at the old man." — c1, c2
  3. "'Then I will plant a tree too,' he said." — c4, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→k1 · 2→c1, c2
- Int2 연결: 1→k1 · 2→c1, c2 · 3→c4, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the old man plant for himself or for others?' · 선택지: For himself, For others · 정답: For others · 힌트: He speaks of those who come after.
- i2: quiz, after s6 — 'Why did the old man plant the fig tree?' · 선택지: For his own fruit, For future children, To sell the figs · 정답: For future children · 힌트: He says he plants for children who come after.
- i3: tap, after s1 — 'Tap the old man to see him water the tree.' · 대상: old man · 반응: water react
- i4: tap, after s4 — 'Tap the young man to see him listen.' · 대상: young man · 반응: watch react
- i5: tap, after s6 — 'Tap the fig tree to see it grow.' · 대상: fig-tree · 반응: growing react

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s1 삽질 소리와 물 주는 소리, s6 새소리

## 일러스트 명세
- 배경 (3장): bg-01 sunny garden; bg-02 dusty road with big trees; bg-03 garden edge
- 인물 포즈: old man idle, dig, plant, water, point, rest-hand, smile; young man idle, walk, watch, ask, understand, smile, nod
- 핵심 사물: fig-tree sapling; fig-tree growing; fig-tree shade-giving; spade in-hand; spade resting; spade idle
- 총 파일 수: 23개 (상한 24개)
