# monkey-and-camel — The Monkey and the Camel — 연출 가이드

*교훈: Do not try to copy what you cannot do. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- monkey — 외형: 작은 원숭이 · 포즈: idle, dance, bow, clap
- camel — 외형: 긴 다리와 혹을 가진 낙타 · 포즈: idle, jealous, walk, dance-clumsy, sad, leave
- parrot — 외형: 화려한 깃털의 앵무새 · 포즈: flap-wings, cheer

## 사물 시트
- berry-cakes — 상태: whole → spilled
- benches — 상태: upright → knocked-over

## s1 — The party begins
- 배경: bg-01
- 등장: monkey idle [0.3, 0.7]; camel idle [0.7, 0.7]
- 카메라: k1 zoom-in monkey 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter monkey from left, pose idle
  - c2: enter camel from right, pose idle
  - c3: pose monkey clap
- 문장 (Int1):
  1. "One sunny day, the animals held a big party in the forest." — c1, c2
  2. "Monkey was the favourite dancer, and everyone wanted to watch him." — c3, k1
  3. "'Dance for us, Monkey!' the little animals called." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c3

## s2 — Monkey dances
- 배경: bg-01
- 등장: monkey dance [0.5, 0.6]; parrot cheer [0.5, 0.5]; camel idle [0.8, 0.7]
- 카메라: k1 zoom-in monkey 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose monkey dance
  - c2: react parrot cheer
  - c3: pose camel idle
- 문장 (Int1):
  1. "Monkey jumped and spun in the middle of the clearing." — c1, k1
  2. "His quick feet moved lightly over the green grass." — c1
  3. "'You dance so well!' cheered Camel from far away." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2 · 4→c3

## s3 — Camel watches jealously
- 배경: bg-01
- 등장: camel jealous [0.2, 0.7]; monkey dance [0.5, 0.6]
- 카메라: k1 focus camel 1.2x 1200ms
- 연출:
  - c1: pose camel jealous
  - c2: move camel to [0.5, 0.6], pose walk
  - c3: pose monkey dance
- 문장 (Int1):
  1. "Camel stood at the edge and felt jealous of Monkey." — c1, k1
  2. "'I can dance too,' he said, and walked into the ring." — c2
  3. "But his long legs did not know how to dance." — c1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1

## s4 — Camel dances clumsily
- 배경: bg-01
- 등장: camel dance-clumsy [0.5, 0.6]; monkey idle [0.7, 0.6]; benches knocked-over [0.4, 0.5]; berry-cakes spilled [0.6, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose camel dance-clumsy
  - c2: react monkey idle
  - c3: emphasise benches knocked-over
  - c4: emphasise berry-cakes spilled
- 문장 (Int1):
  1. "Camel kicked his long legs and knocked over the food." — c1, c4, k1
  2. "He bumped the benches and wobbled from side to side." — c1, c3
  3. "'Stop!' cried the animals." — c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c1, c3 · 3→c2

## s5 — Camel leaves sadly
- 배경: bg-01
- 등장: camel sad [0.3, 0.7]; monkey idle [0.5, 0.6]
- 카메라: k1 zoom-out camel 1.3x → 1.0x 2000ms
- 연출:
  - c1: move camel to [0.1, 0.7], pose leave
  - c2: pose monkey idle
- 문장 (Int1):
  1. "The animals turned away, and sad Camel left the party." — c1, k1
  2. "'I am sorry,' he said softly on the way home." — c1
  3. "'I must not copy others again.'" — c1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the camel be a good dancer?' · 선택지: Yes, No · 정답: No · 힌트: His long legs do not know how to dance.
- i2: tap, after s2 — 'Tap the monkey to see him dance.' · 대상: monkey · 반응: dance react
- i3: tap, after s4 — 'Tap the camel to see him wobble.' · 대상: camel · 반응: dance-clumsy react
- i4: quiz, after s5 — 'What did the camel spill at the party?' · 선택지: Berry cakes, Water, Leaves · 정답: Berry cakes · 힌트: The berry cakes flew everywhere.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 그릇 깨지는 소리와 쿵하는 소리, s5 슬픈 발걸음 소리

## 일러스트 명세
- 배경 (1장): bg-01 forest clearing with party decorations
- 인물 포즈: monkey idle, dance, bow, clap; camel idle, jealous, walk, dance-clumsy, sad, leave; parrot flap-wings, cheer
- 핵심 사물: berry-cakes whole; berry-cakes spilled; benches upright; benches knocked-over
- 총 파일 수: 17개 (상한 24개)
