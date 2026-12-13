# gideon-and-his-small-army — Gideon and His Small Army — 연출 가이드

*교훈: God can use small people to do big things. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- gideon — 외형: 소박한 옷을 입은 젊은 남자 · 포즈: idle, thresh, listen, lead
- angel — 외형: 밝은 옷을 입은 천사 · 포즈: idle, speak
- soldiers — 외형: 항아리와 나팔을 든 군사 무리 · 포즈: idle, march, blow
- enemy — 외형: 천막에서 자는 적군 무리 · 포즈: sleep, run

## 사물 시트
- fleece — 상태: dry → wet
- jar — 상태: whole → broken
- torch — 상태: hidden → bright
- trumpet — 상태: quiet → blown

## s1 — Hiding from the Midianites
- 배경: bg-01
- 등장: gideon thresh [0.5, 0.75]
- 카메라: k1 zoom-in gideon 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose gideon thresh
  - c2: fx quiet rustling wheat
  - c3: idle gideon idle
- 문장 (Int1):
  1. "The Midianites came every year and stole Israel's food." — c2, k1
  2. "God's people were hungry and cried for help." — c3
  3. "Gideon threshed wheat secretly in a winepress." — c1
- Starter 연결: 1→c3, k1 · 2→c1
- Easy 연결: 1→c2, k1 · 2→c1
- Int2 연결: 1→c2, k1 · 2→c3 · 3→c1

## s2 — The angel's message
- 배경: bg-02
- 등장: angel speak [0.6, 0.72]; gideon listen [0.4, 0.75]
- 카메라: k1 zoom-in angel 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter angel from fade, pose idle
  - c2: pose angel speak
  - c3: react gideon listen
- 문장 (Int1):
  1. "An angel of God sat under a tree." — c1, k1
  2. "'The Lord is with you, mighty warrior,' he said." — c2
  3. "Gideon looked around, surprised and a little afraid." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — The wet fleece
- 배경: bg-03
- 등장: gideon idle [0.4, 0.75]; fleece wet [0.65, 0.85]
- 카메라: k1 zoom-out gideon 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose gideon idle
  - c2: enter fleece from fade
  - c3: emphasise fleece wet
  - c4: fx morning birds sing
- 문장 (Int1):
  1. "Gideon asked God, 'Please give me a sign.'" — c1
  2. "He put a wool fleece on the ground overnight." — c2
  3. "In the morning, the fleece was wet, but the ground was dry." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c2 · 2→c3, c4, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s4 — Only three hundred
- 배경: bg-04
- 등장: gideon listen [0.4, 0.75]; soldiers idle [0.65, 0.82]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: idle gideon listen
  - c2: pose soldiers idle
  - c3: fx many footsteps leaving
- 문장 (Int1):
  1. "God said, 'Your army is too big, Gideon.'" — c1, k1
  2. "'Israel might boast that they saved themselves.'" — c1
  3. "At last, only three hundred men remained with Gideon." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s5 — Jars and torches
- 배경: bg-05
- 등장: soldiers idle [0.45, 0.82]; jar whole [0.62, 0.85]; torch hidden [0.72, 0.8]; gideon idle [0.12, 0.82]; enemy sleep [0.88, 0.82]; trumpet quiet [0.35, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose soldiers idle
  - c2: emphasise jar whole
  - c3: idle torch hidden
  - c4: enter gideon from left, pose idle
  - c5: enter enemy from right, pose sleep
  - c6: enter trumpet from fade
- 문장 (Int1):
  1. "Gideon gave each man a trumpet and a clay jar." — c1, c4, c6
  2. "Inside every jar, a bright torch was hidden." — c2, c3
  3. "They surrounded the enemy camp in the dark night." — c1, k1, c5
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2, c6 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2, c6 · 3→c3

## s6 — The enemy runs away
- 배경: bg-05
- 등장: soldiers blow [0.35, 0.82]; jar broken [0.5, 0.88]; torch bright [0.58, 0.72]; enemy run [0.75, 0.78]; gideon idle [0.12, 0.8]; trumpet quiet [0.88, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose soldiers blow
  - c2: emphasise jar broken
  - c3: emphasise torch bright
  - c4: move enemy to [0.92, 0.78], pose run
  - c5: fx trumpets and smashing jars
  - c6: enter gideon from left, pose idle
  - c7: enter trumpet from fade
- 문장 (Int1):
  1. "Suddenly they blew trumpets and smashed the clay jars." — c1, c2, c5, c7
  2. "'A sword for the Lord and for Gideon!' they shouted." — c3, c6, k1
  3. "The enemy woke in panic and ran away." — c4
- Starter 연결: 1→c2, c5, k1 · 2→c4
- Easy 연결: 1→c1, c2, c7, k1 · 2→c4
- Int2 연결: 1→c1, c2, c5, c6, c7 · 2→c3, k1 · 3→c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Can God win with a small army?' · 선택지: Yes, God is powerful / No, big armies always win · 정답: Yes, God is powerful · 힌트: God gave Gideon a sign.
- i2: tap, after s3 — 'Tap the wet fleece.' · 대상: fleece · 반응: wet react
- i3: tap, after s6 — 'Tap the broken jar.' · 대상: jar · 반응: broken react
- i4: quiz, after s6 — 'How many men stayed with Gideon?' · 선택지: Three hundred / Ten thousand · 정답: Three hundred · 힌트: God made the army small.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 아침 새소리, s6 나팔과 항아리 깨지는 소리

## 일러스트 명세
- 배경 (5장): bg-01 조용한 포도즙 틀 빈 장소; bg-02 큰 나무가 있는 빈 들판; bg-03 아침 타작마당; bg-04 계곡이 보이는 언덕; bg-05 밤의 적군 진영
- 인물 포즈: gideon idle, thresh, listen, lead; angel idle, speak; soldiers idle, march, blow; enemy sleep, run
- 핵심 사물: fleece dry; fleece wet; jar whole; jar broken; torch hidden; torch bright; trumpet quiet; trumpet blown
- 총 파일 수: 24개 (상한 24개)
