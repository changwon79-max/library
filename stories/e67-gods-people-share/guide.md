# gods-people-share — God's People Share — 연출 가이드

*교훈: God's people share and care. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- barnabas — 외형: 친절한 얼굴의 남자, 단순한 옷 · 포즈: idle, walk, smile, give
- believer — 외형: 단순한 옷을 입은 신자 · 포즈: idle, pray, share, eat, smile
- neighbour — 외형: 단순한 옷을 입은 이웃 여자 · 포즈: idle, smile, receive
- apostle — 외형: 단순한 옷을 입은 사도 · 포즈: idle, teach, pray, smile

## 사물 시트
- money-bag — 상태: full → shared
- bread — 상태: shared

## s1 — Meeting and praying together
- 배경: bg-01
- 등장: apostle teach [0.35, 0.75]; believer pray [0.65, 0.75]
- 카메라: k1 zoom-in apostle 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter apostle from left, pose teach
  - c2: enter believer from right, pose idle
  - c3: pose believer pray
  - c4: pose apostle pray
- 문장 (Int1):
  1. "The new believers met together every day." — c1, c2, k1
  2. "They listened to the apostles teach about Jesus." — c1
  3. "They prayed together like one big family." — c3, c4
- Starter 연결: 1→c2, k1 · 2→c3
- Easy 연결: 1→c2, k1 · 2→c1, c3
- Int2 연결: 1→c2, k1 · 2→c1 · 3→c3, c4

## s2 — Sharing everything
- 배경: bg-01
- 등장: believer share [0.4, 0.75]; neighbour smile [0.7, 0.75]; bread shared [0.55, 0.65]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose believer share
  - c2: pose neighbour smile
  - c3: emphasise bread shared
  - c4: pose believer smile
- 문장 (Int1):
  1. "They shared everything with one another." — c1, c3
  2. "No one said, 'This is only mine.'" — c1, k1
  3. "They treated each other like family." — c4, c2
- Starter 연결: 1→c1, k1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, c3 · 2→c1, k1 · 3→c4

## s3 — Selling fields to help
- 배경: bg-02
- 등장: believer share [0.35, 0.75]; apostle idle [0.6, 0.75]; neighbour idle [0.8, 0.75]; money-bag full [0.5, 0.7]
- 카메라: k1 zoom-out believer 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter believer from left, pose share
  - c2: emphasise money-bag full
  - c3: pose apostle smile
  - c4: pose neighbour smile
- 문장 (Int1):
  1. "Some believers sold their fields and houses." — c1
  2. "They brought the money to the apostles." — c2, c3
  3. "The apostles gave it to anyone in need." — c4, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, c4, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c4, k1

## s4 — Barnabas brings the money
- 배경: bg-02
- 등장: barnabas walk [0.35, 0.75]; apostle idle [0.65, 0.75]; money-bag full [0.5, 0.7]; believer idle [0.12, 0.75]
- 카메라: k1 focus barnabas 1.2x 1200ms
- 연출:
  - c1: enter barnabas from left, pose walk
  - c2: pose barnabas give
  - c3: emphasise money-bag full
  - c4: pose apostle smile
  - c5: enter believer from left, pose idle
- 문장 (Int1):
  1. "One believer was called Barnabas." — c1, k1, c5
  2. "He sold a field that he owned." — c1
  3. "He brought all the money to the apostles." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1, c5 · 2→c1 · 3→c2, c3

## s5 — Eating together with joy
- 배경: bg-01
- 등장: believer eat [0.4, 0.75]; neighbour smile [0.7, 0.75]; barnabas smile [0.85, 0.75]; bread shared [0.55, 0.65]
- 카메라: k1 zoom-in believer 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose believer eat
  - c2: emphasise bread shared
  - c3: pose believer smile
  - c4: pose neighbour smile
- 문장 (Int1):
  1. "Every day, they ate together in their homes." — c1, c2, k1
  2. "They shared their food with happy hearts." — c2, c3
  3. "They praised and thanked God together." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s6 — No one in need
- 배경: bg-02
- 등장: believer smile [0.35, 0.75]; neighbour smile [0.55, 0.75]; apostle smile [0.75, 0.75]; barnabas smile [0.9, 0.75]
- 카메라: k1 zoom-out believer 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose neighbour smile
  - c2: pose believer share
  - c3: pose apostle smile
  - c4: fx joyful singing and thanksgiving
- 문장 (Int1):
  1. "Because they shared, no one was in need." — c2
  2. "Every widow and neighbour was cared for." — c1, c2
  3. "God added more people to them daily." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c2 · 2→c1 · 3→c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'How will they help people in need?' · 선택지: sell fields and share money / keep everything · 정답: sell fields and share money · 힌트: They share everything they have.
- i2: tap, after s4 — 'Tap the money bag.' · 대상: money-bag · 반응: full react
- i3: tap, after s5 — 'Tap the bread.' · 대상: bread · 반응: shared react
- i4: quiz, after s6 — 'Why was no one in need?' · 선택지: God's people shared / everyone was rich · 정답: God's people shared · 힌트: Remember how they shared.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 조용한 기도 소리, s5 함께 먹는 즐거운 소리, s6 감사 찬양

## 일러스트 명세
- 배경 (2장): bg-01 집 안의 빈 방과 식탁; bg-02 집 앞 빈 마당
- 인물 포즈: barnabas idle, walk, smile, give; believer idle, pray, share, eat, smile; neighbour idle, smile, receive; apostle idle, teach, pray, smile
- 핵심 사물: money-bag full; money-bag shared; bread shared
- 총 파일 수: 21개 (상한 24개)
