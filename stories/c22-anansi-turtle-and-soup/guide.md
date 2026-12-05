# anansi-turtle-and-soup — Anansi, Turtle and Soup — 연출 가이드

*교훈: If you do not share, you lose your own share too. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Anansi — 외형: 거미 모양의 꾀쟁이 · 포즈: idle, cook, smell, sly-smile, point, eat
- turtle — 외형: 등껍질을 가진 거북 · 포즈: idle, hungry, knock, walk, clean-hands

## 사물 시트
- pot — 상태: full → empty
- coat — 상태: worn → with-stones → removed
- stones — 상태: loose → in-pocket → dropped

## s1 — Anansi cooks soup
- 배경: bg-01
- 등장: Anansi cook [0.3, 0.7]
- 카메라: k1 zoom-in pot 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from left, pose cook
  - c2: pose Anansi smell
  - c3: pose Anansi sly-smile
  - c4: fx steam rising from pot
- 문장 (Int1):
  1. "One hot afternoon, Anansi cooked a big pot of soup." — c1
  2. "'What a lovely smell!' said Anansi." — c2, k1
  3. "'I will eat it all by myself,' he said." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2 · 4→c3

## s2 — Turtle arrives hungry
- 배경: bg-02
- 등장: turtle knock [0.6, 0.7]; Anansi idle [0.3, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter turtle from right, pose knock
  - c2: pose turtle hungry
  - c3: pose Anansi idle
- 문장 (Int1):
  1. "Soon there was a knock at the door." — c1, k1
  2. "It was Turtle, and he was very hungry." — c2
  3. "'Hello, Anansi! May I share your soup?' asked Turtle." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s3 — Anansi sends Turtle to river
- 배경: bg-02
- 등장: Anansi point [0.3, 0.7]; turtle clean-hands [0.6, 0.7]
- 카메라: k1 zoom-in Anansi 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Anansi point
  - c2: pose turtle clean-hands
  - c3: emphasise Anansi sly-smile
- 문장 (Int1):
  1. "Anansi pointed down the road to the river." — c1
  2. "'Your hands are too dirty,' he said." — c1, c3
  3. "'Go and wash them first,' said Anansi." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c3 · 2→c1, c2
- Int2 연결: 1→c3 · 2→c1, c2 · 3→c1, c3

## s4 — Turtle walks, Anansi eats
- 배경: bg-01
- 등장: Anansi idle [0.3, 0.7]; turtle walk [0.7, 0.7]
- 카메라: k1 pan right 0.3; k2 zoom-in pot 1.0x → 1.3x 1500ms
- 연출:
  - c1: exit turtle to right
  - c2: pose Anansi eat
  - c3: pose pot empty
  - c4: enter turtle from right, pose clean-hands
- 문장 (Int1):
  1. "Turtle walked slowly to the river." — c1, k1
  2. "While he was away, greedy Anansi ate all the soup." — c2, c3, k2
  3. "When Turtle came back, the pot was empty." — c4, c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, c4 · 2→c4, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c3

## s5 — River invitation
- 배경: bg-03
- 등장: turtle idle [0.3, 0.7]; Anansi idle [0.7, 0.7]
- 카메라: k1 focus stones 1.2x 1200ms
- 연출:
  - c1: enter Anansi from left, pose idle
  - c2: idle turtle idle
  - c3: emphasise turtle idle
  - c4: pose Anansi sly-smile
  - c5: pose stones in-pocket
  - c6: pose coat with-stones
- 문장 (Int1):
  1. "The next day, Turtle waited beside the wide river." — c2
  2. "'Come to my house for dinner, Anansi,' he called." — c1, c3
  3. "'But first, put these stones in your coat pockets,' said Turtle." — c4, c5, c6
- Starter 연결: 1→c3 · 2→c5, c6
- Easy 연결: 1→c2 · 2→c3
- Int2 연결: 1→c2 · 2→c1, c3 · 3→c5, c6, c4

## s6 — Sink and float
- 배경: bg-04
- 등장: Anansi idle [0.5, 0.3]; turtle idle [0.5, 0.7]
- 카메라: k1 zoom-out Anansi 1.3x → 1.0x 2000ms; k2 focus turtle 1.2x 1200ms
- 연출:
  - c1: enter Anansi from top, pose idle
  - c2: move Anansi to [0.5, 0.8], pose idle
  - c3: emphasise Anansi idle
  - c4: idle turtle idle
  - c5: pose coat removed
  - c6: pose stones dropped
  - c7: move Anansi to [0.5, 0.2], pose idle
  - c8: exit Anansi to top
  - c9: fx moral chime
- 문장 (Int1):
  1. "Anansi put the heavy stones in his coat pockets and jumped in." — c1, c2
  2. "'Take off your coat,' said Turtle, 'before you eat.'" — c4, c5
  3. "So Anansi took it off and floated back up hungry." — c6, c7, k1
- Starter 연결: 1→c4, c5 · 2→c7, c8
- Easy 연결: 1→c1, c2 · 2→c4, c5, c7 · 3→c9
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c5, c6, c7 · 4→c8, c9

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Anansi share the soup with Turtle?' · 선택지: Yes, No · 정답: No · 힌트: Anansi wants to eat it all himself.
- i2: tap, after s4 — 'Tap the pot to see it empty.' · 대상: pot · 반응: empty react
- i3: tap, after s5 — 'Tap the stones to fill Anansi coat pockets.' · 대상: stones · 반응: in-pocket react
- i4: quiz, after s6 — 'Why did Anansi float back up?' · 선택지: He took off his coat, He swam hard, The stones fell out · 정답: He took off his coat · 힌트: Turtle told him to remove his coat.

## 오디오
- 내레이션: 영국식 영어, warm storytelling voice
- 효과음: s4 eating sounds, s6 water splash and moral chime

## 일러스트 명세
- 배경 (4장): bg-01 Anansi's kitchen; bg-02 Anansi's front yard; bg-03 wide river bank; bg-04 river bottom
- 인물 포즈: Anansi idle, cook, smell, sly-smile, point, eat; turtle idle, hungry, knock, walk, clean-hands
- 핵심 사물: pot full; pot empty; coat worn; coat with-stones; coat removed; stones loose; stones in-pocket; stones dropped
- 총 파일 수: 23개 (상한 24개)
