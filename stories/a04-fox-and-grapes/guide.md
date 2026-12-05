# fox-and-grapes — The Fox and the Grapes — 연출 가이드

*교훈: It is easy to say you do not want what you cannot have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: 주황 털과 풍성한 꼬리를 가진 어린 여우 · 포즈: idle, walk, stretch, jump, tumble, sit, glare, march

## 사물 시트
- grapes — 상태: hanging → swaying → untouched

## s1 — A hungry fox
- 배경: bg-01
- 등장: fox walk [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter fox from left, pose walk
  - c2: pose fox idle
  - c3: fx soft tummy rumble
- 문장 (Int1):
  1. "One warm afternoon, a young fox trotted through a quiet garden." — c1
  2. "He was very hungry because he had not eaten all day." — c2, c3
  3. "'I need something tasty,' he said to himself." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2, k1

## s2 — The grapes
- 배경: bg-02
- 등장: fox stretch [0.5, 0.6]
- 카메라: k1 zoom-in grapes 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose fox stretch
  - c2: pose grapes hanging
  - c3: fx gentle sparkle on the grapes
- 문장 (Int1):
  1. "Soon he stopped under an old tree and looked up." — c1
  2. "A fat bunch of purple grapes hung high on the vine." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2, k1

## s3 — Out of reach
- 배경: bg-02
- 등장: fox stretch [0.5, 0.6]
- 카메라: k1 focus fox 1.2x 1200ms
- 연출:
  - c1: pose fox stretch
  - c2: react fox idle
  - c3: fx soft disappointed sigh
- 문장 (Int1):
  1. "The fox stood on his tiptoes and stretched out his nose." — c1
  2. "But the grapes were just too high for him to reach." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1

## s4 — Jump again and again
- 배경: bg-02
- 등장: fox jump [0.4, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move fox to [0.6, 0.7], pose jump
  - c2: pose fox tumble
  - c3: pose grapes swaying
- 문장 (Int1):
  1. "He backed away, ran fast and made a huge leap into the air." — c1, k1
  2. "Again and again he jumped, but he only tumbled down." — c1, c2
  3. "'Nearly!' he panted, shaking the leaves from his coat." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c2, c3

## s5 — Tired and cross
- 배경: bg-02
- 등장: fox sit [0.5, 0.75]
- 연출:
  - c1: pose fox sit
  - c2: pose fox glare
  - c3: pose grapes swaying
- 문장 (Int1):
  1. "At last the fox sat on the grass, hot and tired." — c1
  2. "He glared up at the grapes and stamped his paw." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## s6 — Sour grapes
- 배경: bg-01
- 등장: fox march [0.3, 0.7]
- 카메라: k1 zoom-out fox 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose fox march
  - c2: pose grapes untouched
  - c3: fx soft footsteps on the path
- 문장 (Int1):
  1. "'Sour grapes!' he snapped." — c1
  2. "'I never wanted them anyway.'" — c1, c2
  3. "Then he marched off home with his nose in the air." — c1, c3, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c1, c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c1 · 4→c1, c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the fox reach the grapes?' · 선택지: Yes, No · 정답: No · 힌트: The grapes hang very high.
- i2: tap, after s3 — 'Tap the fox to see him jump.' · 대상: fox · 반응: jump react
- i3: quiz, after s5 — 'How does the fox feel after his jumps?' · 선택지: Happy, Cross, Sleepy · 정답: Cross · 힌트: He stamps his paw.
- i4: tap, after s6 — 'Tap the grapes to see them sway.' · 대상: grapes · 반응: swaying react

## 오디오
- 내레이션: 영국식 영어, 분명하고 표현력 있는 목소리
- 효과음: s1 배고픈 꼬르륵 소리, s4 점프와 넘어지는 소리, s6 발자국 소리

## 일러스트 명세
- 배경 (2장): bg-01 sunny garden; bg-02 old tree with a vine
- 인물 포즈: fox idle, walk, stretch, jump, tumble, sit, glare, march
- 핵심 사물: grapes hanging; grapes swaying; grapes untouched
- 총 파일 수: 13개 (상한 24개)
