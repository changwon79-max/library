# walls-of-jericho — The Walls of Jericho — 연출 가이드

*교훈: God helps us when we trust and obey. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- joshua — 외형: 지도자 남자 · 포즈: idle, speak, lead
- priests — 외형: 나팔을 든 제사장들 · 포즈: march, blow
- soldiers — 외형: 이스라엘 군사 무리 · 포즈: march, shout, idle
- rahab — 외형: 붉은 옷을 입은 여자 · 포즈: idle, smile

## 사물 시트
- wall — 상태: strong → fallen
- trumpet — 상태: quiet → blown
- ark — 상태: carried

## s1 — The shut city
- 배경: bg-01
- 등장: wall strong [0.65, 0.55]; joshua idle [0.3, 0.75]; soldiers idle [0.45, 0.82]
- 카메라: k1 zoom-in wall 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise wall strong
  - c2: idle joshua idle
  - c3: idle soldiers idle
- 문장 (Int1):
  1. "God's people came to the city of Jericho." — c2, c3
  2. "High, strong walls stood all around the city." — c1, k1
  3. "The gates were shut tight, and nobody went in or out." — c1
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c2, c3 · 2→c1, k1 · 3→c1

## s2 — God's plan
- 배경: bg-01
- 등장: joshua idle [0.4, 0.75]; ark carried [0.65, 0.7]; priests march [0.12, 0.75]; trumpet quiet [0.88, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose joshua speak
  - c2: enter ark from fade
  - c3: fx warm light from above
  - c4: enter priests from left, pose march
  - c5: enter trumpet from fade
- 문장 (Int1):
  1. "God said to Joshua, 'I will give you Jericho.'" — c1, c3
  2. "'March around the city once a day for six days.'" — c1, k1
  3. "'The priests will carry the ark and blow trumpets.'" — c2, c4, c5
- Starter 연결: 1→c1, c3, k1 · 2→c1
- Easy 연결: 1→c1, c3, k1 · 2→c1
- Int2 연결: 1→c1, c3 · 2→c1, k1 · 3→c2, c4, c5

## s3 — Six quiet days
- 배경: bg-01
- 등장: soldiers march [0.35, 0.82]; priests blow [0.55, 0.78]; ark carried [0.68, 0.72]; wall strong [0.85, 0.5]; joshua idle [0.12, 0.8]; trumpet quiet [0.2, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move soldiers to [0.55, 0.82], pose march
  - c2: pose priests blow
  - c3: idle ark carried
  - c4: enter joshua from left, pose idle
  - c5: enter trumpet from fade
- 문장 (Int1):
  1. "For six days, the army marched around the city." — c1, k1
  2. "The priests blew trumpets, but the people stayed silent." — c2, c3, c5
  3. "Joshua said, 'Do not shout until I tell you.'" — c1, c4
- Starter 연결: 1→c1, k1 · 2→c2, c5
- Easy 연결: 1→c1, k1 · 2→c2, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3, c5 · 3→c1, c4

## s4 — Seven times round
- 배경: bg-01
- 등장: soldiers march [0.35, 0.82]; priests blow [0.6, 0.78]; trumpet blown [0.68, 0.65]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: move soldiers to [0.55, 0.82], pose march
  - c2: pose priests blow
  - c3: emphasise trumpet blown
  - c4: fx long trumpet blast
- 문장 (Int1):
  1. "On the seventh day, they rose early at sunrise." — c1, k1
  2. "They marched around the city seven times that day." — c1
  3. "Then the priests gave a long, loud trumpet blast." — c2, c3, c4
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c2, c4
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3, c4

## s5 — The walls fall
- 배경: bg-01
- 등장: joshua speak [0.3, 0.75]; soldiers shout [0.5, 0.82]; wall fallen [0.75, 0.6]
- 카메라: k1 zoom-in joshua 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose joshua speak
  - c2: pose soldiers shout
  - c3: emphasise wall fallen
  - c4: fx deep rumble as walls fall
- 문장 (Int1):
  1. "Joshua cried, 'Shout, for God has given you the city!'" — c1, k1
  2. "All the people gave a great, loud shout together." — c2
  3. "Suddenly the high walls fell down flat before them." — c3, c4
- Starter 연결: 1→c1, c2, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2, c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s6 — Into the city
- 배경: bg-02
- 등장: soldiers march [0.4, 0.82]; rahab smile [0.7, 0.75]; joshua idle [0.25, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter rahab from right, pose smile
  - c2: move soldiers to [0.6, 0.82], pose march
  - c3: react joshua idle
- 문장 (Int1):
  1. "God's people walked straight into the city of Jericho." — c2
  2. "Rahab, who had helped God's spies, was kept safe." — c1, k1
  3. "God had kept his promise to Joshua and Israel." — c3
- Starter 연결: 1→c2, k1 · 2→c1
- Easy 연결: 1→c2, k1 · 2→c1
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will happen on the seventh day?' · 선택지: The walls will fall down / The gates will open slowly · 정답: The walls will fall down · 힌트: God gave Joshua a special plan.
- i2: tap, after s4 — 'Tap the trumpet.' · 대상: trumpet · 반응: blown react
- i3: tap, after s5 — 'Tap the fallen wall.' · 대상: wall · 반응: fallen react
- i4: quiz, after s6 — 'How many times did they march on day seven?' · 선택지: Seven times / Two times · 정답: Seven times · 힌트: It was a very special day.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 긴 나팔 소리, s5 성벽 무너지는 낮은 울림

## 일러스트 명세
- 배경 (2장): bg-01 높은 성벽 밖 빈 장소; bg-02 무너진 성벽과 열린 성 입구
- 인물 포즈: joshua idle, speak, lead; priests march, blow; soldiers march, shout, idle; rahab idle, smile
- 핵심 사물: wall strong; wall fallen; trumpet quiet; trumpet blown; ark carried
- 총 파일 수: 17개 (상한 24개)
