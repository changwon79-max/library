# naaman-washes-in-the-river — Naaman Washes in the River — 연출 가이드

*교훈: God heals; obey humbly. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- naaman — 외형: 갑옷 입은 큰 장군 나아만 · 포즈: idle, angry, wash, smile
- servant-girl — 외형: 어린 종 소녀 · 포즈: idle, speak
- elisha — 외형: 긴 겉옷의 선지자 엘리사 · 포즈: idle
- servants — 외형: 나아만의 종들 무리 · 포즈: idle, plead

## 사물 시트
- letter — 상태: sealed → opened
- river — 상태: calm → splashing

## s1 — A great captain
- 배경: bg-01
- 등장: naaman idle [0.5, 0.75]
- 카메라: k1 zoom-in naaman 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter naaman from left, pose idle
  - c2: idle naaman idle
  - c3: fx soft palace sounds
- 문장 (Int1):
  1. "Naaman was the great captain of Aram's army." — c1, k1
  2. "He was brave and honoured by the king." — c2
  3. "But he had a sore disease on his skin." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — A little girl speaks
- 배경: bg-02
- 등장: servant-girl speak [0.45, 0.75]; naaman idle [0.65, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose servant-girl speak
  - c2: idle naaman idle
  - c3: fx quiet house sounds
- 문장 (Int1):
  1. "A little girl from Israel served Naaman's wife." — c1
  2. "'If only my master went to the prophet,' she said." — c2, k1
  3. "'The prophet in Samaria would heal him.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — The journey to Israel
- 배경: bg-03
- 등장: naaman idle [0.45, 0.75]; letter sealed [0.6, 0.6]; servants idle [0.7, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move naaman to [0.55, 0.75], pose idle
  - c2: emphasise letter sealed
  - c3: idle servants idle
- 문장 (Int1):
  1. "Naaman set out with horses and chariots." — c1
  2. "He took silver, gold and fine clothes." — c2
  3. "He carried a letter to Israel's king." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Elisha's message
- 배경: bg-04
- 등장: naaman idle [0.4, 0.75]; elisha idle [0.7, 0.75]; servants idle [0.25, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: idle naaman idle
  - c2: idle elisha idle
  - c3: fx door opening softly
- 문장 (Int1):
  1. "Naaman stopped at Elisha's door with his chariots." — c1, k1
  2. "Elisha sent a messenger out to him." — c2
  3. "'Wash seven times in the Jordan,' he said." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Naaman is angry
- 배경: bg-05
- 등장: naaman angry [0.45, 0.75]; servants plead [0.65, 0.75]
- 카메라: k1 zoom-in naaman 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose naaman angry
  - c2: pose servants plead
  - c3: fx horses stamping softly
- 문장 (Int1):
  1. "Naaman was angry and turned to go away." — c1, k1
  2. "'Are not our rivers better?' he said." — c2
  3. "His servants pleaded, 'Please do this simple thing.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Clean like a child
- 배경: bg-06
- 등장: naaman wash [0.5, 0.75]; river splashing [0.5, 0.88]; servants idle [0.75, 0.75]; elisha idle [0.12, 0.75]
- 카메라: k1 zoom-in naaman 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose naaman wash
  - c2: emphasise river splashing
  - c3: pose naaman smile
  - c4: enter elisha from left, pose idle
- 문장 (Int1):
  1. "Naaman went down to the Jordan River." — c1
  2. "He dipped himself seven times in the water." — c2
  3. "His skin became clean, like a young child's." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the little girl.' · 대상: servant-girl · 반응: speak react
- i2: predict, after s4 — 'Will Naaman wash in the river?' · 선택지: yes, at once / no, he is angry first · 정답: no, he is angry first · 힌트: He expected something grand.
- i3: tap, after s6 — 'Tap the river.' · 대상: river · 반응: splashing react
- i4: quiz, after s6 — 'How many times did Naaman wash?' · 선택지: seven times / two times · 정답: seven times · 힌트: Count the dips.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 말발굽 소리, s6 물 튀기는 소리

## 일러스트 명세
- 배경 (6장): bg-01 아람의 왕궁; bg-02 나아만의 집 안; bg-03 말과 수레가 가는 길; bg-04 엘리사의 집 밖; bg-05 강 근처의 길; bg-06 요단강 강가
- 인물 포즈: naaman idle, angry, wash, smile; servant-girl idle, speak; elisha idle; servants idle, plead
- 핵심 사물: letter sealed; letter opened; river calm; river splashing
- 총 파일 수: 19개 (상한 24개)
