# town-mouse-and-country-mouse — The Town Mouse and the Country Mouse — 연출 가이드

*교훈: A simple life with peace is better than a rich life with fear. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- country mouse — 외형: 작은 갈색 들쥐, 둥근 귀와 밝은 눈 · 포즈: idle, eat, run, sleep, agree, happy
- town mouse — 외형: 작은 회색 생쥐, 살짝 더 매끄러운 털 · 포즈: idle, talk, eat, run, invite
- cat — 외형: 날렵한 몸집의 큰 고양이 · 포즈: prowl, sniff

## 사물 시트
- crack — 상태: narrow

## s1 — Home in the field
- 배경: bg-01
- 등장: country mouse idle [0.5, 0.7]
- 카메라: k1 zoom-in country mouse 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter country mouse from left, pose idle
  - c2: pose country mouse idle
  - c3: fx warm sunrise light
- 문장 (Int1):
  1. "The country mouse lived in a quiet field." — c1
  2. "He enjoyed fresh grass and clean water." — c2
  3. "He watched the sunrise over the green hills." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — A visitor arrives
- 배경: bg-01
- 등장: town mouse talk [0.3, 0.7]; country mouse idle [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter town mouse from right, pose talk
  - c2: pose town mouse talk
  - c3: react country mouse idle
- 문장 (Int1):
  1. "One day the town mouse arrived for a visit." — c1, k1
  2. "He talked about bright lights and busy streets." — c2
  3. "The country mouse listened with curious eyes." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — A simple meal
- 배경: bg-01
- 등장: town mouse eat [0.4, 0.75]; country mouse eat [0.6, 0.75]
- 카메라: k1 zoom-in country mouse 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose town mouse eat
  - c2: pose country mouse eat
  - c3: pose country mouse happy
- 문장 (Int1):
  1. "They shared a simple meal of seeds and berries." — c1, c2, k1
  2. "The country mouse felt happy and safe." — c3
  3. "They laughed while eating the tiny seeds." — c1, c2
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c1

## s4 — An invitation
- 배경: bg-01
- 등장: town mouse invite [0.4, 0.7]; country mouse agree [0.6, 0.7]
- 카메라: k1 focus town mouse 1.2x 1500ms
- 연출:
  - c1: pose town mouse invite
  - c2: pose town mouse talk
  - c3: pose country mouse agree
- 문장 (Int1):
  1. "The town mouse invited his friend to the city." — c1, k1
  2. "He promised fine cheese and soft beds." — c2
  3. "The country mouse agreed to travel soon." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — The cat appears
- 배경: bg-02
- 등장: town mouse run [0.3, 0.7]; country mouse run [0.5, 0.7]; cat prowl [0.7, 0.6]
- 카메라: k1 zoom-out cat 1.3x → 1.0x 2000ms; k2 focus crack 1.2x 1500ms
- 연출:
  - c1: enter cat from right, pose prowl
  - c2: move town mouse to [0.82, 0.7], pose run
  - c3: move country mouse to [0.88, 0.7], pose run
  - c4: pose crack narrow
  - c5: pose cat sniff
- 문장 (Int1):
  1. "In the city a large cat appeared suddenly." — c1, k1
  2. "Both mice ran fast to hide in a crack." — c2, c3, k2
  3. "The cat sniffed but could not catch them." — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3, k2 · 3→c5

## s6 — Home again
- 배경: bg-01
- 등장: country mouse sleep [0.5, 0.7]
- 카메라: k1 zoom-in country mouse 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter country mouse from right, pose idle
  - c2: pose country mouse happy
  - c3: pose country mouse sleep
  - c4: fx soft cricket sounds
- 문장 (Int1):
  1. "The country mouse returned to his peaceful field." — c1
  2. "He chose a simple life with peace." — c2
  3. "Now he sleeps soundly under the stars." — c3, c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the country mouse go to the city?' · 선택지: Yes, No · 정답: Yes · 힌트: He agreed to travel soon.
- i2: tap, after s3 — 'Tap the country mouse to see him eat.' · 대상: country mouse · 반응: eat react
- i3: quiz, after s5 — 'Why could the cat not catch them?' · 선택지: They hid in a crack, They ran too fast, The cat was sleepy · 정답: They hid in a crack · 힌트: Look at where they hid.
- i4: tap, after s6 — 'Tap the country mouse to see him sleep soundly.' · 대상: country mouse · 반응: sleep react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리 (s5는 살짝 긴장감 있게, s6는 느리고 편안하게)
- 효과음: s1 새소리, s5 고양이 울음소리, s6 밤 귀뚜라미 소리

## 일러스트 명세
- 배경 (2장): bg-01 quiet green field; bg-02 city kitchen
- 인물 포즈: country mouse idle, eat, run, sleep, agree, happy; town mouse idle, talk, eat, run, invite; cat prowl, sniff
- 핵심 사물: crack narrow
- 총 파일 수: 16개 (상한 24개)
