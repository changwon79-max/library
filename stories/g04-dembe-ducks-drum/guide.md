# dembe-ducks-drum — Dembe Duck's Drum — 연출 가이드

*교훈: Look carefully, and you will find what you lost. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Dembe digs and digs."이 나올 때마다 Dembe가 발로 흙을 파며 통통 뜀(dig), 글자 배지 fx "D d — dig!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). D로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- dembe — 외형: 하얀 오리, 주황 부리, 작은 파란 조끼 · 포즈: idle, drum, sad, dig, dive, happy, cheer
- dog — 외형: 갈색 개, 늘어진 귀, 친절한 얼굴 · 포즈: idle, point

## 사물 시트
- drum — 작은 빨간 북 · 상태: red
- desk — 찾기 장면 그림: desk · 상태: shown
- doll — 찾기 장면 그림: doll · 상태: shown
- dish — 찾기 장면 그림: dish · 상태: shown
- door — 찾기 장면 그림: door · 상태: shown
- doughnut — 찾기 장면 그림: doughnut · 상태: shown

## s1 — Dembe and her drum
- 배경: bg-01
- 등장: dembe drum [0.45, 0.8]
- 카메라: k1 zoom-in dembe 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter dembe from left, pose drum
  - c2: fx Dum, dum, dum!
- 문장 (Int1):
  1. "Dembe Duck has a little red drum." — c1
  2. "Every day, she drums by the pond: dum, dum, dum!" — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — The drum is gone
- 배경: bg-02
- 등장: dembe sad [0.45, 0.8]
- 카메라: k1 zoom-in dembe 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose dembe sad
  - c2: react dembe idle
  - c3: react dembe dig
  - c4: fx D d — dig!
- 문장 (Int1):
  1. "Today is dance day, and Dembe must drum for the dancers." — c2
  2. "But her drum is gone!" — c1, k1
  3. "Dembe digs and digs." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c2 · 2→c1, k1 · 3→c3, c4
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c1 · 4→c3, c4

## s3 — In the ditch
- 배경: bg-03
- 등장: dembe dig [0.42, 0.82]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move dembe to [0.56, 0.82], pose dig
  - c2: fx Dust!
  - c3: react dembe dig
  - c4: fx D d — dig!
- 문장 (Int1):
  1. "Dembe looks in the dusty ditch by the road." — c1, c2, k1
  2. "She finds dust and dry leaves, but no drum." — c2
  3. "Dembe digs and digs." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3, c4

## s4 — In the pond
- 배경: bg-04
- 등장: dembe dive [0.5, 0.6]
- 카메라: k1 zoom-in dembe 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose dembe dive
  - c2: fx Splash!
  - c3: react dembe sad
  - c4: react dembe dig
  - c5: fx D d — dig!
- 문장 (Int1):
  1. "Then Dembe dives deep into the pond." — c1, c2, k1
  2. "She finds a doll and a door key, but no drum." — c3
  3. "Dembe digs and digs." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s5 — Under the desk
- 배경: bg-02
- 등장: dembe sad [0.3, 0.8]; dog idle [0.76, 0.8]; drum red [0.55, 0.88]
- 카메라: k1 zoom-in drum 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter dog from right, pose idle
  - c2: pose dog point
  - c3: enter drum from fade
  - c4: react dembe happy
- 문장 (Int1):
  1. "Dembe's friend Dog comes to the door." — c1
  2. "'Did you look under your desk?' he asks." — c2, k1
  3. "And there is the drum!" — c3, c4
- Starter 연결: 1→c1, c3, c4 · 2→c2, k1
- Easy 연결: 1→c1, k1 · 2→c2, c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s6 — Find the d things
- 배경: bg-05
- 등장: desk shown [0.18, 0.82]; doll shown [0.36, 0.62]; dish shown [0.55, 0.82]; door shown [0.72, 0.62]; doughnut shown [0.88, 0.82]; dembe idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise desk shown
  - c2: emphasise doll shown
  - c3: emphasise dish shown
  - c4: emphasise door shown
  - c5: emphasise doughnut shown
  - c6: react dembe idle
  - c7: fx Find the d things!
- 문장 (Int1):
  1. "Look around and find things that begin with d." — c6, c7
  2. "There is a desk, a doll, a dish and a door." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Dd Cheer
- 배경: bg-01
- 등장: dembe cheer [0.4, 0.78]; dog idle [0.7, 0.8]; drum red [0.55, 0.88]; desk shown [0.12, 0.2]; doll shown [0.88, 0.2]
- 카메라: k1 zoom-out dembe 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx D d!
  - c2: pose dembe cheer
  - c3: emphasise desk shown
  - c4: emphasise doll shown
  - c5: react dog idle
- 문장 (Int1):
  1. "D is for Dembe and her drum." — c1, c2
  2. "D is for duck and dance." — c1
  3. "D is for dig, dive and dog." — c1
  4. "Clap for D and d!" — c5, k1
- Starter 연결: 1→c1, c2 · 2→c5, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c5, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c5, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s3 — 'Tap Dembe.' · 대상: dembe · 반응: dig react
- i2: predict, after s4 — 'Where is the drum?' · 선택지: Under the desk / In the river · 정답: Under the desk · 힌트: Look at home.
- i3: tap, after s6 — 'Tap the desk.' · 대상: desk · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with d?' · 선택지: cat / bus / dog · 정답: dog · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Dembe digs and digs."은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- D로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s1 북 둥둥, s3 흙 파는 소리, s4 첨벙, s7 북 둥둥과 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 작은 집 옆 연못; bg-02 Dembe의 집 안 (책상 하나); bg-03 길가의 흙먼지 도랑; bg-04 깊은 연못 물속; bg-05 d로 시작하는 물건이 가득한 학교 마당
- 인물 포즈: dembe idle, drum, sad, dig, dive, happy, cheer; dog idle, point
- 핵심 사물: drum red; desk shown; doll shown; dish shown; door shown; doughnut shown
- s6 찾기 장면: desk, doll, dish, door, doughnut — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 20개 (상한 24개)
