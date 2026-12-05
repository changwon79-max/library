# use-of-worthless-things — Use of Worthless Things — 연출 가이드

*교훈: Even worthless things have their use. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: 친절한 표정의 늙은 랍비 · 포즈: idle, pick-up, hold, show, point, smile
- man — 외형: 슬픈 표정의 남자 · 포즈: sad, sit, listen, smile, walk

## 사물 시트
- rag — 상태: on-floor → held
- pot — 상태: by-window → held → with-flower
- candle — 상태: on-shelf → pointed
- flower — 상태: in-pot

## s1 — The visit
- 배경: bg-01
- 등장: rabbi idle [0.3, 0.6]; man sad [0.7, 0.6]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from right, pose sad
  - c2: pose man sad
  - c3: pose rabbi idle
- 문장 (Int1):
  1. "One day a sad man visited the rabbi in his little house." — c1, c3
  2. "'I am useless,' he said." — c2, k1
  3. "'Nobody needs me at all.'" — c2
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2, k1 · 3→c2
- Int2 연결: 1→c1 · 2→c2

## s2 — The rag
- 배경: bg-01
- 등장: rabbi hold [0.3, 0.6]; man listen [0.7, 0.6]; rag held [0.4, 0.5]
- 카메라: k1 zoom-in rag 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rabbi pick-up
  - c2: pose rabbi hold
  - c3: enter rag from bottom, pose on-floor
  - c4: pose rag held
  - c5: pose man listen
- 문장 (Int1):
  1. "The rabbi picked up an old rag from the floor." — c1, c3, c4
  2. "'This rag looks useless,' he said." — c2
  3. "'But it can still clean the table.'" — c2, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s3 — The pot
- 배경: bg-01
- 등장: rabbi show [0.3, 0.6]; man listen [0.7, 0.6]; pot with-flower [0.4, 0.5]; flower in-pot [0.4, 0.45]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose rabbi show
  - c2: enter pot from right, pose by-window
  - c3: pose pot held
  - c4: pose pot with-flower
  - c5: enter flower from top, pose in-pot
  - c6: pose man listen
- 문장 (Int1):
  1. "Next he showed a broken pot by the window." — c1, c2
  2. "A little flower grew inside it." — c4, c5
  3. "'Even a broken pot can hold beauty,' he said." — c1, c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4, c5
- Int2 연결: 1→c1 · 2→c4 · 3→c1, c4

## s4 — The candle
- 배경: bg-01
- 등장: rabbi point [0.3, 0.6]; man listen [0.7, 0.6]; candle pointed [0.5, 0.4]
- 카메라: k1 pan left 0.2; k2 zoom-in candle 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rabbi point
  - c2: enter candle from top, pose on-shelf
  - c3: pose candle pointed
  - c4: pose man listen
- 문장 (Int1):
  1. "Then the rabbi pointed to an old candle." — c1, c2
  2. "'It is small and old, but it still gives light in the dark.'" — c1, c3, k2
- Starter 연결: 1→c1 · 2→c1, c3
- Easy 연결: 1→c1, c2 · 2→c1, c3, k2
- Int2 연결: 1→c1 · 2→c1, c3

## s5 — The lesson
- 배경: bg-01
- 등장: rabbi smile [0.3, 0.6]; man listen [0.7, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rabbi smile
  - c2: pose man listen
  - c3: emphasise man listen
- 문장 (Int1):
  1. "'You are like these things,' the rabbi said with a kind smile." — c1, k1
  2. "'You have a use too.'" — c1
  3. "'You just have to find it.'" — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c1, c2

## s6 — The departure
- 배경: bg-01
- 등장: rabbi idle [0.3, 0.6]; man smile [0.5, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose man smile
  - c2: pose rabbi idle
  - c3: move man to [0.9, 0.6], pose walk
  - c4: exit man to right
- 문장 (Int1):
  1. "The man smiled and thanked the rabbi." — c1, c2
  2. "He walked home happy, ready to find his own use." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the man find his own use?' · 선택지: Yes, No · 정답: Yes · 힌트: The rabbi shows him worthless things that have use.
- i2: quiz, after s5 — 'What three things did the rabbi show the man?' · 선택지: Rag, pot, candle / Book, pen, paper / Food, water, shelter · 정답: Rag, pot, candle · 힌트: Think of the objects in the house.
- i3: tap, after s2 — 'Tap the rabbi to see him smile.' · 대상: rabbi · 반응: smile react
- i4: tap, after s6 — 'Tap the man to see him walk home.' · 대상: man · 반응: walk react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지혜로운 목소리
- 효과음: s2 헝겊 소리, s3 화분 소리, s4 초 켜는 소리, s6 발걸음 소리

## 일러스트 명세
- 배경 (1장): bg-01 rabbi's little house interior
- 인물 포즈: rabbi idle, pick-up, hold, show, point, smile; man sad, sit, listen, smile, walk
- 핵심 사물: rag on-floor; rag held; pot by-window; pot held; pot with-flower; candle on-shelf; candle pointed; flower in-pot
- 총 파일 수: 20개 (상한 24개)
