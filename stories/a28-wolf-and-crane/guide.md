# wolf-and-crane — The Wolf and the Crane — 연출 가이드

*교훈: Expect no reward for serving the wicked. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wolf — 외형: 회색 털과 날카로운 이빨을 가진 늑대 · 포즈: idle, eat, choke, beg, laugh, angry
- crane — 외형: 긴 부리와 다리를 가진 흰 두루미 · 포즈: idle, stand, help, pull, ask, fly

## 사물 시트
- bone — 상태: stuck → removed

## s1 — The supper
- 배경: bg-01
- 등장: wolf eat [0.5, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose eat
  - c2: pose wolf eat
  - c3: fx eating sounds
- 문장 (Int1):
  1. "A hungry wolf ate his supper very fast in the dark forest." — c1, k1
  2. "'Delicious!' he cried with a full mouth." — c2
  3. "He wanted more meat at once." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s2 — Bone stuck
- 배경: bg-01
- 등장: wolf choke [0.5, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose wolf choke
  - c2: emphasise wolf choke
  - c3: fx choking sound
- 문장 (Int1):
  1. "Suddenly a sharp bone stuck in his throat." — c1, k1
  2. "He held his neck with both paws and cried." — c2
  3. "'I cannot eat or drink!'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s3 — Crane appears
- 배경: bg-02
- 등장: wolf beg [0.3, 0.7]; crane stand [0.7, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter crane from right, pose stand
  - c2: pose wolf beg
  - c3: move crane to [0.5, 0.6], pose stand
- 문장 (Int1):
  1. "A crane stood quietly near the trees." — c1, k1
  2. "'Please help me,' begged the wolf." — c2
  3. "'Pull out the bone and I will pay you well.'" — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s4 — Bone removed
- 배경: bg-02
- 등장: wolf choke [0.4, 0.6]; crane help [0.6, 0.6]
- 카메라: k1 zoom-in crane 1.0x → 1.3x 1500ms
- 연출:
  - c1: move crane to [0.5, 0.6], pose help
  - c2: pose crane pull
  - c3: pose wolf idle
  - c4: fx bone removed sound
- 문장 (Int1):
  1. "The kind crane put her long beak deep into his throat." — c1, k1
  2. "Carefully, she pulled the bone out." — c2, c4
  3. "The wolf felt much better." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c4
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3 · 4→c3

## s5 — Reward asked
- 배경: bg-02
- 등장: crane ask [0.5, 0.6]; wolf laugh [0.5, 0.7]
- 카메라: k1 focus crane 1.2x 1200ms
- 연출:
  - c1: pose crane ask
  - c2: pose wolf laugh
  - c3: emphasise wolf laugh
- 문장 (Int1):
  1. "'Now give me my reward,' said the crane." — c1, k1
  2. "'You promised to pay me.'" — c1
  3. "The wolf laughed at her." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s6 — Crane flies away
- 배경: bg-02
- 등장: wolf angry [0.4, 0.7]; crane fly [0.6, 0.4]
- 카메라: k1 zoom-out crane 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose wolf angry
  - c2: move crane to [0.8, 0.2], pose fly
  - c3: exit crane to top
  - c4: fx wings flapping
- 문장 (Int1):
  1. "'Your reward is that your head is safe,' he said." — c1
  2. "The clever crane flew far away." — c2, c4, k1
  3. "She never helped a wolf again." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4 · 3→c3
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the crane help the wolf?' · 선택지: Yes, No · 정답: Yes · 힌트: The wolf promised a rich reward.
- i2: tap, after s4 — 'Tap the bone to see it removed.' · 대상: bone · 반응: removed react
- i3: tap, after s6 — 'Tap the crane to watch her fly.' · 대상: crane · 반응: fly react
- i4: quiz, after s5 — 'What did the wolf say was the crane reward?' · 선택지: Meat, Her head is safe, Gold · 정답: Her head is safe · 힌트: The wolf growled his answer.

## 오디오
- 내레이션: 영국식 영어, 차분하고 분명한 목소리
- 효과음: s1 먹는 소리, s2 목 막힌 소리, s4 뼈 빠지는 소리, s6 날개 소리

## 일러스트 명세
- 배경 (2장): bg-01 dark forest; bg-02 forest clearing near trees
- 인물 포즈: wolf idle, eat, choke, beg, laugh, angry; crane idle, stand, help, pull, ask, fly
- 핵심 사물: bone stuck; bone removed
- 총 파일 수: 16개 (상한 24개)
