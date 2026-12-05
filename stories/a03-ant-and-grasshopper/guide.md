# ant-and-grasshopper — The Ant and the Grasshopper — 연출 가이드

*교훈: Work today, so you are ready for tomorrow. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- ant — 외형: 작은 갈색 개미 · 포즈: idle, carry, work, teach, share
- grasshopper — 외형: 초록 메뚜기, 긴 뒷다리 · 포즈: idle, sing, dance, hungry, knock, eat, promise

## 사물 시트
- grain — 상태: carried → stored → shared

## s1 — Work and song
- 배경: bg-01
- 등장: ant carry [0.3, 0.7]; grasshopper sing [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter ant from left, pose carry
  - c2: enter grasshopper from right, pose sing
  - c3: pose grain carried
- 문장 (Int1):
  1. "The ant worked diligently in the bright meadow." — c1, c3
  2. "The grasshopper sang a bright melody all day." — c2
  3. "The grasshopper said, 'I enjoy singing more than work.'" — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c2, k1

## s2 — The invitation
- 배경: bg-01
- 등장: ant work [0.3, 0.7]; grasshopper dance [0.6, 0.65]
- 연출:
  - c1: pose grasshopper dance
  - c2: pose ant work
  - c3: react ant work
- 문장 (Int1):
  1. "'Come and dance with me!' called the grasshopper." — c1
  2. "'I cannot,' said the ant, 'I must fill my store before the dry season.'" — c2, c3
  3. "The ant carried on working." — c2
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c2 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3 · 4→c2

## s3 — The dry season comes
- 배경: bg-02
- 등장: ant work [0.4, 0.7]; grasshopper hungry [0.7, 0.7]
- 카메라: k1 zoom-in grasshopper 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose ant work
  - c2: pose grasshopper hungry
  - c3: pose grain stored
- 문장 (Int1):
  1. "The rains ended and the hot wind blew." — c1
  2. "The ant filled the storehouse with enough food." — c1, c3
  3. "The grasshopper felt hot and hungry." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c2, k1

## s4 — A knock at the door
- 배경: bg-03
- 등장: grasshopper knock [0.4, 0.7]; ant idle [0.6, 0.65]
- 연출:
  - c1: enter grasshopper from left, pose knock
  - c2: react ant idle
  - c3: pose grasshopper knock
- 문장 (Int1):
  1. "The grasshopper knocked on the ant's door." — c1, c3
  2. "He asked, 'Could you share some food?'" — c3
  3. "The ant answered kindly, 'I will help you.'" — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c3 · 3→c2

## s5 — Sharing the grain
- 배경: bg-04
- 등장: ant share [0.4, 0.7]; grasshopper eat [0.6, 0.7]
- 카메라: k1 focus ant 1.2x 1200ms
- 연출:
  - c1: pose ant share
  - c2: pose grain shared
  - c3: pose ant teach
  - c4: pose grasshopper promise
  - c5: pose grasshopper eat
- 문장 (Int1):
  1. "The ant gave the grasshopper a portion of grain." — c1, c2, c5
  2. "She taught, 'Work today, so you are ready for tomorrow.'" — c3, k1
  3. "The grasshopper promised to change his ways." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2, c5 · 2→c3, k1 · 3→c4

## s6 — Safe inside
- 배경: bg-04
- 등장: ant idle [0.4, 0.7]; grasshopper idle [0.6, 0.7]
- 연출:
  - c1: pose ant idle
  - c2: pose grasshopper idle
  - c3: fx soft warm light
- 문장 (Int1):
  1. "The dry season settled and dust covered the ground." — c1, c2
  2. "Both friends stayed cool inside the snug shelter." — c1, c2, c3
  3. "They understood that foresight brings a bright future." — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will happen when the dry season comes?' · 선택지: The grasshopper will have plenty of food, The grasshopper will be hungry · 정답: The grasshopper will be hungry · 힌트: The grasshopper does not store food.
- i2: tap, after s1 — 'Tap the grasshopper to hear him sing.' · 대상: grasshopper · 반응: sing react
- i3: quiz, after s4 — 'What does the grasshopper ask the ant?' · 선택지: To dance with him, To share some food, To sing a song · 정답: To share some food · 힌트: He is hot and hungry.
- i4: tap, after s5 — 'Tap the grain to see the grasshopper eat.' · 대상: grain · 반응: eat react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 새소리, s3 바람 소리, s4 문 두드리는 소리

## 일러스트 명세
- 배경 (4장): bg-01 sunny meadow; bg-02 dry brown meadow; bg-03 ant nest entrance; bg-04 cosy ant nest interior
- 인물 포즈: ant idle, carry, work, teach, share; grasshopper idle, sing, dance, hungry, knock, eat, promise
- 핵심 사물: grain carried; grain stored; grain shared
- 총 파일 수: 19개 (상한 24개)
