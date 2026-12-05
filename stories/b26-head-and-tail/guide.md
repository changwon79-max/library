# head-and-tail — The Head and the Tail — 연출 가이드

*교훈: When you quarrel, you both lose. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- head — 외형: snake's head with eyes · 포즈: idle, lead, speak, shake, listen, happy, follow
- tail — 외형: snake's tail without eyes · 포즈: idle, follow, complain, lead-blind, sorry, happy, refuse

## 사물 시트
- 없음

## s1 — Morning travel
- 배경: bg-01
- 등장: head lead [0.3, 0.5]; tail follow [0.6, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter head from left, pose lead
  - c2: enter tail from left, pose follow
  - c3: move head to [0.5, 0.5], pose lead
  - c4: move tail to [0.7, 0.5], pose follow
- 문장 (Int1):
  1. "One warm morning, a long snake walked through the tall grass." — c1, c2
  2. "Its head led the way, and its tail followed behind." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, c4

## s2 — Tail complains
- 배경: bg-01
- 등장: head lead [0.3, 0.5]; tail complain [0.6, 0.5]
- 카메라: k1 focus tail 1.2x 1200ms
- 연출:
  - c1: pose tail complain
  - c2: pose head shake
  - c3: pose head speak
- 문장 (Int1):
  1. "Soon the tail complained, 'I want to go first for once.'" — c1
  2. "The head replied, 'But I can see the path ahead.'" — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## s3 — Head explains
- 배경: bg-01
- 등장: head speak [0.3, 0.5]; tail refuse [0.6, 0.5]
- 연출:
  - c1: pose head speak
  - c2: pose head speak
  - c3: pose tail refuse
- 문장 (Int1):
  1. "'I have eyes, so I must lead,' said the head." — c1
  2. "The tail did not want to listen at all." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Swap places
- 배경: bg-01
- 등장: head speak [0.3, 0.5]; tail complain [0.6, 0.5]
- 연출:
  - c1: pose head speak
  - c2: pose tail complain
  - c3: move tail to [0.2, 0.5], pose lead-blind
  - c4: move head to [0.5, 0.5], pose follow
- 문장 (Int1):
  1. "The head and the tail quarrelled all afternoon in the sun." — c1, c2
  2. "At last, they agreed to swap places." — c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c2 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c3, c4

## s5 — Into the hole
- 배경: bg-02
- 등장: tail lead-blind [0.3, 0.5]; head follow [0.6, 0.5]
- 카메라: k1 zoom-in tail 1.0x → 1.3x 1500ms
- 연출:
  - c1: move tail to [0.5, 0.7], pose lead-blind
  - c2: move head to [0.5, 0.8], pose follow
  - c3: pose head idle
  - c4: pose tail idle
- 문장 (Int1):
  1. "The blind tail pulled the snake into a deep hole." — c1, c2
  2. "The poor snake was stuck in the dark." — c3, c4
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, c4

## s6 — Apology
- 배경: bg-02
- 등장: tail sorry [0.3, 0.5]; head listen [0.6, 0.5]
- 연출:
  - c1: pose tail sorry
  - c2: pose tail sorry
  - c3: pose head listen
- 문장 (Int1):
  1. "'I am sorry,' cried the tail." — c1
  2. "'Please lead us home again, dear head.'" — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s7 — Safe home
- 배경: bg-01
- 등장: head lead [0.3, 0.5]; tail follow [0.6, 0.5]
- 카메라: k1 zoom-out head 1.3x → 1.0x 2000ms
- 연출:
  - c1: move head to [0.5, 0.5], pose lead
  - c2: move tail to [0.7, 0.5], pose follow
  - c3: pose head happy
  - c4: pose tail happy
- 문장 (Int1):
  1. "The kind head led the snake out of the hole." — c1, c2
  2. "Then they travelled home together, slowly and safely." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'Will the tail lead the snake safely?' · 선택지: Yes, No · 정답: No · 힌트: The tail has no eyes.
- i2: quiz, after s5 — 'Why did the snake fall into the hole?' · 선택지: The tail was blind, The hole was hidden, The head pushed them · 정답: The tail was blind · 힌트: The tail had no eyes.
- i3: tap, after s1 — 'Tap the head to see it lead.' · 대상: head · 반응: lead react
- i4: tap, after s7 — 'Tap the tail to see it happy.' · 대상: tail · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, gentle storytelling voice
- 효과음: s5 falling sound, s7 happy sound

## 일러스트 명세
- 배경 (2장): bg-01 grassy meadow path; bg-02 deep dark hole
- 인물 포즈: head idle, lead, speak, shake, listen, happy, follow; tail idle, follow, complain, lead-blind, sorry, happy, refuse
- 핵심 사물: 없음
- 총 파일 수: 16개 (상한 24개)
