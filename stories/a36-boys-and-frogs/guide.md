# boys-and-frogs — The Boys and the Frogs — 연출 가이드

*교훈: What is fun for you may hurt others. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- boys — 외형: two boys in simple clothes · 포즈: idle, walk, throw, sorry
- frogs — 외형: small green frogs · 포즈: swim, sit, jump, speak, happy

## 사물 시트
- stones — 상태: in-pocket → thrown → on-ground

## s1 — The walk to the pond
- 배경: bg-01
- 등장: boys walk [0.3, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter boys from left, pose walk
  - c2: pose boys idle
  - c3: emphasise boys idle
- 문장 (Int1):
  1. "Tom and Ben walked to the pond on a sunny day." — c1, k1
  2. "'What a lovely day!' said Tom." — c2
  3. "They carried some stones in their pockets." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Frogs at the pond
- 배경: bg-02
- 등장: frogs swim [0.4, 0.6]; frogs sit [0.6, 0.5]
- 카메라: k1 zoom-in frogs 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter frogs from bottom, pose swim
  - c2: pose frogs sit
  - c3: react frogs swim
- 문장 (Int1):
  1. "Little frogs swam in the cool water." — c1, k1
  2. "Some sat on green leaves and sang." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — Throwing stones
- 배경: bg-03
- 등장: boys throw [0.3, 0.7]; frogs swim [0.6, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose boys throw
  - c2: move stones to [0.5, 0.6], pose thrown
  - c3: fx splash sound
  - c4: react frogs jump
- 문장 (Int1):
  1. "'Let us throw stones at the frogs!' laughed Ben." — c1
  2. "The boys threw stones into the pond." — c2, k1
  3. "The stones made a big splash." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s4 — Frogs frightened
- 배경: bg-02
- 등장: frogs jump [0.4, 0.6]; frogs sit [0.7, 0.5]
- 연출:
  - c1: pose frogs jump
  - c2: pose frogs sit
  - c3: emphasise frogs sit
  - c4: fx sad cry sound
- 문장 (Int1):
  1. "The frightened frogs jumped and hid under the leaves." — c1
  2. "Some of them were hurt." — c2, c3
  3. "'Help!' cried a little frog." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s5 — Old frog speaks
- 배경: bg-02
- 등장: frogs speak [0.5, 0.5]; boys sorry [0.3, 0.7]
- 카메라: k1 focus frogs 1.3x 1200ms
- 연출:
  - c1: pose frogs speak
  - c2: emphasise frogs speak
  - c3: pose boys sorry
  - c4: idle boys sorry
- 문장 (Int1):
  1. "An old frog swam up to the boys." — c1, k1
  2. "'Please stop,' said the old frog." — c2
  3. "'Your fun hurts us.'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s6 — Boys sorry
- 배경: bg-03
- 등장: boys sorry [0.4, 0.7]; frogs sit [0.6, 0.6]
- 카메라: k1 zoom-out boys 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose boys sorry
  - c2: emphasise boys sorry
  - c3: idle boys sorry
  - c4: react frogs sit
- 문장 (Int1):
  1. "The boys looked at the little frogs." — c1, k1
  2. "'We are sorry,' said Tom quietly." — c2
  3. "They thought about what they had done." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c4

## s7 — Stones down, frogs safe
- 배경: bg-03
- 등장: boys idle [0.3, 0.7]; frogs happy [0.6, 0.5]
- 연출:
  - c1: move stones to [0.4, 0.8], pose on-ground
  - c2: pose boys idle
  - c3: pose frogs happy
  - c4: fx peaceful pond sound
- 문장 (Int1):
  1. "The boys put the stones down." — c1, c2
  2. "'Be safe, little frogs,' said Ben." — c2, c3
  3. "The frogs were happy and safe in the pond." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the frogs be hurt?' · 선택지: Yes, No · 정답: Yes · 힌트: The stones hit the water hard.
- i2: tap, after s2 — 'Tap the frogs to see them swim.' · 대상: frogs · 반응: swim react
- i3: tap, after s5 — 'Tap the old frog to hear him speak.' · 대상: frogs · 반응: speak react
- i4: quiz, after s6 — 'What did the old frog say?' · 선택지: 'Your fun hurts us.', 'Go away.', 'Let us play.' · 정답: 'Your fun hurts us.' · 힌트: The old frog spoke in scene five.
- i5: tap, after s7 — 'Tap the frogs to celebrate.' · 대상: frogs · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, 부드럽고 차분한 목소리
- 효과음: s3 물보라 소리, s4 슬픈 울음소리, s7 평화로운 연못 소리

## 일러스트 명세
- 배경 (3장): bg-01 dusty lane to pond; bg-02 pond with reeds and lily pads; bg-03 pond bank grass
- 인물 포즈: boys idle, walk, throw, sorry; frogs swim, sit, jump, speak, happy
- 핵심 사물: stones in-pocket; stones thrown; stones on-ground
- 총 파일 수: 15개 (상한 24개)
