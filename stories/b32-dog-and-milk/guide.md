# dog-and-milk — The Dog and the Milk — 연출 가이드

*교훈: Do not be greedy; share what you have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 먼지 묻은 옷을 입은 나그네 · 포즈: idle, thirsty, happy, kind, worried, shocked, grateful
- dog — 외형: 털이 지저분한 개 · 포즈: idle, run, bark, drink, fall, still

## 사물 시트
- jar — 상태: sealed → opened → with-snake
- bowl — 상태: empty → filled
- snake — 상태: hidden → dead-visible

## s1 — The thirsty traveller
- 배경: bg-01
- 등장: man idle [0.3, 0.65]
- 카메라: k1 pan right 0.2; k2 focus man 1.2x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: pose man thirsty
  - c3: fx hot wind sound
- 문장 (Int1):
  1. "One hot day, a man walked along a dusty road." — c1, k1
  2. "He was very thirsty and had nothing to drink." — c2, c3
  3. "'I am so thirsty,' he said." — c2, k2
- Starter 연결: 1→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2, k2

## s2 — The jar of milk
- 배경: bg-02
- 등장: man happy [0.4, 0.6]; jar sealed [0.65, 0.55]
- 카메라: k1 zoom-in jar 1.0x → 1.3x 1500ms
- 연출:
  - c1: move man to [0.5, 0.6], pose happy
  - c2: pose jar opened
  - c3: pose man happy
  - c4: fx lid lift sound
- 문장 (Int1):
  1. "Soon he saw a big jar under a shady tree." — c1
  2. "It was full of cool, white milk." — c2, c4, k1
  3. "'What a lucky find!' he said." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## s3 — The dog arrives
- 배경: bg-02
- 등장: man kind [0.45, 0.6]; jar opened [0.65, 0.55]; dog run [0.15, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter dog from left, pose run
  - c2: pose dog bark
  - c3: pose man kind
  - c4: fx bark sound
- 문장 (Int1):
  1. "Suddenly a dog ran up and barked at the jar." — c1, c2, k1
  2. "'Woof! Woof!' it barked." — c2, c4
  3. "The man thought the dog wanted some milk." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Sharing the milk
- 배경: bg-02
- 등장: man kind [0.4, 0.6]; dog idle [0.6, 0.7]; jar opened [0.65, 0.55]; bowl empty [0.5, 0.75]
- 카메라: k1 focus bowl 1.2x 1200ms
- 연출:
  - c1: pose man kind
  - c2: pose bowl filled
  - c3: fx pouring sound
- 문장 (Int1):
  1. "'Don't worry, little dog,' said the man kindly." — c1
  2. "'We can share the milk together.'" — c1
  3. "He poured some milk out for the dog." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1 · 3→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## s5 — The dog falls
- 배경: bg-02
- 등장: dog drink [0.55, 0.7]; man worried [0.4, 0.6]; bowl filled [0.5, 0.75]
- 카메라: k1 zoom-in dog 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose dog drink
  - c2: pose dog fall
  - c3: pose dog still
  - c4: pose man worried
  - c5: fx sad howl and thud
- 문장 (Int1):
  1. "The dog drank the milk quickly." — c1
  2. "Then it fell down and lay very still." — c2, c3, k1
  3. "'Oh no!' cried the man." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c3, c5 · 3→c4

## s6 — The dead snake
- 배경: bg-02
- 등장: man shocked [0.4, 0.6]; jar with-snake [0.65, 0.55]; dog still [0.55, 0.7]
- 카메라: k1 zoom-in jar 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose jar with-snake
  - c2: pose man shocked
  - c3: pose man grateful
  - c4: fx gasp sound
- 문장 (Int1):
  1. "Then the man saw a dead snake in the jar." — c1, c2, k1
  2. "The snake had made the milk bad." — c1
  3. "The brave dog had saved his life." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3 · 4→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Why is the dog barking at the jar?' · 선택지: It wants milk, It senses danger, It is angry · 정답: It senses danger · 힌트: The dog looks fiercely at the jar, not the man.
- i2: tap, after s4 — 'Tap the dog to watch him drink.' · 대상: dog · 반응: drink react
- i3: tap, after s5 — 'Tap the man to hear his worry.' · 대상: man · 반응: worried react
- i4: quiz, after s6 — 'What did the man find inside the jar?' · 선택지: A dead snake, Fresh milk, Nothing · 정답: A dead snake · 힌트: The text says he saw a dead snake.
- i5: tap, after s6 — 'Tap the dog to thank him.' · 대상: dog · 반응: still react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 뜨거운 바람 소리, s3 짖는 소리, s4 따르는 소리, s5 슬픈 하울과 둔탁한 소리, s6 헉 하는 소리

## 일러스트 명세
- 배경 (2장): bg-01 dusty road; bg-02 shady tree clearing
- 인물 포즈: man idle, thirsty, happy, kind, worried, shocked, grateful; dog idle, run, bark, drink, fall, still
- 핵심 사물: jar sealed; jar opened; jar with-snake; bowl empty; bowl filled; snake hidden; snake dead-visible
- 총 파일 수: 22개 (상한 24개)
