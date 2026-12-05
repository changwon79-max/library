# town-mouse-and-country-mouse — The Town Mouse and the Country Mouse — 연출 가이드

*교훈: A simple life with peace is better than a rich life with fear. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- country mouse — 외형: 작은 갈색 들쥐, 둥근 귀와 밝은 눈 · 포즈: idle, eat, run, sleep
- town mouse — 외형: 작은 회색 생쥐, 살짝 더 매끄러운 털 · 포즈: idle, talk, eat, run

## s1 — The country mouse lives in a quiet field.
- 배경: The country mouse lives in a quiet field.
- 등장: country mouse idle [0.5, 0.7]
- 카메라: k1 zoom-in country mouse 1.3x 1500ms
- 연출:
  - c1: enter country mouse from left, pose idle
  - c2: pose country mouse idle, emphasise enjoying
  - c3: emphasise country mouse watching sunrise
- 문장 (Int1):
  1. "The country mouse lived in a quiet field." — c1
  2. "He enjoyed fresh grass and clean water." — c2
  3. "He watched the sunrise over the green hills." — c3, k1

## s2 — The town mouse visits his country cousin.
- 배경: The town mouse visits his country cousin.
- 등장: town mouse talk [0.3, 0.7]; country mouse idle [0.7, 0.7]
- 카메라: k1 pan town mouse 1.0x 2000ms
- 연출:
  - c1: enter town mouse from right, pose talk
  - c2: pose town mouse talk, emphasise speaking
  - c3: react country mouse idle, listen
- 문장 (Int1):
  1. "One day the town mouse arrived for a visit." — c1, k1
  2. "He talked about bright lights and busy streets." — c2
  3. "The country mouse listened with curious eyes." — c3

## s3 — The two mice share a simple meal.
- 배경: The two mice share a simple meal.
- 등장: town mouse eat [0.4, 0.75]; country mouse eat [0.6, 0.75]
- 카메라: k1 zoom-in seeds 1.2x 1500ms
- 연출:
  - c1: pose town mouse eat
  - c2: pose country mouse eat
  - c3: emphasise country mouse happy
  - c4: emphasise both laugh
- 문장 (Int1):
  1. "They shared a simple meal of seeds and berries." — c1, c2, k1
  2. "The country mouse felt happy and safe." — c3
  3. "They laughed while eating the tiny seeds." — c4

## s4 — The town mouse invites his friend to the city.
- 배경: The town mouse invites his friend to the city.
- 등장: town mouse talk [0.4, 0.7]; country mouse idle [0.6, 0.7]
- 카메라: k1 focus town mouse 1.3x 1500ms
- 연출:
  - c1: pose town mouse talk, invite gesture
  - c2: emphasise town mouse promise
  - c3: pose country mouse idle, agree
- 문장 (Int1):
  1. "The town mouse invited his friend to the city." — c1, k1
  2. "He promised fine cheese and soft beds." — c2
  3. "The country mouse agreed to travel soon." — c3

## s5 — A cat appears in the city kitchen.
- 배경: A cat appears in the city kitchen.
- 등장: town mouse run [0.3, 0.7]; country mouse run [0.5, 0.7]
- 카메라: k1 zoom-out kitchen 1.0x 2000ms; k2 focus crack 1.2x 1500ms
- 연출:
  - c1: fx large cat shadow sweeps across the kitchen floor
  - c2: move town mouse to crack, pose run
  - c3: move country mouse to crack, pose run
  - c4: react both hide in crack
  - c5: fx cat sniff
- 문장 (Int1):
  1. "In the city a large cat appeared suddenly." — c1, k1
  2. "Both mice ran fast to hide in a crack." — c2, c3, k2
  3. "The cat sniffed but could not catch them." — c4, c5

## s6 — The country mouse returns home to his peaceful field.
- 배경: The country mouse returns home to his peaceful field.
- 등장: country mouse idle [0.5, 0.7]
- 카메라: k1 pan field 1.0x 2000ms; k2 zoom-in stars 1.3x 1500ms
- 연출:
  - c1: enter country mouse from right, pose idle
  - c2: emphasise country mouse choice
  - c3: pose country mouse sleep
  - c4: fx soft cricket sounds in the warm night
- 문장 (Int1):
  1. "The country mouse returned to his peaceful field." — c1, k1
  2. "He chose a simple life with peace." — c2
  3. "Now he sleeps soundly under the stars." — c3, c4, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the country mouse go to the city?' · 선택지: Yes, No · 정답: Yes · 힌트: He agreed to travel soon.
- i2: tap, after s3 — 'Tap the tiny seeds.' · 반응: both mice react eat
- i3: predict, after s4 — 'What will the mice meet in the city?' · 선택지: A large cat, A kind cook · 정답: A large cat · 힌트: Big towns hold dangers for small mice.
- i4: quiz, after s5 — 'Why could the cat not catch them?' · 선택지: They hid in a crack, They ran too fast, The cat was sleepy · 정답: They hid in a crack · 힌트: Look at where they hid.
- i5: quiz, after s6 — 'What does this story teach?' · 선택지: A rich life with fear is better, A simple life with peace is better, Mice should never travel · 정답: A simple life with peace is better · 힌트: Remember how soundly he sleeps at home.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리 (s5는 살짝 긴장감 있게, s6는 느리고 편안하게)
- 효과음: s1 새소리, s5 고양이 울음소리, s6 밤 귀뚜라미 소리

## 일러스트 명세
- 배경 (6장): bg-01 quiet field; bg-02 country visit; bg-03 simple meal; bg-04 city invitation; bg-05 city kitchen; bg-06 peaceful field night
- 인물 포즈: country mouse idle, eat, run, sleep; town mouse idle, talk, eat, run
- 핵심 사물 (5개): seeds and berries; cheese and bed; cat; crack in wall; stars
- 총 파일 수: 19개 (상한 24개)
