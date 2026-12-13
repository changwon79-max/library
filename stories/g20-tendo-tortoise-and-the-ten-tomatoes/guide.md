# tendo-tortoise-and-the-ten-tomatoes — Tendo Tortoise and the Ten Tomatoes — 연출 가이드

*교훈: When you have a job, do it carefully. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Ten tomatoes, Tendo!"이 나올 때마다 Tendo가 토마토를 세듯 통통 뜀 (지금 포즈 그대로), 글자 배지 fx "T t — ten!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). T로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- tendo — 외형: 거북, 등에 토마토 깡통을 멤 · 포즈: idle, walk, trip, pick, happy, cheer
- granny — 외형: Granny Tumu, 시장 상인 할머니 거북 · 포즈: count, happy
- toad — 외형: 두꺼비 · 포즈: ask

## 사물 시트
- tin — 빨간 토마토 열 개가 든 깡통 · 상태: full
- tomatoes — 풀밭에 흩어진 토마토 열 개 · 상태: tumbled
- tea — 차 한 잔과 토스트 · 상태: cup
- table — 찾기 장면 그림: table · 상태: shown
- tap — 찾기 장면 그림: tap · 상태: shown
- taxi — 찾기 장면 그림: taxi · 상태: shown
- tent — 찾기 장면 그림: tent · 상태: shown
- toothbrush — 찾기 장면 그림: toothbrush · 상태: shown

## s1 — Ten tomatoes
- 배경: bg-01
- 등장: tendo idle [0.4, 0.8]; tin full [0.6, 0.84]
- 카메라: k1 zoom-in tin 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter tendo from left, pose idle
  - c2: emphasise tin full
- 문장 (Int1):
  1. "Tendo Tortoise has ten red tomatoes in a tin." — c1, c2, k1
  2. "He must take them to Granny Tumu at the market." — c1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c1
- Int2 연결: 1→c1, c2, k1 · 2→c2

## s2 — Off to town
- 배경: bg-02
- 등장: tendo walk [0.2, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move tendo to [0.6, 0.8], pose walk
  - c2: fx One, two, three... ten!
  - c3: react tendo
  - c4: fx T t — ten!
- 문장 (Int1):
  1. "Tendo sets off slowly to town." — c1, k1
  2. "He counts the tomatoes as he goes." — c2
  3. "Ten tomatoes, Tendo!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — Toad asks
- 배경: bg-02
- 등장: tendo walk [0.6, 0.8]; toad ask [0.3, 0.86]
- 카메라: k1 zoom-in toad 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter toad from left, pose ask
  - c2: react tendo idle
  - c3: react tendo
  - c4: fx T t — ten!
- 문장 (Int1):
  1. "Toad sees the tin and asks for a tomato." — c1, k1
  2. "'Sorry, Toad. These are for Granny Tumu,' says Tendo." — c2
  3. "Ten tomatoes, Tendo!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s4 — Tumble!
- 배경: bg-03
- 등장: tendo trip [0.45, 0.82]; tomatoes tumbled [0.64, 0.88]
- 카메라: k1 zoom-in tomatoes 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose tendo trip
  - c2: enter tomatoes from fade
  - c3: pose tendo pick
  - c4: react tendo
  - c5: fx T t — ten!
- 문장 (Int1):
  1. "Tendo trips on a tree root, and the tomatoes tumble out." — c1, c2, k1
  2. "He picks them up one by one." — c3
  3. "Ten tomatoes, Tendo!" — c4, c5
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s5 — Exactly ten
- 배경: bg-04
- 등장: tendo happy [0.3, 0.8]; tin full [0.46, 0.84]; granny count [0.66, 0.78]; tea cup [0.4, 0.86]
- 카메라: k1 zoom-in granny 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose granny count
  - c2: fx Ten!
  - c3: enter tea from fade
  - c4: react tendo happy
  - c5: react tendo
  - c6: fx T t — ten!
- 문장 (Int1):
  1. "At the market, Granny Tumu counts the tomatoes on her table." — c1, k1
  2. "There are ten!" — c2
  3. "She thanks Tendo and gives him tea." — c3, c4
- Starter 연결: 1→c3, c1, c2 · 2→c5, c6, k1
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s6 — Find the t things
- 배경: bg-05
- 등장: table shown [0.18, 0.82]; tap shown [0.36, 0.62]; taxi shown [0.55, 0.82]; tent shown [0.72, 0.62]; toothbrush shown [0.88, 0.82]; tendo idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise table shown
  - c2: emphasise tap shown
  - c3: emphasise taxi shown
  - c4: emphasise tent shown
  - c5: emphasise toothbrush shown
  - c6: react tendo idle
  - c7: fx Find the t things!
- 문장 (Int1):
  1. "Look around and find things that begin with t." — c6, c7
  2. "There is a table, a tap, a taxi and a tent." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Tt Cheer
- 배경: bg-04
- 등장: tendo cheer [0.4, 0.78]; granny happy [0.7, 0.78]; tin full [0.12, 0.2]; table shown [0.37, 0.2]; tap shown [0.63, 0.2]; taxi shown [0.88, 0.2]
- 카메라: k1 zoom-out tendo 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx T t!
  - c2: pose tendo cheer
  - c3: emphasise tin full
  - c4: emphasise table shown
  - c5: emphasise tap shown
  - c6: emphasise taxi shown
  - c7: react granny happy
- 문장 (Int1):
  1. "T is for Tendo, the tortoise." — c1, c2
  2. "T is for tomato, ten and tin." — c1, c3
  3. "T is for toad and tumble." — c1
  4. "Clap for T and t!" — c7, k1
- Starter 연결: 1→c1, c2 · 2→c7, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c7, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1 · 4→c1, c4, c5 · 5→c7, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Tendo.' · 대상: tendo · 반응: walk react
- i2: predict, after s3 — 'Will Tendo give Toad a tomato?' · 선택지: No, they are for Granny / Yes, all of them · 정답: No, they are for Granny · 힌트: It is his job.
- i3: tap, after s6 — 'Tap the table.' · 대상: table · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with t?' · 선택지: sun / tomato / map · 정답: tomato · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Ten tomatoes, Tendo!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- T로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 뚜벅뚜벅, s3 개굴, s4 데굴데굴, s5 시장 소리, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 Tendo의 집; bg-02 키 큰 풀 사이 길; bg-03 나무뿌리가 드러난 길; bg-04 읍내 시장 Granny Tumu의 탁자; bg-05 t로 시작하는 물건이 가득한 읍내
- 인물 포즈: tendo idle, walk, trip, pick, happy, cheer; granny count, happy; toad ask
- 핵심 사물: tin full; tomatoes tumbled; tea cup; table shown; tap shown; taxi shown; tent shown; toothbrush shown
- s6 찾기 장면: table, tap, taxi, tent, toothbrush — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 22개 (상한 24개)
