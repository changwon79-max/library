# mustard-seed — The Mustard Seed — 연출 가이드

*교훈: Small faith can grow big with God. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리의 남자, 단순한 옷 · 포즈: idle, teach, smile
- man — 외형: 정원 일을 하는 남자 · 포즈: plant, water, watch
- bird — 외형: 작은 새 · 포즈: fly, rest, nest

## 사물 시트
- mustard-seed — 상태: tiny → planted
- mustard-plant — 상태: sprout → growing → big

## s1 — A tiny mustard seed
- 배경: bg-01
- 등장: jesus teach [0.4, 0.75]; mustard-seed tiny [0.6, 0.65]
- 카메라: k1 zoom-in mustard-seed 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose jesus teach
  - c2: emphasise mustard-seed tiny
  - c3: fx quiet wonder
- 문장 (Int1):
  1. "Jesus told his friends about God's kingdom." — c1
  2. "'It is like a mustard seed,' he said." — c2
  3. "'It is the smallest of all seeds.'" — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — Planted and watered
- 배경: bg-02
- 등장: man plant [0.45, 0.75]; mustard-seed planted [0.6, 0.85]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter man from left, pose plant
  - c2: emphasise mustard-seed planted
  - c3: pose man water
  - c4: pose man watch
- 문장 (Int1):
  1. "A man took the seed and planted it." — c1
  2. "He covered it gently with soft soil." — c2, k1
  3. "Then he watered it and waited patiently." — c4
- Starter 연결: 1→c1, k1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c4

## s3 — A sprout appears
- 배경: bg-02
- 등장: mustard-plant sprout [0.5, 0.8]
- 카메라: k1 zoom-in mustard-plant 1.0x → 1.2x 1500ms
- 연출:
  - c1: emphasise mustard-plant sprout
  - c2: fx soft rain and sunshine
  - c3: emphasise mustard-plant growing
- 문장 (Int1):
  1. "Soon a tiny green sprout pushed up." — c1
  2. "Leaves opened in the warm sunshine." — c2
  3. "The little plant grew taller every day." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Bigger than the rest
- 배경: bg-03
- 등장: mustard-plant big [0.5, 0.65]; man watch [0.25, 0.8]
- 카메라: k1 zoom-out mustard-plant 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise mustard-plant growing
  - c2: emphasise mustard-plant big
  - c3: pose man watch
- 문장 (Int1):
  1. "It grew bigger than all the garden plants." — c1
  2. "Its branches spread wide like a tree." — c2
  3. "People were amazed at its size." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — Birds find a home
- 배경: bg-03
- 등장: mustard-plant big [0.5, 0.65]; bird rest [0.6, 0.45]
- 카메라: k1 zoom-in bird 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter bird from top, pose fly
  - c2: pose bird rest
  - c3: pose bird nest
- 문장 (Int1):
  1. "Birds came and rested in its branches." — c1, k1
  2. "They built their nests in the shade." — c2
  3. "The big plant gave them a home." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Small faith grows
- 배경: bg-01
- 등장: jesus smile [0.4, 0.75]; mustard-plant big [0.7, 0.65]; mustard-seed tiny [0.12, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus teach
  - c2: pose jesus smile
  - c3: emphasise mustard-plant big
  - c4: enter mustard-seed from fade
- 문장 (Int1):
  1. "'Small beginnings can grow big,' said Jesus." — c1
  2. "'Trust God, and your faith will grow.'" — c2, k1
  3. "Like the seed, keep growing every day." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the tiny seed.' · 대상: mustard-seed · 반응: tiny react
- i2: predict, after s2 — 'What will happen to the seed?' · 선택지: it will grow big / it will stay tiny · 정답: it will grow big · 힌트: Jesus said something wonderful will happen.
- i3: tap, after s5 — 'Tap the bird.' · 대상: bird · 반응: rest react
- i4: quiz, after s6 — 'How big was the seed at first?' · 선택지: the smallest / the biggest · 정답: the smallest · 힌트: Think about the beginning.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 부드러운 비 소리, s5 새소리

## 일러스트 명세
- 배경 (3장): bg-01 사람들이 모이는 빈 장소; bg-02 정원의 빈 흙; bg-03 큰 식물이 있는 정원
- 인물 포즈: jesus idle, teach, smile; man plant, water, watch; bird fly, rest, nest
- 핵심 사물: mustard-seed tiny; mustard-seed planted; mustard-plant sprout; mustard-plant growing; mustard-plant big
- 총 파일 수: 17개 (상한 24개)
