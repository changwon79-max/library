# owner-of-the-diamond — The Owner of the Diamond — 연출 가이드

*교훈: Return what you find to its rightful owner. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 험한 손을 가진 가난한 남자 · 포즈: idle, walk, pick-up, hold-diamond, sit-wait, stand, refuse
- merchant — 외형: 부유한 상인 복장의 남자 · 포즈: idle, walk, sad, search, happy, beg

## 사물 시트
- diamond — 상태: in-bag → on-road → in-hand → returned

## s1 — Merchant travels
- 배경: bg-01
- 등장: merchant walk [0.3, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter merchant from left, pose walk
  - c2: move merchant to [0.7, 0.6], pose walk
  - c3: idle merchant walk
- 문장 (Int1):
  1. "A rich merchant travelled to the market one sunny morning." — c1, c2, k1
  2. "In his bag he carried a big, shiny diamond." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2 · 2→c3

## s2 — Diamond falls
- 배경: bg-01
- 등장: merchant walk [0.7, 0.6]; diamond on-road [0.7, 0.7]
- 카메라: k1 zoom-in diamond 1.0x → 1.3x 1500ms
- 연출:
  - c1: move merchant to [0.9, 0.6], pose walk
  - c2: exit merchant to right
  - c3: enter diamond from top, pose on-road
  - c4: pose diamond on-road
  - c5: fx diamond falling sound
- 문장 (Int1):
  1. "The bag had a small hole in it." — c1
  2. "The diamond slipped out and fell onto the road." — c3, c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c3, c4
- Int2 연결: 1→c1 · 2→c3, c4, k1

## s3 — Man finds diamond
- 배경: bg-01
- 등장: man walk [0.2, 0.6]; diamond on-road [0.5, 0.7]
- 카메라: k1 focus man 1.2x 1200ms
- 연출:
  - c1: enter man from left, pose walk
  - c2: move man to [0.5, 0.6], pose walk
  - c3: pose man pick-up
  - c4: react diamond in-hand
  - c5: pose man hold-diamond
  - c6: fx pickup sound
- 문장 (Int1):
  1. "Soon a poor man came walking along the road." — c1, c2
  2. "He saw the diamond and picked it up." — c3, c4, k1
  3. "'What a beautiful stone!' he said." — c5, c6
- Starter 연결: 1→c1
- Easy 연결: 1→c2, c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5, c6

## s4 — Man waits
- 배경: bg-01
- 등장: man sit-wait [0.5, 0.65]; diamond in-hand [0.5, 0.6]
- 카메라: k1 pan left 0.1
- 연출:
  - c1: pose man hold-diamond
  - c2: pose man sit-wait
  - c3: idle man sit-wait
- 문장 (Int1):
  1. "The man thought carefully about the shining stone." — c1
  2. "'This diamond is not mine,' he said." — c1
  3. "So he sat down by the road to wait." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1

## s5 — Merchant returns
- 배경: bg-01
- 등장: man sit-wait [0.5, 0.65]; merchant sad [0.2, 0.6]
- 카메라: k1 zoom-in merchant 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter merchant from left, pose sad
  - c2: move merchant to [0.5, 0.6], pose search
  - c3: pose merchant search
  - c4: react man stand
- 문장 (Int1):
  1. "Later the merchant came back, looking sad and worried." — c1, c2, k1
  2. "'Have you seen my diamond?' he asked." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c3

## s6 — Diamond returned
- 배경: bg-01
- 등장: man stand [0.5, 0.6]; merchant happy [0.5, 0.6]; diamond returned [0.5, 0.55]
- 카메라: k1 focus diamond 1.3x 1200ms
- 연출:
  - c1: pose man hold-diamond
  - c2: react diamond returned
  - c3: pose merchant happy
  - c4: pose merchant beg
- 문장 (Int1):
  1. "'Yes, here it is,' said the man." — c1, c2, k1
  2. "The merchant smiled and offered him a bag of gold." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c1 · 3→c3 · 4→c3, c4

## s7 — Gold refused
- 배경: bg-01
- 등장: man refuse [0.5, 0.6]; merchant happy [0.5, 0.6]; diamond returned [0.5, 0.55]
- 연출:
  - c1: pose man refuse
  - c2: pose merchant happy
  - c3: fx warm feeling sound
- 문장 (Int1):
  1. "'Thank you, but no,' said the man." — c1
  2. "'The diamond belongs to its owner, and that is you.'" — c1, c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c1, c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the man keep the diamond or return it?' · 선택지: Keep it, Return it · 정답: Return it · 힌트: He thinks carefully about the stone.
- i2: tap, after s2 — 'Tap the diamond to see it sparkle.' · 대상: diamond · 반응: on-road react
- i3: tap, after s6 — 'Tap the merchant to see his smile.' · 대상: merchant · 반응: happy react
- i4: quiz, after s5 — 'What did the merchant lose?' · 선택지: His bag, His diamond, His gold · 정답: His diamond · 힌트: He came back searching in the dust.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 다이아몬드 떨어지는 소리, s3 줍는 소리, s7 따뜻한 느낌 소리

## 일러스트 명세
- 배경 (1장): bg-01 dusty road to market
- 인물 포즈: man idle, walk, pick-up, hold-diamond, sit-wait, stand, refuse; merchant idle, walk, sad, search, happy, beg
- 핵심 사물: diamond in-bag; diamond on-road; diamond in-hand; diamond returned
- 총 파일 수: 18개 (상한 24개)
