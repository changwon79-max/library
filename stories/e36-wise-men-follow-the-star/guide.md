# wise-men-follow-the-star — The Wise Men Follow the Star — 연출 가이드

*교훈: Wise people seek Jesus. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wise-men — 외형: 화려한 옷을 입은 박사들 무리 · 포즈: idle, point, bow, cheer
- mary — 외형: 긴 갈색 머리, 파란 옷 · 포즈: idle, smile, hold-baby
- baby-jesus — 외형: 포대기에 싸인 아기 · 포즈: sleep, smile
- king-herod — 외형: 왕관과 화려한 옷을 입은 왕 · 포즈: idle, angry
- camel — 외형: 짐을 실은 낙타 · 포즈: idle, walk

## 사물 시트
- star — 상태: shine → stop
- gifts — 상태: carried → given

## s1 — A new star in the sky
- 배경: bg-01
- 등장: wise-men point [0.45, 0.75]; star shine [0.7, 0.25]
- 카메라: k1 zoom-in star 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wise-men from left, pose idle
  - c2: pose wise-men point
  - c3: emphasise star shine
- 문장 (Int1):
  1. "Far away in the east, wise men studied the stars." — c1
  2. "One night they saw a bright new star." — c2, c3, k1
  3. "'A new king is born!' they said." — c2
- Starter 연결: 1→c1, c2 · 2→c3, k1
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c2

## s2 — The long journey
- 배경: bg-02
- 등장: wise-men idle [0.4, 0.75]; camel walk [0.65, 0.75]; gifts carried [0.65, 0.6]; star shine [0.12, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter wise-men from left, pose idle
  - c2: enter camel from left, pose walk
  - c3: fx camel bells and footsteps
  - c4: enter star from fade
  - c5: react wise-men
- 문장 (Int1):
  1. "The wise men packed precious gifts for the king." — c1
  2. "They travelled a long way on their camels." — c2, c3, k1
  3. "The star went ahead of them." — c1, c4, c5
- Starter 연결: 1→c1, c2 · 2→c2, c3, c5
- Easy 연결: 1→c1, c2 · 2→c2, c3, c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c1, c4, c5

## s3 — Asking in Jerusalem
- 배경: bg-03
- 등장: wise-men idle [0.35, 0.75]; king-herod idle [0.65, 0.75]
- 카메라: k1 zoom-out wise-men 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter wise-men from left, pose idle
  - c2: pose king-herod idle
  - c3: pose king-herod angry
- 문장 (Int1):
  1. "At last they arrived in Jerusalem." — c1
  2. "'Where is the baby who is born king?' they asked." — c1, c2
  3. "King Herod was troubled when he heard this." — c3, k1
- Starter 연결: 1→c1 · 2→c1, c2, k1
- Easy 연결: 1→c1 · 2→c1, c2, k1
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, k1

## s4 — The star stops over the house
- 배경: bg-04
- 등장: wise-men cheer [0.4, 0.75]; star stop [0.65, 0.25]; camel idle [0.8, 0.75]
- 카메라: k1 zoom-in star 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wise-men from left, pose idle
  - c2: pose wise-men cheer
  - c3: emphasise star stop
- 문장 (Int1):
  1. "The star led them to Bethlehem." — c1
  2. "It stopped over the house where Jesus was." — c3, k1
  3. "The wise men were filled with great joy." — c2
- Starter 연결: 1→c3, k1 · 2→c2
- Easy 연결: 1→c3, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c3, k1 · 3→c2

## s5 — Worship and gifts
- 배경: bg-05
- 등장: wise-men bow [0.35, 0.75]; mary hold-baby [0.6, 0.75]; baby-jesus smile [0.7, 0.7]; gifts given [0.45, 0.8]
- 카메라: k1 zoom-in baby-jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wise-men bow
  - c2: pose mary smile
  - c3: emphasise gifts given
- 문장 (Int1):
  1. "Inside, they saw Jesus with his mother Mary." — c2, k1
  2. "They bowed down and worshipped him." — c1
  3. "They gave him gold, frankincense and myrrh." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c2, k1 · 2→c1 · 3→c3

## s6 — Home by another road
- 배경: bg-02
- 등장: wise-men idle [0.4, 0.75]; camel walk [0.65, 0.75]; king-herod idle [0.12, 0.75]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose wise-men idle
  - c2: move camel to [0.2, 0.75], pose walk
  - c3: fx quiet night journey
  - c4: enter king-herod from left, pose idle
- 문장 (Int1):
  1. "That night, God warned them in a dream." — c1
  2. "'Do not go back to Herod,' God said." — c1
  3. "So they went home by another road." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c4 · 3→c2, c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the star.' · 대상: star · 반응: shine react
- i2: predict, after s3 — 'Where will the star lead them?' · 선택지: to Jesus in Bethlehem / back to their home · 정답: to Jesus in Bethlehem · 힌트: The star goes ahead of them.
- i3: tap, after s5 — 'Tap the gifts.' · 대상: gifts · 반응: given react
- i4: quiz, after s6 — 'What gifts did they bring?' · 선택지: gold, frankincense and myrrh / toys and sweets · 정답: gold, frankincense and myrrh · 힌트: They were precious treasures.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 낙타 방울 소리, s5 조용한 경배

## 일러스트 명세
- 배경 (5장): bg-01 밤하늘과 먼 언덕; bg-02 사막 길; bg-03 궁전 안 방; bg-04 베들레헴 집 앞 거리; bg-05 집 안 방
- 인물 포즈: wise-men idle, point, bow, cheer; mary idle, smile, hold-baby; baby-jesus sleep, smile; king-herod idle, angry; camel idle, walk
- 핵심 사물: star shine; star stop; gifts carried; gifts given
- 총 파일 수: 22개 (상한 24개)
