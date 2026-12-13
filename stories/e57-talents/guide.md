# talents — The Talents — 연출 가이드

*교훈: Use what God gives you well, and do not hide it away. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- master — 외형: 친절한 주인, 긴 겉옷과 허리띠 · 포즈: give, smile, sad
- first-servant — 외형: 밝은 표정의 종, 파란 옷 · 포즈: receive, work, smile
- second-servant — 외형: 차분한 종, 초록 옷 · 포즈: receive, work, smile
- third-servant — 외형: 걱정 많은 종, 갈색 옷 · 포즈: idle, dig, sad

## 사물 시트
- gold-bags — 상태: five → hidden → ten

## s1 — The master gives gold bags
- 배경: bg-01
- 등장: master give [0.3, 0.75]; first-servant receive [0.55, 0.75]; second-servant receive [0.72, 0.75]; third-servant idle [0.88, 0.75]; gold-bags five [0.45, 0.6]
- 카메라: k1 zoom-in master 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter master from left, pose give
  - c2: enter first-servant from right, pose receive
  - c3: enter second-servant from right, pose receive
  - c4: enter third-servant from right, pose idle
  - c5: emphasise gold-bags five
  - c6: react master
- 문장 (Int1):
  1. "Jesus told a story about a kind master." — c1, c5, k1
  2. "The master was going away on a long journey." — c2, c3
  3. "He called three servants and trusted them with gold." — c4, c5, c6
- Starter 연결: 1→c1, c5, k1 · 2→c2, c3, c6
- Easy 연결: 1→c1, c5, k1 · 2→c2, c3, c6
- Int2 연결: 1→c1, c5, k1 · 2→c2, c3 · 3→c4, c5, c6

## s2 — Five, two and one
- 배경: bg-01
- 등장: master give [0.3, 0.75]; first-servant receive [0.55, 0.75]; second-servant receive [0.72, 0.75]; third-servant idle [0.88, 0.75]; gold-bags five [0.6, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose master give
  - c2: emphasise gold-bags five
  - c3: pose second-servant receive
  - c4: emphasise gold-bags five
  - c5: pose third-servant idle
- 문장 (Int1):
  1. "The first servant received five bags of gold." — c1, c2
  2. "The second servant received two bags of gold." — c3, c4, k1
  3. "The third servant received one bag of gold." — c5
- Starter 연결: 1→c1, c2, k1 · 2→c3, c4
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5

## s3 — Two servants work hard
- 배경: bg-02
- 등장: first-servant work [0.4, 0.75]; second-servant work [0.65, 0.75]; gold-bags ten [0.5, 0.6]
- 카메라: k1 zoom-out first-servant 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter first-servant from left, pose work
  - c2: enter second-servant from right, pose work
  - c3: emphasise gold-bags ten
  - c4: fx cheerful market sounds
  - c5: react first-servant
- 문장 (Int1):
  1. "The first servant worked hard and traded wisely." — c1, c4
  2. "The second servant also worked hard every day." — c2
  3. "Their gold grew until it was twice as much." — c3, k1, c5
- Starter 연결: 1→c1, c4 · 2→c2, k1, c5
- Easy 연결: 1→c1, c4 · 2→c2, k1, c5
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, k1, c5

## s4 — One servant hides his bag
- 배경: bg-03
- 등장: third-servant dig [0.5, 0.75]; gold-bags hidden [0.65, 0.85]; master give [0.12, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter third-servant from left, pose idle
  - c2: pose third-servant dig
  - c3: emphasise gold-bags hidden
  - c4: fx soft digging sounds
  - c5: enter master from left, pose give
- 문장 (Int1):
  1. "But the third servant was afraid to try." — c1, k1
  2. "He dug a deep hole in the ground." — c2, c4
  3. "Then he hid his master's gold inside it." — c3, c5
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c2, c4
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3, c5

## s5 — The master comes home
- 배경: bg-04
- 등장: master smile [0.3, 0.75]; first-servant smile [0.55, 0.75]; second-servant smile [0.75, 0.75]; gold-bags ten [0.45, 0.6]
- 카메라: k1 zoom-in master 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter master from left, pose smile
  - c2: pose first-servant smile
  - c3: emphasise gold-bags ten
  - c4: pose second-servant smile
  - c5: emphasise gold-bags ten
- 문장 (Int1):
  1. "After a long time, the master came home." — c1, k1
  2. "The first servant brought ten bags of gold." — c2, c3
  3. "The second servant brought four bags of gold." — c4, c5
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5

## s6 — Well done, good servants
- 배경: bg-04
- 등장: master smile [0.3, 0.75]; first-servant smile [0.55, 0.75]; third-servant sad [0.8, 0.75]; gold-bags hidden [0.7, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose master smile
  - c2: pose first-servant smile
  - c3: enter third-servant from right, pose sad
  - c4: pose master sad
  - c5: emphasise gold-bags hidden
- 문장 (Int1):
  1. "'Well done, good and faithful servants!' said the master." — c1, c2
  2. "But the third servant brought back only one bag." — c3, c5, k1
  3. "The master was sad, because the gift was hidden." — c4
- Starter 연결: 1→c1, c2, k1 · 2→c3, c5
- Easy 연결: 1→c1, c2, k1 · 2→c3, c5
- Int2 연결: 1→c1, c2 · 2→c3, c5, k1 · 3→c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the gold bags.' · 대상: gold-bags · 반응: five react
- i2: predict, after s3 — 'What will the third servant do?' · 선택지: work with his gold / hide his gold · 정답: hide his gold · 힌트: He feels afraid.
- i3: tap, after s5 — 'Tap the happy master.' · 대상: master · 반응: smile react
- i4: quiz, after s6 — 'How many bags did the first servant bring back?' · 선택지: ten bags / two bags · 정답: ten bags · 힌트: He started with five bags.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 시장 소리, s4 흙 파는 소리

## 일러스트 명세
- 배경 (4장): bg-01 주인의 집 마당, 빈 장소; bg-02 시장 거리, 빈 가게들; bg-03 나무와 흙밭이 있는 빈 정원; bg-04 주인의 집 안 큰 방, 빈 장소
- 인물 포즈: master give, smile, sad; first-servant receive, work, smile; second-servant receive, work, smile; third-servant idle, dig, sad
- 핵심 사물: gold-bags five; gold-bags hidden; gold-bags ten
- 총 파일 수: 19개 (상한 24개)
