# gossip-like-feathers — Gossip Like Feathers — 연출 가이드

*교훈: Words, once spoken, cannot be taken back. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷차림의 성인 남성 · 포즈: idle, walk, sorry, take, open, search, bow, smile, surprise, sad
- rabbi — 외형: 지혜로운 노인, 수염과 전통 의상 · 포즈: idle, listen, nod, give, teach

## 사물 시트
- feather-pillow — 상태: full → opened → empty
- feathers — 상태: inside → flying → scattered

## s1 — The visit
- 배경: bg-01
- 등장: man idle [0.3, 0.7]; rabbi idle [0.7, 0.6]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: enter rabbi from right, pose idle
  - c3: pose man sorry
  - c4: pose rabbi listen
  - c5: pose rabbi nod
- 문장 (Int1):
  1. "A man visited the wise rabbi and asked for help." — c1, c2
  2. "He felt sorry because he had spread gossip in the village." — c3, k1
  3. "The rabbi listened and nodded." — c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c4 · 4→c5

## s2 — The pillow
- 배경: bg-01
- 등장: man take [0.4, 0.7]; rabbi give [0.6, 0.6]
- 카메라: k1 focus feather-pillow 1.2x 1200ms
- 연출:
  - c1: pose rabbi give
  - c2: pose man take
  - c3: move man to [0.8, 0.7], pose walk
- 문장 (Int1):
  1. "The rabbi gave him a soft pillow full of feathers." — c1, c2, k1
  2. "'Take this pillow outside and open it,' said the rabbi." — c1
  3. "The man took the pillow and walked into the garden." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s3 — Feathers fly
- 배경: bg-02
- 등장: man open [0.5, 0.65]
- 연출:
  - c1: pose man open
  - c2: react feathers flying
  - c3: fx gentle wind sound
- 문장 (Int1):
  1. "He opened the pillow, and the feathers flew into the wind." — c1, c2
  2. "A soft wind carried them high into the sky." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c2

## s4 — The task
- 배경: bg-01
- 등장: man smile [0.3, 0.7]; rabbi teach [0.7, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose smile
  - c2: pose rabbi teach
  - c3: pose man surprise
- 문장 (Int1):
  1. "The man came back to the rabbi with a smile." — c1
  2. "'Now go and gather every feather,' said the rabbi." — c2, k1
  3. "The man looked at him in surprise." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c2

## s5 — The search
- 배경: bg-03
- 등장: man search [0.5, 0.7]
- 연출:
  - c1: move man to [0.3, 0.7], pose search
  - c2: move man to [0.7, 0.7], pose search
  - c3: pose man sad
  - c4: fx wind sound
- 문장 (Int1):
  1. "He ran to catch the feathers, but they were gone." — c1, c2
  2. "They had flown far away over the fields and roofs." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c3

## s6 — The lesson
- 배경: bg-01
- 등장: man bow [0.4, 0.7]; rabbi teach [0.6, 0.6]
- 카메라: k1 zoom-out rabbi 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose rabbi teach
  - c2: pose man bow
  - c3: fx soft chime sound
- 문장 (Int1):
  1. "'Words are like feathers,' said the rabbi." — c1
  2. "'Once you speak them, you cannot take them back.'" — c1
  3. "The man promised to speak with care from that day." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3 · 4→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will happen when the man opens the pillow?' · 선택지: Feathers fly away, Feathers stay in pillow, Pillow disappears · 정답: Feathers fly away · 힌트: The rabbi said to open it in the wind.
- i2: tap, after s3 — 'Tap the feathers to watch them fly.' · 대상: feathers · 반응: flying react
- i3: quiz, after s5 — 'What did the rabbi say words are like?' · 선택지: Feathers, Stones, Water · 정답: Feathers · 힌트: The rabbi spoke in the first scene.
- i4: tap, after s6 — 'Tap the man to hear his promise.' · 대상: man · 반응: bow react

## 오디오
- 내레이션: 영국식 영어, 차분하고 지혜로운 목소리
- 효과음: s3 부드러운 바람 소리, s5 바람 소리, s6 부드러운 종소리

## 일러스트 명세
- 배경 (3장): bg-01 rabbi study; bg-02 garden; bg-03 village fields
- 인물 포즈: man idle, walk, sorry, take, open, search, bow, smile, surprise, sad; rabbi idle, listen, nod, give, teach
- 핵심 사물: feather-pillow full; feather-pillow opened; feather-pillow empty; feathers inside; feathers flying; feathers scattered
- 총 파일 수: 24개 (상한 24개)
