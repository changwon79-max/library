# fox-and-crow — The Fox and the Crow — 연출 가이드

*교훈: Do not trust flatterers. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: 붉은 털을 가진 교활한 여우 · 포즈: idle, walk, sniff, smile, eat, laugh, run
- crow — 외형: 검은 깃털을 가진 까마귀 · 포즈: idle, fly, hold-cheese, proud, sing, sad

## 사물 시트
- cheese — 상태: in-beak → falling → eaten

## s1 — The cheese found
- 배경: bg-01
- 등장: crow fly [0.5, 0.4]
- 카메라: k1 zoom-in crow 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter crow from top, pose fly
  - c2: pose crow hold-cheese
- 문장 (Int1):
  1. "One sunny morning, a crow found a big piece of cheese." — c1
  2. "She flew up to a tree branch and held it in her beak." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — The fox arrives
- 배경: bg-02
- 등장: fox walk [0.5, 0.8]; crow hold-cheese [0.5, 0.3]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: enter fox from left, pose walk
  - c2: move fox to [0.5, 0.8], pose idle
  - c3: pose fox sniff
  - c4: pose fox smile
- 문장 (Int1):
  1. "A hungry fox stopped at the foot of the tree." — c1, c2
  2. "He looked up and saw the cheese." — c3, k1
  3. "'That cheese looks tasty,' he said." — c4
- Starter 연결: 1→c3 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s3 — The fox flatters
- 배경: bg-02
- 등장: fox smile [0.5, 0.8]; crow hold-cheese [0.5, 0.3]
- 카메라: k1 focus crow 1.2x 1200ms
- 연출:
  - c1: pose fox smile
  - c2: emphasise fox smile
  - c3: pose crow proud
- 문장 (Int1):
  1. "The fox smiled and called up to her." — c1
  2. "'What shiny feathers you have, Crow!'" — c2, c3
  3. "'Your voice must be the sweetest in the forest.'" — c3, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3 · 4→c3, k1

## s4 — The crow drops the cheese
- 배경: bg-01
- 등장: crow proud [0.5, 0.4]; fox smile [0.5, 0.8]
- 카메라: k1 zoom-in cheese 1.0x → 1.5x 1500ms
- 연출:
  - c1: pose crow proud
  - c2: pose crow sing
  - c3: pose cheese falling
  - c4: fx cheese falling sound
- 문장 (Int1):
  1. "The crow felt very proud." — c1
  2. "'I will sing for him,' she thought." — c2
  3. "She opened her beak and dropped the cheese." — c2, c3, k1
- Starter 연결: 1→c2 · 2→c3, k1
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, k1

## s5 — The fox eats and leaves
- 배경: bg-02
- 등장: fox eat [0.5, 0.7]; crow sad [0.5, 0.3]; cheese eaten [0.5, 0.75]
- 카메라: k1 zoom-out fox 1.3x → 1.0x 2000ms
- 연출:
  - c1: move fox to [0.5, 0.7], pose eat
  - c2: pose cheese eaten
  - c3: pose fox laugh
  - c4: move fox to [0.1, 0.8], pose run
- 문장 (Int1):
  1. "The fox caught the cheese and ate it quickly." — c1, c2
  2. "'Thank you, Crow,' he laughed." — c3
  3. "Then he ran away into the woods." — c4, k1
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3 · 4→c4

## s6 — The lesson learned
- 배경: bg-01
- 등장: crow sad [0.5, 0.4]
- 카메라: k1 zoom-in crow 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose crow sad
  - c2: emphasise crow sad
- 문장 (Int1):
  1. "The crow sat on her branch and felt sad." — c1
  2. "'I lost my cheese,' she said." — c2
  3. "She learned never to trust a flatterer." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the crow sing and drop the cheese?' · 선택지: Yes, No · 정답: Yes · 힌트: The fox flatters her voice.
- i2: tap, after s1 — 'Tap the crow to see her fly.' · 대상: crow · 반응: fly react
- i3: tap, after s5 — 'Tap the fox to see him run.' · 대상: fox · 반응: run react
- i4: quiz, after s6 — 'What did the crow learn?' · 선택지: Never trust flatterers, Cheese is tasty, Foxes are kind · 정답: Never trust flatterers · 힌트: The last sentence says it.

## 오디오
- 내레이션: 영국식 영어, 차분하고 명확한 목소리
- 효과음: s4 치즈 떨어지는 소리, s5 여우 먹는 소리

## 일러스트 명세
- 배경 (2장): bg-01 tree branch; bg-02 foot of tree
- 인물 포즈: fox idle, walk, sniff, smile, eat, laugh, run; crow idle, fly, hold-cheese, proud, sing, sad
- 핵심 사물: cheese in-beak; cheese falling; cheese eaten
- 총 파일 수: 18개 (상한 24개)
