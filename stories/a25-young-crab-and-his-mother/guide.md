# young-crab-and-his-mother — The Young Crab and His Mother — 연출 가이드

*교훈: Example is better than advice. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- young crab — 외형: 작은 집게발과 둥근 등껍질을 가진 어린 게 · 포즈: idle, scuttle-sideways, try-straight, sad, speak, laugh, walk-happy, watch
- mother crab — 외형: 더 큰 집게발과 단단한 등껍질을 가진 어미 게 · 포즈: idle, watch, speak, demonstrate, wobble, laugh, walk-happy

## 사물 시트
- 없음

## s1 — Sunny beach home
- 배경: bg-01
- 등장: young crab idle [0.3, 0.7]; mother crab idle [0.7, 0.7]
- 카메라: k1 zoom-in young crab 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter young crab from left, pose idle
  - c2: enter mother crab from right, pose idle
  - c3: pose young crab scuttle-sideways
- 문장 (Int1):
  1. "The young crab lived with his mother on a sunny beach by the sea." — c1, c2
  2. "He loved to scuttle sideways on the soft sand." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1

## s2 — Mother's advice
- 배경: bg-01
- 등장: young crab scuttle-sideways [0.3, 0.7]; mother crab watch [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose young crab scuttle-sideways
  - c2: pose mother crab watch
  - c3: pose mother crab speak
  - c4: pose mother crab speak
- 문장 (Int1):
  1. "One morning Mother crab watched her son scuttle sideways across the wet sand." — c1, c2, k1
  2. "'Why do you always walk sideways?' she asked." — c3
  3. "'Try to walk straight ahead, like me,' she said." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s3 — Trying to walk straight
- 배경: bg-01
- 등장: young crab try-straight [0.5, 0.7]; mother crab watch [0.7, 0.7]
- 카메라: k1 zoom-in young crab 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose young crab try-straight
  - c2: pose young crab sad
  - c3: fx soft sigh sound
- 문장 (Int1):
  1. "The young crab tried hard to walk straight across the sand." — c1, k1
  2. "But his legs would not go that way at all." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s4 — Asking for a demonstration
- 배경: bg-01
- 등장: young crab speak [0.3, 0.7]; mother crab speak [0.7, 0.7]
- 카메라: k1 focus young crab 1.2x 1200ms
- 연출:
  - c1: pose young crab speak
  - c2: pose young crab speak
  - c3: pose mother crab speak
  - c4: pose mother crab demonstrate
- 문장 (Int1):
  1. "'Show me first, Mum,' said the young crab." — c1
  2. "'I want to learn how to walk straight,' he said." — c2
  3. "Mother smiled and said, 'Watch me now, my dear.'" — c3, c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s5 — Mother's failed attempt
- 배경: bg-01
- 등장: mother crab demonstrate [0.5, 0.7]; young crab watch [0.3, 0.7]
- 카메라: k1 zoom-out mother crab 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose mother crab demonstrate
  - c2: pose mother crab wobble
  - c3: pose young crab laugh
  - c4: pose mother crab laugh
- 문장 (Int1):
  1. "'Watch me, then,' said his mother, and she tried to walk straight." — c1, k1
  2. "But she wobbled, tipped over and fell on the sand." — c2
  3. "They began to laugh and laugh in the warm sun." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c4

## s6 — Walking together happily
- 배경: bg-01
- 등장: young crab walk-happy [0.4, 0.7]; mother crab walk-happy [0.6, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose young crab walk-happy
  - c2: pose mother crab walk-happy
  - c3: move young crab to [0.5, 0.7], pose walk-happy
  - c4: move mother crab to [0.5, 0.7], pose walk-happy
- 문장 (Int1):
  1. "The young crab laughed and walked beside his mother." — c1, c3, k1
  2. "They moved sideways together and felt happy." — c2, c4
  3. "They were a funny but loving family." — c1, c2
- Starter 연결: 1→c1, c3 · 2→c2, c4
- Easy 연결: 1→c1, c3, k1 · 2→c2, c4
- Int2 연결: 1→c1, c3, k1 · 2→c2, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the mother crab be able to walk straight?' · 선택지: Yes, No · 정답: No · 힌트: She wobbles and falls.
- i2: tap, after s2 — 'Tap the mother crab to hear her question.' · 대상: mother crab · 반응: speak react
- i3: tap, after s5 — 'Tap the young crab to see him laugh.' · 대상: young crab · 반응: laugh react
- i4: quiz, after s6 — 'What is the lesson of the story?' · 선택지: Example is better than advice, Walk straight like mother, Crabs are funny · 정답: Example is better than advice · 힌트: The mother says it at the end.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 한숨 소리, s5 넘어지는 소리, s6 웃음 소리

## 일러스트 명세
- 배경 (1장): bg-01 sunny beach
- 인물 포즈: young crab idle, scuttle-sideways, try-straight, sad, speak, laugh, walk-happy, watch; mother crab idle, watch, speak, demonstrate, wobble, laugh, walk-happy
- 핵심 사물: 없음
- 총 파일 수: 16개 (상한 24개)
