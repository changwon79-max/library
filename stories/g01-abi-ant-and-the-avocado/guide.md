# abi-ant-and-the-avocado — Abi Ant and the Avocado — 연출 가이드

*교훈: When we work together, we can do big things. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Abi Ant, you can!"이 나올 때마다 Abi가 두 팔을 번쩍 드는 응원 포즈(cheer)로 통통 뜀, 글자 배지 fx "A a — ant!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). A로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- abi — 외형: 작고 빨간 개미, 큰 눈, 노란 머리띠 · 포즈: idle, pull, push, happy, cheer
- ants — 외형: 빨간 개미 네 마리 무리 (Abi보다 조금 큼) · 포즈: idle, push, cheer

## 사물 시트
- avocado — 크고 둥근 초록 아보카도 (개미보다 훨씬 큼) · 상태: whole
- apple — 찾기 장면 그림: apple · 상태: shown
- axe — 찾기 장면 그림: axe · 상태: shown
- arrow — 찾기 장면 그림: arrow · 상태: shown
- ambulance — 찾기 장면 그림: ambulance · 상태: shown
- acrobat — 찾기 장면 그림: acrobat · 상태: shown

## s1 — Abi and her anthill
- 배경: bg-01
- 등장: abi idle [0.42, 0.8]
- 카메라: k1 zoom-in abi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter abi from left, pose idle
  - c2: react abi happy
- 문장 (Int1):
  1. "Abi Ant lives in a tall anthill at the edge of a garden." — c1
  2. "She is small, but she is always active." — c2, k1
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — An avocado!
- 배경: bg-02
- 등장: abi idle [0.3, 0.8]; avocado whole [0.64, 0.8]
- 카메라: k1 zoom-in avocado 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise avocado whole
  - c2: pose abi happy
  - c3: react abi cheer
  - c4: fx A a — ant!
- 문장 (Int1):
  1. "One day, Abi finds an avocado under an avocado tree." — c1, k1
  2. "'I will take it back to the anthill,' she says." — c2
  3. "Abi Ant, you can!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3, c4

## s3 — Too big
- 배경: bg-02
- 등장: abi pull [0.46, 0.8]; avocado whole [0.64, 0.8]; ants idle [0.88, 0.8]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose abi pull
  - c2: react avocado
  - c3: enter ants from right, pose idle
- 문장 (Int1):
  1. "Abi pulls and pulls, but the avocado is too heavy." — c1, c2
  2. "'I am alone, and it is too big,' Abi sighs." — c2
  3. "Then she has an idea and asks the other ants." — c3, k1
- Starter 연결: 1→c2 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Push together
- 배경: bg-03
- 등장: ants push [0.34, 0.8]; abi push [0.5, 0.8]; avocado whole [0.66, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose ants push
  - c2: move avocado to [0.86, 0.8]
  - c3: pose abi push
  - c4: react abi cheer
  - c5: fx A a — ant!
- 문장 (Int1):
  1. "The ants stand in a line and push again and again." — c1, c3
  2. "Slowly, the avocado begins to roll." — c2, k1
  3. "Abi Ant, you can!" — c4, c5
- Starter 연결: 1→c1, c3 · 2→c4, c5, k1
- Easy 연결: 1→c1, c3 · 2→c4, c5, k1
- Int2 연결: 1→c1 · 2→c1, c2, c3 · 3→c4, c5, k1

## s5 — Avocado for supper
- 배경: bg-04
- 등장: abi happy [0.34, 0.8]; avocado whole [0.52, 0.8]; ants idle [0.74, 0.8]
- 카메라: k1 zoom-out avocado 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise avocado whole
  - c2: pose ants cheer
  - c3: react abi happy
  - c4: react abi cheer
  - c5: fx A a — ant!
- 문장 (Int1):
  1. "At last, the avocado arrives at the anthill!" — c1
  2. "All the ants eat avocado, and Abi is very happy." — c1, c2, c3
  3. "Abi Ant, you can!" — c4, c5, k1
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c4, c5, k1
- Int2 연결: 1→c1 · 2→c1, c2, k1 · 3→c3 · 4→c4, c5

## s6 — Find the a things
- 배경: bg-05
- 등장: apple shown [0.18, 0.82]; axe shown [0.36, 0.62]; arrow shown [0.55, 0.82]; ambulance shown [0.72, 0.62]; acrobat shown [0.88, 0.82]; abi idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise apple shown
  - c2: emphasise axe shown
  - c3: emphasise arrow shown
  - c4: emphasise ambulance shown
  - c5: emphasise acrobat shown
  - c6: react abi idle
  - c7: fx Find the a things!
- 문장 (Int1):
  1. "Look around and find things that begin with a." — c6, c7
  2. "There is an apple, an axe, an arrow and an ambulance." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Aa Cheer
- 배경: bg-04
- 등장: abi cheer [0.4, 0.78]; ants cheer [0.7, 0.8]; avocado whole [0.12, 0.2]; apple shown [0.37, 0.2]; axe shown [0.63, 0.2]; arrow shown [0.88, 0.2]
- 카메라: k1 zoom-out abi 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx A a!
  - c2: pose abi cheer
  - c3: emphasise avocado whole
  - c4: emphasise apple shown
  - c5: emphasise axe shown
  - c6: emphasise arrow shown
  - c7: react ants cheer
- 문장 (Int1):
  1. "A is for Abi, active and quick." — c1, c2
  2. "A is for ant and anthill too." — c1
  3. "A is for apple and avocado." — c1, c3, c4
  4. "Clap for A and a!" — c7, k1
- Starter 연결: 1→c1, c2 · 2→c7, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3, c4 · 3→c7, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1, c4, c5 · 4→c1, c3 · 5→c7, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the avocado.' · 대상: avocado · 반응: whole react
- i2: predict, after s3 — 'Who can help Abi?' · 선택지: The other ants / Nobody · 정답: The other ants · 힌트: Abi asks for help.
- i3: tap, after s6 — 'Tap the apple.' · 대상: apple · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with a?' · 선택지: bed / sun / ant · 정답: ant · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Abi Ant, you can!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- A로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s4 영차영차 미는 소리, s5 냠냠, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 정원 가장자리의 높은 붉은 개미집; bg-02 아보카도 나무 아래 풀밭; bg-03 풀 사이 오솔길; bg-04 개미집 입구; bg-05 a로 시작하는 물건이 가득한 정원
- 인물 포즈: abi idle, pull, push, happy, cheer; ants idle, push, cheer
- 핵심 사물: avocado whole; apple shown; axe shown; arrow shown; ambulance shown; acrobat shown
- s6 찾기 장면: apple, axe, arrow, ambulance, acrobat — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 19개 (상한 24개)
