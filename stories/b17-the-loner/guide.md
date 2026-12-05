# loner — The Loner — 연출 가이드

*교훈: Be kind to those who are alone. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 조용한 남자, 작은 회색 집 가장자리에 삼 · 포즈: sad, walk, eat, look-down, hesitate, smile, greet, sit
- neighbour — 외형: 친절한 이웃, 옆집에 삼 · 포즈: idle, wave, smile, invite, serve
- villagers — 외형: 마을 사람들, 시장과 골목에 삼 · 포즈: idle, turn-away, welcome

## 사물 시트
- soup — 상태: not-made → made → shared
- door — 상태: closed → open

## s1 — Quiet man at village edge
- 배경: bg-01
- 등장: man sad [0.5, 0.7]; villagers idle [0.3, 0.6]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose sad
  - c2: enter villagers from right, pose idle
  - c3: pose villagers turn-away
- 문장 (Int1):
  1. "A quiet man lived in a small house at the edge of the village." — c1
  2. "He had no family and no friends." — c1, k1
  3. "Every day he felt very alone." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s2 — Man eats and walks alone
- 배경: bg-02
- 등장: man eat [0.4, 0.7]; man walk [0.6, 0.7]; villagers turn-away [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose man eat
  - c2: move man to [0.6, 0.7], pose walk
  - c3: react villagers turn-away
- 문장 (Int1):
  1. "He ate his supper alone and walked by himself." — c1
  2. "People passed him by." — c2, k1
  3. "Nobody ever said 'Hello' to him." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2, c3

## s3 — New neighbour greets him
- 배경: bg-01
- 등장: man look-down [0.4, 0.7]; neighbour wave [0.6, 0.7]
- 카메라: k1 zoom-in neighbour 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter neighbour from right, pose wave
  - c2: pose man look-down
  - c3: emphasise neighbour smile
- 문장 (Int1):
  1. "One day a friendly neighbour moved in next door." — c1
  2. "'Hello!' she said with a big smile." — c1, k1
  3. "The man looked up, shy and quiet." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s4 — Neighbour invites for soup
- 배경: bg-01
- 등장: man hesitate [0.4, 0.7]; neighbour invite [0.6, 0.7]
- 연출:
  - c1: pose neighbour smile
  - c2: pose neighbour invite
  - c3: pose man hesitate
  - c4: fx soup made
- 문장 (Int1):
  1. "Every morning she greeted him kindly." — c1
  2. "'Would you like some warm soup?' she asked." — c2, c4
  3. "The shy man said yes at last." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## s5 — Soup and talk by fire
- 배경: bg-03
- 등장: man sit [0.4, 0.6]; neighbour serve [0.6, 0.6]
- 카메라: k1 focus man 1.2x 1200ms
- 연출:
  - c1: pose man sit
  - c2: pose neighbour serve
  - c3: emphasise man smile
  - c4: fx fire glow
- 문장 (Int1):
  1. "They sat by the fire and shared the hot soup." — c4
  2. "They talked and laughed together." — c1, c2
  3. "For the first time, the man smiled." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3, k1

## s6 — Door open, village welcomes
- 배경: bg-01
- 등장: man greet [0.5, 0.7]; villagers welcome [0.3, 0.6]; villagers welcome [0.7, 0.6]
- 카메라: k1 zoom-out man 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose man greet
  - c2: react villagers welcome
  - c3: fx door open
- 문장 (Int1):
  1. "The next day the man opened his door." — c1, c3
  2. "'Come in, please!' he said to everyone." — c2
  3. "The village welcomed him, and he was never lonely again." — c1, c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c1, c3 · 3→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c1, c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the man accept the neighbour's kindness?' · 선택지: Yes, No · 정답: Yes · 힌트: Her smile is hard to refuse.
- i2: tap, after s2 — 'Tap the man to see him walk alone.' · 대상: man · 반응: walk react
- i3: tap, after s5 — 'Tap the soup to share it.' · 대상: soup · 반응: shared react
- i4: quiz, after s6 — 'What did the man learn at the end?' · 선택지: A lonely heart opens with kindness, Being alone is better, Soup is tasty · 정답: A lonely heart opens with kindness · 힌트: The last sentence tells you.

## 오디오
- 내레이션: 영국식 영어, 부드럽고 따뜻한 목소리
- 효과음: s4 수프 끓는 소리, s5 벽난로 타는 소리, s6 문 열리는 소리

## 일러스트 명세
- 배경 (3장): bg-01 small grey house at village edge; bg-02 village lane with market; bg-03 neighbour house interior by fire
- 인물 포즈: man sad, walk, eat, look-down, hesitate, smile, greet, sit; neighbour idle, wave, smile, invite, serve; villagers idle, turn-away, welcome
- 핵심 사물: soup not-made; soup made; soup shared; door closed; door open
- 총 파일 수: 24개 (상한 24개)
