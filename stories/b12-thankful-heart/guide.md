# thankful-heart — A Thankful Heart — 연출 가이드

*교훈: Be thankful for what you have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 가난한 남자, 평범한 옷 · 포즈: idle, sad, tired, happy, complain, run, listen
- rabbi — 외형: 지혜로운 랍비, 전통 복장 · 포즈: idle, listen, speak, smile
- goat — 외형: 염소 · 포즈: idle, eat, messy
- cow — 외형: 소 · 포즈: idle, stand

## 사물 시트
- 없음

## s1 — The tiny house
- 배경: bg-01
- 등장: man idle [0.5, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: pose man sad
- 문장 (Int1):
  1. "Once a poor man lived in a tiny house with his big family." — c1
  2. "The children were noisy and the house felt very small." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — Visit to the rabbi
- 배경: bg-02
- 등장: man complain [0.3, 0.7]; rabbi listen [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter man from left, pose complain
  - c2: pose rabbi listen
  - c3: emphasise man complain
- 문장 (Int1):
  1. "One day the man went to the rabbi." — c1, k1
  2. "'My house is too small,' he said sadly." — c3
  3. "'We have no room at all,' he complained." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s3 — Strange advice
- 배경: bg-02
- 등장: rabbi speak [0.5, 0.7]; man listen [0.3, 0.7]
- 연출:
  - c1: pose rabbi speak
  - c2: pose man listen
- 문장 (Int1):
  1. "The rabbi thought for a moment." — c1
  2. "'Take your goat into the house tonight,' he said." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2

## s4 — Goat and cow inside
- 배경: bg-01
- 등장: man tired [0.5, 0.7]; goat messy [0.3, 0.7]; cow stand [0.7, 0.7]
- 연출:
  - c1: enter goat from left, pose messy
  - c2: enter cow from right, pose stand
  - c3: pose man tired
  - c4: fx goat chewing sound
- 문장 (Int1):
  1. "The goat made a mess and ate everything." — c1, c4
  2. "The next day the rabbi said, 'Now bring in your cow too.'" — c2, c3
- Starter 연결: 1→c1, c4 · 2→c2, c3
- Easy 연결: 1→c1, c4 · 2→c2, c3
- Int2 연결: 1→c1, c4 · 2→c2, c3 · 3→c2, c3

## s5 — Return to the rabbi
- 배경: bg-02
- 등장: man run [0.3, 0.7]; rabbi smile [0.7, 0.7]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose run
  - c2: pose rabbi smile
  - c3: emphasise man complain
- 문장 (Int1):
  1. "The tired man ran back to the rabbi." — c1
  2. "'Please help us! We cannot live like this,' he cried." — c3
  3. "'Good,' said the rabbi. 'Now take the animals out.'" — c2, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2, k1

## s6 — Thankful heart
- 배경: bg-01
- 등장: man happy [0.5, 0.7]
- 연출:
  - c1: pose man happy
  - c2: fx peaceful quiet sound
- 문장 (Int1):
  1. "That night the house was quiet and clean." — c1, c2
  2. "With just his family inside, it felt big and roomy." — c1
  3. "The man smiled and thanked the rabbi with a happy, thankful heart." — c1
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the goat make the house better?' · 선택지: Yes, No · 정답: No · 힌트: The rabbi has a strange plan.
- i2: tap, after s4 — 'Tap the goat to see the mess.' · 대상: goat · 반응: messy react
- i3: tap, after s6 — 'Tap the man to see him smile.' · 대상: man · 반응: happy react
- i4: quiz, after s5 — 'What did the rabbi tell the man to bring in first?' · 선택지: The cow, The goat, The chicken · 정답: The goat · 힌트: The rabbi said, 'Go home and bring your goat inside the house.'

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s4 goat chewing sound, s5 animals kicking at night, s6 peaceful quiet sound

## 일러스트 명세
- 배경 (2장): bg-01 tiny village house interior; bg-02 rabbi's house interior
- 인물 포즈: man idle, sad, tired, happy, complain, run, listen; rabbi idle, listen, speak, smile; goat idle, eat, messy; cow idle, stand
- 핵심 사물: 없음
- 총 파일 수: 18개 (상한 24개)
