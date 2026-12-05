# great-chief-of-animals — The Great Chief of the Animals — 연출 가이드

*교훈: Laughter melts a hard heart. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- chief — 외형: 큰 바위 위에 앉은 위엄 있는 동물 우두머리 · 포즈: idle, stern, wiggle, laugh, happy
- animals — 외형: 다양한 동물들이 무리를 이룬 모습 · 포즈: gather, cheer, watch, tickle
- monkey — 외형: 긴 꼬리와 장난기 많은 원숭이 · 포즈: jump, funny-face, tumble, dizzy
- elephant — 외형: 긴 코를 가진 큰 코끼리 · 포즈: tickle-trunk, sad
- bird — 외형: 작고 깃털이 부드러운 새 · 포즈: flutter, tickle-feathers, sing

## 사물 시트
- 없음

## s1 — The silent chief
- 배경: bg-01
- 등장: chief stern [0.5, 0.6]; bird flutter [0.3, 0.4]; animals watch [0.7, 0.5]
- 카메라: k1 zoom-in chief 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter chief from top, pose stern
  - c2: enter bird from left, pose flutter
  - c3: pose chief stern
  - c4: react bird sing
- 문장 (Int1):
  1. "The great chief of the animals sat alone on his big rock." — c1, k1
  2. "He never laughed, not even one time." — c3
  3. "'Our chief never laughs,' said little Bird." — c2, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3, k1 · 3→c2, c4

## s2 — The plan at baobab
- 배경: bg-02
- 등장: animals gather [0.5, 0.6]; monkey jump [0.3, 0.5]; chief idle [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter animals from bottom, pose gather
  - c2: enter monkey from left, pose jump
  - c3: pose monkey funny-face
  - c4: react animals cheer
- 문장 (Int1):
  1. "All the animals came together under a tall tree." — c1, k1
  2. "'We must make our chief laugh,' said Monkey." — c2, c3
  3. "Everyone had a happy plan." — c1, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c4
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c1, c4

## s3 — Monkey tries
- 배경: bg-01
- 등장: monkey tumble [0.4, 0.6]; chief stern [0.6, 0.6]; animals watch [0.5, 0.4]
- 카메라: k1 zoom-in monkey 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter monkey from left, pose jump
  - c2: pose monkey funny-face
  - c3: pose monkey tumble
  - c4: pose monkey dizzy
  - c5: pose chief stern
  - c6: react chief stern
- 문장 (Int1):
  1. "Monkey jumped high and made funny faces." — c1, c2, k1
  2. "The chief did not laugh." — c5
  3. "'That is not funny,' he said." — c6
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, k1 · 3→c6

## s4 — Elephant tickles
- 배경: bg-01
- 등장: elephant tickle-trunk [0.4, 0.6]; chief wiggle [0.6, 0.6]; animals watch [0.5, 0.4]
- 카메라: k1 focus elephant 1.2x 1200ms
- 연출:
  - c1: enter elephant from right, pose tickle-trunk
  - c2: pose elephant sad
  - c3: pose chief stern
  - c4: react animals cheer
- 문장 (Int1):
  1. "Elephant tickled the chief with his long trunk." — c1, k1
  2. "The chief stayed still as a stone." — c3
  3. "'Still no laugh,' said Elephant sadly." — c2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2

## s5 — Bird tickles
- 배경: bg-01
- 등장: bird tickle-feathers [0.4, 0.5]; chief wiggle [0.6, 0.6]; animals watch [0.5, 0.4]
- 카메라: k1 zoom-in bird 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter bird from top, pose flutter
  - c2: pose bird tickle-feathers
  - c3: pose chief wiggle
  - c4: pose chief stern
  - c5: react bird sing
- 문장 (Int1):
  1. "Little Bird tickled the chief's ears with soft feathers." — c1, c2, k1
  2. "The chief's mouth wiggled a tiny bit." — c3
  3. "But he still did not laugh." — c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s6 — All tickle together
- 배경: bg-01
- 등장: animals tickle [0.5, 0.6]; chief wiggle [0.5, 0.6]; monkey tumble [0.3, 0.5]; elephant tickle-trunk [0.7, 0.5]; bird tickle-feathers [0.5, 0.4]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose animals tickle
  - c2: pose chief wiggle
  - c3: react monkey tumble
  - c4: react elephant tickle-trunk
  - c5: react bird tickle-feathers
  - c6: react animals cheer
- 문장 (Int1):
  1. "Then all the animals tickled the chief at the same time." — c1, c2, k1
  2. "They tickled his toes, his tail and his tummy." — c3, c4, c5
  3. "'Tickle, tickle!' they all shouted." — c6
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c6
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, c5 · 3→c6

## s7 — Chief laughs
- 배경: bg-01
- 등장: chief laugh [0.5, 0.6]; animals cheer [0.5, 0.4]; monkey jump [0.3, 0.5]; elephant tickle-trunk [0.7, 0.5]; bird sing [0.5, 0.3]
- 카메라: k1 zoom-out chief 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose chief laugh
  - c2: pose chief happy
  - c3: react animals cheer
  - c4: fx laughter sound
- 문장 (Int1):
  1. "At last the chief began to laugh." — c1, k1
  2. "He laughed and laughed until his hard heart melted." — c2, c4
  3. "'I feel warm and happy!' cried the chief." — c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2, c4 · 3→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the animals succeed in making the chief laugh?' · 선택지: Yes, No · 정답: Yes · 힌트: They have a plan together.
- i2: tap, after s3 — 'Tap Monkey to see him jump.' · 대상: monkey · 반응: jump react
- i3: tap, after s4 — 'Tap Elephant to see him tickle.' · 대상: elephant · 반응: tickle-trunk react
- i4: tap, after s5 — 'Tap Bird to see her flutter.' · 대상: bird · 반응: flutter react
- i5: quiz, after s6 — 'Who tickled the chief first?' · 선택지: Monkey, Elephant, Bird · 정답: Monkey · 힌트: Monkey went first.
- i6: tap, after s7 — 'Tap the chief to see him laugh.' · 대상: chief · 반응: laugh react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 원숭이 구르는 소리, s4 코끼리 코 소리, s5 새 깃털 소리, s6 단체 간지럼 소리, s7 웃음 소리

## 일러스트 명세
- 배경 (2장): bg-01 chief's rock; bg-02 old baobab tree
- 인물 포즈: chief idle, stern, wiggle, laugh, happy; animals gather, cheer, watch, tickle; monkey jump, funny-face, tumble, dizzy; elephant tickle-trunk, sad; bird flutter, tickle-feathers, sing
- 핵심 사물: 없음
- 총 파일 수: 20개 (상한 24개)
