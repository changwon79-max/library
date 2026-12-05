# ape-snake-and-ox — The Ape, the Snake and the Ox — 연출 가이드

*교훈: Never forget a kindness. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- ape — 외형: 털이 북슬북슬한 원숭이 · 포즈: idle, feel-pity, whisper-promise, lift-net, smile, wonder, dodge, call-help
- snake — 외형: 비늘이 반짝이는 긴 뱀 · 포즈: caught-in-net, slide-away, promise-kindness, forget-promise, lunge-attack, slither-away
- ox — 외형: 커다란 뿔을 가진 듬직한 소 · 포즈: idle, step-forward, speak-warning, guide-back

## 사물 시트
- net — 상태: spread → caught → lifted → removed

## s1 — Ape finds trapped snake
- 배경: bg-01
- 등장: ape idle [0.3, 0.7]; snake caught-in-net [0.6, 0.6]
- 카메라: k1 zoom-in snake 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ape from left, pose idle
  - c2: enter snake from fade, pose caught-in-net
  - c3: pose ape feel-pity
  - c4: pose ape whisper-promise
  - c5: fx soft hiss sound
- 문장 (Int1):
  1. "The ape saw a snake caught in a net." — c1, c2
  2. "He felt pity for the helpless creature." — c3
  3. "He whispered a gentle promise to help." — c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c2, c5 · 3→c3, c4 · 4→c4, k1

## s2 — Ape frees the snake
- 배경: bg-01
- 등장: ape lift-net [0.4, 0.7]; snake slide-away [0.6, 0.6]
- 카메라: k1 zoom-in ape 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose ape lift-net
  - c2: move snake to [0.8, 0.6], pose slide-away
  - c3: pose ape smile
  - c4: exit snake to right
- 문장 (Int1):
  1. "The ape lifted the net with care." — c1
  2. "The snake slid away, free at last." — c2
  3. "The ape smiled as the snake vanished." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3, k1

## s3 — Snake promises but forgets
- 배경: bg-01
- 등장: snake promise-kindness [0.5, 0.6]; ape wonder [0.3, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose snake promise-kindness
  - c2: pose snake forget-promise
  - c3: pose ape wonder
  - c4: fx wind chime time pass
- 문장 (Int1):
  1. "The snake promised to remember the kindness." — c1
  2. "Soon the snake forgot the promise." — c2, k1
  3. "The ape wondered why the snake changed." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3 · 4→c3, c4

## s4 — Snake threatens ape
- 배경: bg-01
- 등장: snake lunge-attack [0.5, 0.6]; ape dodge [0.3, 0.7]
- 카메라: k1 zoom-in snake 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose snake lunge-attack
  - c2: pose ape dodge
  - c3: pose ape call-help
  - c4: pose ape dodge
- 문장 (Int1):
  1. "The snake lunged at the ape suddenly." — c1, k1
  2. "The ape dodged and called for help." — c2, c3
  3. "The ape trembled but stood his ground." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c1 · 4→c4

## s5 — Ox intervenes
- 배경: bg-01
- 등장: ox step-forward [0.5, 0.6]; snake lunge-attack [0.7, 0.6]; ape dodge [0.3, 0.7]
- 카메라: k1 focus ox 1.2x 1200ms
- 연출:
  - c1: enter ox from left, pose step-forward
  - c2: pose ox speak-warning
  - c3: pose ox speak-warning
  - c4: fx deep voice echo
- 문장 (Int1):
  1. "The ox stepped forward and stopped the snake." — c1, c2, k1
  2. "He told the snake to leave the ape." — c3
  3. "The ox's voice echoed through the trees." — c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4 · 4→c2, c4

## s6 — Ox sends snake home
- 배경: bg-02
- 등장: ox guide-back [0.5, 0.7]; snake slither-away [0.7, 0.7]; ape smile [0.3, 0.7]
- 카메라: k1 zoom-out ox 1.3x → 1.0x 2000ms
- 연출:
  - c1: move ox to [0.4, 0.7], pose guide-back
  - c2: move snake to [0.2, 0.7], pose slither-away
  - c3: exit snake to right
  - c4: pose ape smile
- 문장 (Int1):
  1. "The ox guided the snake back to its hole." — c1, c2
  2. "Peace returned to the forest once more." — c3, k1
  3. "All creatures celebrated the return of peace." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4 · 4→c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the snake keep its promise to the ape?' · 선택지: Yes, No · 정답: No · 힌트: The snake soon forgets.
- i2: quiz, after s4 — 'Who did the ape free from the net?' · 선택지: The snake, The ox, A bird · 정답: The snake · 힌트: Think back to the first scene.
- i3: tap, after s3 — 'Tap the ape to see him wonder.' · 대상: ape · 반응: wonder react
- i4: tap, after s5 — 'Tap the ox to hear its warning.' · 대상: ox · 반응: speak-warning react
- i5: tap, after s6 — 'Tap the snake to see it slither away.' · 대상: snake · 반응: slither-away react

## 오디오
- 내레이션: 영국식 영어, warm and steady voice
- 효과음: s1 net rustle, s2 net lift, s4 lunge sound, s5 deep voice echo, s6 peaceful ambience

## 일러스트 명세
- 배경 (2장): bg-01 forest clearing; bg-02 snake burrow entrance
- 인물 포즈: ape idle, feel-pity, whisper-promise, lift-net, smile, wonder, dodge, call-help; snake caught-in-net, slide-away, promise-kindness, forget-promise, lunge-attack, slither-away; ox idle, step-forward, speak-warning, guide-back
- 핵심 사물: net spread; net caught; net lifted; net removed
- 총 파일 수: 24개 (상한 24개)
