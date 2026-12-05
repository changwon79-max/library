# what-is-true-happiness — What Is True Happiness? — 연출 가이드

*교훈: True happiness is found in what you already have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: ordinary man in simple clothes · 포즈: idle, worried, pleading, shocked, happy
- rabbi — 외형: wise old man with beard · 포즈: idle, thinking, advising, smiling

## 사물 시트
- goat — 상태: outside → inside → outside
- cow — 상태: outside → inside → outside
- chickens — 상태: outside → inside → outside

## s1 — The unhappy house
- 배경: bg-01
- 등장: man worried [0.5, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose worried
  - c2: emphasise man worried
- 문장 (Int1):
  1. "Long ago, a man lived in a small house with his big family." — c1
  2. "The house was noisy and crowded, and the man was not happy." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1

## s2 — The rabbi's advice
- 배경: bg-02
- 등장: man pleading [0.3, 0.7]; rabbi thinking [0.7, 0.7]
- 카메라: k1 pan right 0.3; k2 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose pleading
  - c2: enter rabbi from right, pose idle
  - c3: pose man pleading
  - c4: pose rabbi thinking
  - c5: pose rabbi advising
- 문장 (Int1):
  1. "One day, the man went to see the rabbi." — c1, c2
  2. "'Rabbi, my house is too small. Please help me,' he said." — c3
  3. "The rabbi thought and said, 'Go home and bring your goat inside.'" — c4, c5, k2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c5

## s3 — The goat comes in
- 배경: bg-03
- 등장: man shocked [0.5, 0.6]; goat inside [0.6, 0.6]
- 카메라: k1 zoom-in goat 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose goat inside
  - c2: emphasise goat inside
  - c3: pose man shocked
  - c4: fx crash and bleat sounds
- 문장 (Int1):
  1. "The man brought his goat into the house." — c1
  2. "The goat jumped on the table and ate everything." — c2, k1
  3. "'This is worse!' cried the man." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — The crowded house
- 배경: bg-03
- 등장: man worried [0.5, 0.6]; goat inside [0.3, 0.6]; cow inside [0.7, 0.6]; chickens inside [0.5, 0.4]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: pose cow inside
  - c2: pose chickens inside
  - c3: emphasise man worried
  - c4: fx clucking and mooing sounds
- 문장 (Int1):
  1. "The rabbi then said, 'Bring in your chickens and cow too.'" — c1, c2
  2. "Soon the house was full of noisy animals everywhere." — c1, c2, k1
  3. "The man could not sleep or eat." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Back to the rabbi
- 배경: bg-02
- 등장: man pleading [0.3, 0.7]; rabbi smiling [0.7, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms; k2 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose pleading
  - c2: enter rabbi from right, pose smiling
  - c3: pose man pleading
  - c4: pose rabbi advising
- 문장 (Int1):
  1. "The man ran back to the rabbi's house." — c1
  2. "'Rabbi, please, I cannot live like this!' he cried." — c3, k1
  3. "The rabbi smiled and said, 'Go home and send all the animals out.'" — c2, c4, k2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c4

## s6 — The quiet house
- 배경: bg-03
- 등장: man happy [0.5, 0.7]; goat outside [0.2, 0.7]; cow outside [0.8, 0.7]; chickens outside [0.5, 0.5]
- 카메라: k1 zoom-out man 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose goat outside
  - c2: pose cow outside
  - c3: pose chickens outside
  - c4: pose man happy
  - c5: emphasise man happy
- 문장 (Int1):
  1. "The man sent all the animals outside." — c1, c2, c3
  2. "The house felt quiet and big again." — c4, k1
  3. "'Now I see,' the man said. 'My house is a happy home.'" — c5
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c4 · 3→c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the man to see his worry.' · 대상: man · 반응: worried react
- i2: predict, after s2 — 'What will the rabbi tell the man to do?' · 선택지: Bring in animals, Build a bigger house, Move away · 정답: Bring in animals · 힌트: The rabbi gives strange advice.
- i3: tap, after s3 — 'Tap the goat to see the mess.' · 대상: goat · 반응: inside react
- i4: quiz, after s5 — 'What did the rabbi say to do with the animals?' · 선택지: Keep them inside, Send them outside, Sell them · 정답: Send them outside · 힌트: The rabbi smiled and gave the answer.
- i5: tap, after s6 — 'Tap the man to celebrate.' · 대상: man · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지혜로운 목소리
- 효과음: s3 충돌 소리와 염소 울음, s4 닭 울음소리와 소 울음소리

## 일러스트 명세
- 배경 (3장): bg-01 small house exterior; bg-02 rabbi's home; bg-03 house interior
- 인물 포즈: man idle, worried, pleading, shocked, happy; rabbi idle, thinking, advising, smiling
- 핵심 사물: goat outside; goat inside; cow outside; cow inside; chickens outside; chickens inside
- 총 파일 수: 18개 (상한 24개)
