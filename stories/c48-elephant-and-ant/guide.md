# elephant-and-ant — The Elephant and the Ant — 연출 가이드

*교훈: Do not scorn the small. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- elephant — 외형: 큰 귀와 긴 코를 가진 회색 코끼리 · 포즈: idle, walk, laugh, lift-foot, sneeze, give-up
- ant — 외형: 작은 검은 개미 · 포즈: idle, climb, hide, tickle, dodge

## 사물 시트
- 없음

## s1 — The encounter
- 배경: bg-01
- 등장: elephant walk [0.3, 0.7]; ant idle [0.7, 0.75]
- 카메라: k1 zoom-in ant 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter elephant from left, pose walk
  - c2: enter ant from right, pose idle
  - c3: pose elephant idle
  - c4: emphasise ant idle
- 문장 (Int1):
  1. "The elephant walked slowly along a dusty path." — c1
  2. "He noticed a tiny ant near his foot." — c3, c4, k1
  3. "The bright sun shone high above them." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c3, c4, k1 · 3→c1, c2

## s2 — The mockery
- 배경: bg-01
- 등장: elephant laugh [0.4, 0.6]; ant idle [0.6, 0.7]
- 카메라: k1 zoom-in elephant 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose elephant laugh
  - c2: emphasise elephant laugh
  - c3: pose ant idle
  - c4: react ant idle
- 문장 (Int1):
  1. "The elephant laughed loudly at the little ant." — c1, c2, k1
  2. "'You are far too small,' he said." — c1, c2
  3. "The ant stayed perfectly calm and quiet." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2, k1 · 2→c1, c2 · 3→c3, c4

## s3 — The stamp
- 배경: bg-01
- 등장: elephant lift-foot [0.4, 0.6]; ant dodge [0.6, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose elephant lift-foot
  - c2: move ant to [0.7, 0.7], pose dodge
  - c3: fx dust cloud
- 문장 (Int1):
  1. "He lifted his massive foot to stamp down." — c1
  2. "The clever ant dodged quickly to the side." — c2, k1
  3. "A cloud of dust rose around them." — c3, c1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c1

## s4 — Inside the trunk
- 배경: bg-02
- 등장: ant climb [0.5, 0.5]; elephant idle [0.5, 0.3]
- 카메라: k1 zoom-in ant 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter ant from bottom, pose climb
  - c2: move ant to [0.5, 0.4], pose hide
  - c3: emphasise ant hide
- 문장 (Int1):
  1. "The ant climbed bravely into the elephant's trunk." — c1, k1
  2. "He hid deep inside the dark passage." — c2, c3
  3. "The trunk felt warm and very snug." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2, c3

## s5 — The tickle
- 배경: bg-02
- 등장: ant tickle [0.5, 0.5]; elephant sneeze [0.5, 0.3]
- 카메라: k1 zoom-out elephant 1.4x → 1.0x 2000ms
- 연출:
  - c1: pose ant tickle
  - c2: pose elephant sneeze
  - c3: fx sneeze sound
- 문장 (Int1):
  1. "The ant tickled the elephant gently from within." — c1
  2. "'Stop at once!' the elephant roared loudly." — c2
  3. "A sudden sneeze shook the huge animal." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, k1

## s6 — The lesson
- 배경: bg-01
- 등장: elephant give-up [0.4, 0.6]; ant idle [0.6, 0.7]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose elephant give-up
  - c2: pose ant idle
  - c3: fx peaceful ambience
- 문장 (Int1):
  1. "The elephant gave up and stopped moving." — c1
  2. "He learned never to mock the small." — c1, c2
  3. "Peace returned to the quiet dusty path." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the ant escape the elephant's foot?' · 선택지: Yes, No · 정답: Yes · 힌트: The ant is clever and quick.
- i2: quiz, after s6 — 'What did the elephant learn?' · 선택지: Never mock the small, Always stamp ants, Run away · 정답: Never mock the small · 힌트: The last sentence says he learned never to mock the small.
- i3: tap, after s3 — 'Tap the ant to see it dodge.' · 대상: ant · 반응: dodge react
- i4: tap, after s5 — 'Tap the elephant to hear him sneeze.' · 대상: elephant · 반응: sneeze react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s3 먼지 구름 소리, s5 재채기 소리, s6 평화로운 분위기 소리

## 일러스트 명세
- 배경 (2장): bg-01 dusty path; bg-02 inside elephant trunk
- 인물 포즈: elephant idle, walk, laugh, lift-foot, sneeze, give-up; ant idle, climb, hide, tickle, dodge
- 핵심 사물: 없음
- 총 파일 수: 13개 (상한 24개)
