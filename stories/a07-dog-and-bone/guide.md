# dog-and-bone — The Dog and the Bone — 연출 가이드

*교훈: Be happy with what you have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- dog — 외형: 갈색 털을 가진 중간 크기의 개 · 포즈: idle, walk, happy, look-down, bark, sad, curious, greedy

## 사물 시트
- bone — 상태: on-path → in-mouth → falling → sunk
- reflection — 상태: clear → bigger-bone → gone

## s1 — The bone found
- 배경: bg-01
- 등장: dog happy [0.5, 0.7]
- 카메라: k1 zoom-in dog 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter dog from left, pose happy
  - c2: pose bone on-path
  - c3: pose bone in-mouth
  - c4: emphasise dog happy
- 문장 (Int1):
  1. "A dog found a bone on the path." — c1, c2
  2. "He felt very happy with his prize." — c3, c4
  3. "He wagged his tail with joy." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c3 · 3→c4

## s2 — Walking home
- 배경: bg-01
- 등장: dog walk [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move dog to [0.7, 0.7], pose walk
  - c2: pose bone in-mouth
  - c3: pose dog happy
  - c4: fx warm sunlight
- 문장 (Int1):
  1. "The dog walked home carrying the bone." — c1, c2, k1
  2. "He sang a little tune on the way." — c3
  3. "The sun shone bright above him." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s3 — The reflection
- 배경: bg-02
- 등장: dog look-down [0.5, 0.65]
- 카메라: k1 zoom-in reflection 1.0x → 1.3x 1500ms
- 연출:
  - c1: move dog to [0.5, 0.65], pose look-down
  - c2: pose reflection clear
  - c3: fx mirrored dog layer flipped left to right in the water
  - c4: react dog curious
  - c5: fx soft water ripple
- 문장 (Int1):
  1. "He stopped by a pond and looked down." — c1
  2. "His reflection stared back at him." — c2, c3, k1
  3. "The water was calm and clear." — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5

## s4 — A bigger bone
- 배경: bg-02
- 등장: dog look-down [0.5, 0.65]
- 카메라: k1 focus reflection 1.2x 1200ms
- 연출:
  - c1: pose reflection bigger-bone
  - c2: pose dog look-down
  - c3: react dog greedy
  - c4: pose dog happy
- 문장 (Int1):
  1. "The reflection seemed to hold a bigger bone." — c1, k1
  2. "The dog thought the other bone was better." — c2, c3
  3. "He imagined a feast with two bones." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s5 — The bone drops
- 배경: bg-02
- 등장: dog bark [0.5, 0.65]
- 카메라: k1 zoom-out reflection 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose dog bark
  - c2: pose bone falling
  - c3: pose bone sunk
  - c4: pose reflection gone
  - c5: pose dog sad
  - c6: fx splash sound
- 문장 (Int1):
  1. "He dropped his bone to grab the other." — c1, c2
  2. "The water swallowed the real bone quickly." — c3, c6, k1
  3. "He watched the bone sink away." — c5, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3, c6 · 3→c5, c4

## s6 — The lesson
- 배경: bg-02
- 등장: dog sad [0.5, 0.7]
- 카메라: k1 zoom-out dog 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose dog sad
  - c2: pose dog idle
  - c3: fx gentle breeze
- 문장 (Int1):
  1. "The dog sat sad and learnt a lesson." — c1
  2. "He promised to be content." — c2
  3. "Be happy with what you have." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the bone to see the dog pick it up.' · 대상: bone · 반응: in-mouth react
- i2: predict, after s2 — 'What will the dog see in the pond?' · 선택지: His reflection, A fish, A bigger bone · 정답: His reflection · 힌트: The water is calm and clear.
- i3: tap, after s3 — 'Tap the dog to see him peer at the water.' · 대상: dog · 반응: look-down react
- i4: quiz, after s5 — 'What happened to the real bone?' · 선택지: It sank, It floated, It disappeared · 정답: It sank · 힌트: The water swallowed it.
- i5: tap, after s6 — 'Tap the dog to see him promise to be content.' · 대상: dog · 반응: idle react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 물결 소리, s5 물 튀는 소리, s6 부드러운 바람 소리

## 일러스트 명세
- 배경 (2장): bg-01 dusty path through grass; bg-02 calm pond bank with clear water
- 인물 포즈: dog idle, walk, happy, look-down, bark, sad, curious, greedy
- 핵심 사물: bone on-path; bone in-mouth; bone falling; bone sunk; reflection clear; reflection bigger-bone; reflection gone
- 총 파일 수: 17개 (상한 24개)
