# ant-and-grasshopper — The Ant and the Grasshopper — 연출 가이드

*교훈: Work today, so you are ready for tomorrow. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- ant — 외형: 작은 갈색 개미, 곡식을 나를 수 있는 튼튼한 다리 · 포즈: idle, carry, work, teach, share
- grasshopper — 외형: 초록색 메뚜기, 긴 뒷다리와 날개 · 포즈: idle, sing, dance, hungry, knock, promise

## s1 — A sunny meadow in the rainy season where the ant carries grain and the grasshopper plays music.
- 배경: A sunny meadow in the rainy season where the ant carries grain and the grasshopper plays music.
- 등장: ant carry [0.3, 0.7]; grasshopper sing [0.7, 0.6]
- 카메라: k1 pan meadow 1.0x 2000ms
- 연출:
  - c1: enter ant from left, pose carry
  - c2: enter grasshopper from right, pose sing
  - c3: emphasise grasshopper sing
- 문장 (Int1):
  1. "The ant worked diligently in the bright meadow." — c1
  2. "The grasshopper sang a bright melody all day." — c2, c3
  3. "The grasshopper said, 'I enjoy singing more than work.'" — c3, k1

## s2 — The grasshopper invites the ant to dance while she keeps working.
- 배경: The grasshopper invites the ant to dance while she keeps working.
- 등장: ant work [0.3, 0.7]; grasshopper dance [0.6, 0.65]
- 연출:
  - c1: pose ant work
  - c2: pose grasshopper dance
  - c3: react ant work, head shake
- 문장 (Int1):
  1. "'Come and dance with me!' called the grasshopper." — c2
  2. "'I cannot,' said the ant, 'I must fill my store before the dry season.'" — c1, c3
  3. "The ant carried on working." — c1

## s3 — The rains end and the grass turns brown while the ant keeps working.
- 배경: The rains end and the grass turns brown while the ant keeps working.
- 등장: ant work [0.4, 0.7]; grasshopper hungry [0.7, 0.7]
- 카메라: k1 zoom-in grasshopper 1.3x 1500ms
- 연출:
  - c1: pose ant work
  - c2: pose grasshopper hungry
  - c3: emphasise grasshopper hungry
- 문장 (Int1):
  1. "The rains ended and the hot wind blew." — c1, k1
  2. "The ant filled the storehouse with enough food." — c1
  3. "The grasshopper felt hot and hungry." — c2, c3

## s4 — The hot, hungry grasshopper knocks on the ant's door and asks for help.
- 배경: The hot, hungry grasshopper knocks on the ant's door and asks for help.
- 등장: grasshopper knock [0.4, 0.7]; ant idle [0.6, 0.65]
- 연출:
  - c1: enter grasshopper from left, pose knock
  - c2: react ant idle, turn to door
  - c3: pose grasshopper knock
- 문장 (Int1):
  1. "The grasshopper knocked on the ant's door." — c1, c3
  2. "He asked, 'Could you share some food?'" — c3
  3. "The ant answered kindly, 'I will help you.'" — c2

## s5 — The ant shares food and teaches the grasshopper a lesson.
- 배경: The ant shares food and teaches the grasshopper a lesson.
- 등장: ant share [0.4, 0.7]; grasshopper promise [0.6, 0.7]
- 카메라: k1 focus ant 1.2x 1200ms
- 연출:
  - c1: pose ant share
  - c2: pose grasshopper promise
  - c3: emphasise ant teach
- 문장 (Int1):
  1. "The ant gave the grasshopper a portion of grain." — c1
  2. "She taught, 'Work today, so you are ready for tomorrow.'" — c1, c3, k1
  3. "The grasshopper promised to change his ways." — c2

## s6 — Inside the cosy ant nest, both friends stay safe and cool.
- 배경: Inside the cosy ant nest, both friends stay safe and cool.
- 등장: ant idle [0.4, 0.7]; grasshopper idle [0.6, 0.7]
- 연출:
  - c1: pose ant idle
  - c2: pose grasshopper idle
  - c3: fx gentle glow
- 문장 (Int1):
  1. "The dry season settled and dust covered the ground." — c1, c2
  2. "Both friends stayed cool inside the snug shelter." — c1, c2, c3
  3. "They understood that foresight brings a bright future." — c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s1 — 'What will happen when the dry season comes?' · 선택지: The grasshopper will have food, The grasshopper will be hungry · 정답: The grasshopper will be hungry · 힌트: The grasshopper does not store food.
- i2: tap, after s2 — 'Tap the grasshopper to see him dance.' · 반응: grasshopper react dance, then back to idle
- i3: predict, after s3 — 'Will the ant share her food?' · 선택지: Yes, No · 정답: Yes · 힌트: The ant is kind.
- i4: tap, after s5 — 'Tap the grain to see the grasshopper eat.' · 반응: grasshopper react eat, then pose promise

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 새소리와 풀벌레 소리, s3 바람 소리, s4 문 두드리는 소리, s6 부드러운 빛 효과음

## 일러스트 명세
- 배경 (6장): bg-01 sunny meadow rainy season; bg-02 meadow with ant working; bg-03 brown meadow after rain; bg-04 ant nest entrance; bg-05 ant nest interior sharing food; bg-06 cosy ant nest interior
- 인물 포즈: ant idle, carry, work, teach, share; grasshopper idle, sing, dance, hungry, knock, promise
- 핵심 사물 (3–5개): grain stalk; ant nest door; storehouse; portion of grain; cosy shelter bedding
- 총 파일 수: 22개 (상한 24개)
