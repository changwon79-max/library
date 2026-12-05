# one-metre-fence — The One-Metre Fence — 연출 가이드

*교훈: Respect the boundary between you and your neighbour. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 작은 집 뒤 정원을 가꾸는 남자 · 포즈: idle, wave, build, water, sad, think, happy
- neighbour — 외형: 옆집에 사는 이웃 남자 · 포즈: idle, wave, sad, happy

## 사물 시트
- fence — 상태: tall → low

## s1 — The friendly neighbours
- 배경: bg-01
- 등장: man idle [0.3, 0.7]; neighbour idle [0.7, 0.7]
- 카메라: k1 zoom-in neighbour 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: enter neighbour from right, pose idle
  - c3: pose man wave
  - c4: pose neighbour wave
- 문장 (Int1):
  1. "A man and his neighbour lived side by side." — c1, c2
  2. "Each morning they greeted each other across their gardens." — c3, c4
  3. "'What lovely roses you have!' said the neighbour." — c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c3, c4, k1

## s2 — The tall fence
- 배경: bg-01
- 등장: man build [0.5, 0.7]; fence tall [0.5, 0.5]
- 카메라: k1 zoom-in fence 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fence from pop, pose tall
  - c2: pose man build
  - c3: pose man happy
- 문장 (Int1):
  1. "One day the man built a very tall fence." — c1, c2
  2. "It stood between the two gardens like a grey wall." — c1, k1
  3. "'Now my garden is private,' he said." — c3
- Starter 연결: 1→c1, c2 · 2→c1, k1
- Easy 연결: 1→c1, c2 · 2→c1, k1
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c3

## s3 — The blocked view
- 배경: bg-01
- 등장: man water [0.3, 0.7]; fence tall [0.5, 0.5]
- 연출:
  - c1: pose man water
  - c2: emphasise fence tall
  - c3: fx quiet ambience
- 문장 (Int1):
  1. "The tall fence blocked the view between the two gardens." — c2
  2. "The man could not see the flowers next door." — c1
  3. "His garden felt dark and quiet." — c1, c3
- Starter 연결: 1→c2
- Easy 연결: 1→c2 · 2→c1
- Int2 연결: 1→c2 · 2→c1

## s4 — Sad neighbours
- 배경: bg-01
- 등장: man sad [0.3, 0.7]; neighbour sad [0.7, 0.7]; fence tall [0.5, 0.5]
- 연출:
  - c1: pose man sad
  - c2: pose neighbour sad
  - c3: fx sad atmosphere
- 문장 (Int1):
  1. "The neighbours stopped greeting each other." — c1, c2
  2. "'He does not speak to me,' the man thought sadly." — c1
  3. "Both of them felt sad and alone." — c1, c2, c3
- Starter 연결: 1→c1, c2 · 2→c1, c2, c3
- Easy 연결: 1→c1, c2 · 2→c1, c2, c3
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1, c2, c3

## s5 — The low fence
- 배경: bg-01
- 등장: man think [0.3, 0.7]; fence tall [0.5, 0.5]
- 카메라: k1 focus fence 1.2x 1200ms
- 연출:
  - c1: pose man think
  - c2: pose fence low
  - c3: pose man happy
- 문장 (Int1):
  1. "One evening the man looked hard at the tall fence." — c1
  2. "'A fence should mark my garden, not hide my neighbour,' he said." — c1
  3. "The next day he made the fence one metre high." — c2, k1
- Starter 연결: 1→c2 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c1 · 3→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c1 · 4→c2, k1

## s6 — Friends again
- 배경: bg-01
- 등장: man happy [0.3, 0.7]; neighbour happy [0.7, 0.7]; fence low [0.5, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose man wave
  - c2: pose neighbour wave
  - c3: react man happy
  - c4: react neighbour happy
- 문장 (Int1):
  1. "Now the neighbours could see each other over the low fence." — c1, c2
  2. "'Good morning!' they called, waving happily." — c1, c2, k1
  3. "Soon they shared flowers and stories and became good friends again." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1, c2, k1 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the tall fence make the man happy?' · 선택지: Yes, No · 정답: No · 힌트: The fence blocks the friendly view.
- i2: quiz, after s4 — 'What did the tall fence block?' · 선택지: The view, The sun, The birds · 정답: The view · 힌트: The tall fence blocked the view between the two gardens.
- i3: tap, after s1 — 'Tap the man to wave.' · 대상: man · 반응: wave react
- i4: tap, after s6 — 'Tap the neighbour to wave.' · 대상: neighbour · 반응: wave react

## 오디오
- 내레이션: 영국식 영어, warm gentle voice
- 효과음: s2 hammering sound, s5 fence lowering sound, s6 cheerful chime

## 일러스트 명세
- 배경 (1장): bg-01 two gardens side by side
- 인물 포즈: man idle, wave, build, water, sad, think, happy; neighbour idle, wave, sad, happy
- 핵심 사물: fence tall; fence low
- 총 파일 수: 14개 (상한 24개)
