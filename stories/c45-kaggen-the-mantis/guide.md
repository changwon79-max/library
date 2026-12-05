# kaggen-the-mantis — Kaggen the Mantis — 연출 가이드

*교훈: A small trick beats great strength. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Kaggen — 외형: 작은 초록 사마귀 · 포즈: watch, shout, zigzag, squeeze, smile
- animals — 외형: 큰 강한 동물들 무리 · 포즈: guard, growl, chase, frightened, run-away

## 사물 시트
- water-hole — 상태: guarded → free
- rock-crack — 상태: hidden → open

## s1 — The small mantis
- 배경: bg-01
- 등장: Kaggen watch [0.3, 0.7]
- 카메라: k1 zoom-in Kaggen 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Kaggen from left, pose watch
  - c3: emphasise Kaggen watch
- 문장 (Int1):
  1. "Kaggen was a small green mantis." — c1
  2. "He lived near a village at the edge of the dry hills." — c1
  3. "Every day he watched the people there." — c3, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c3, k1

## s2 — The guarded water hole
- 배경: bg-02
- 등장: animals guard [0.5, 0.6]; Kaggen watch [0.7, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter animals from left, pose guard
  - c3: pose animals growl
  - c4: enter Kaggen from top, pose watch
- 문장 (Int1):
  1. "The dry hills had only one water hole." — c1, k1
  2. "Big strong animals stood there and would not share." — c3
  3. "'Go away!' they growled at everyone." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3 · 3→c4
- Int2 연결: 1→c1 · 2→c3 · 3→c3, k1

## s3 — The clever trick
- 배경: bg-02
- 등장: Kaggen shout [0.4, 0.6]; animals frightened [0.6, 0.6]
- 카메라: k1 zoom-in Kaggen 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose Kaggen shout
  - c2: react animals frightened
  - c3: fx shout sound
- 문장 (Int1):
  1. "Kaggen had a clever idea." — c1
  2. "'A huge beast is coming!' he shouted." — c1, c3
  3. "'It wants all the water for itself!'" — c1, c2, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c3 · 3→c2
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2, k1

## s4 — The chase and escape
- 배경: bg-03
- 등장: animals chase [0.3, 0.7]; Kaggen zigzag [0.5, 0.7]
- 카메라: k1 pan right 0.5
- 연출:
  - c1: pose animals chase
  - c2: move Kaggen to [0.7, 0.5], pose zigzag
  - c3: pose Kaggen squeeze
  - c4: fx chase sound
- 문장 (Int1):
  1. "The strongest animal was very angry." — c1, c4
  2. "It chased Kaggen across the hot sand." — c2, k1
  3. "But Kaggen slipped into a tiny crack in the rocks." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, k1

## s5 — The water is free
- 배경: bg-02
- 등장: animals run-away [0.3, 0.6]; Kaggen smile [0.5, 0.5]
- 카메라: k1 zoom-out water-hole 1.3x → 1.0x 2000ms
- 연출:
  - c1: move animals to [0.1, 0.6], pose run-away
  - c3: pose Kaggen smile
  - c4: fx stampede sound
- 문장 (Int1):
  1. "The animals were frightened." — c1, c4
  2. "They believed the huge beast was near, so they ran away fast." — c1
  3. "Then the water was free for all." — c3, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c1 · 3→c3, k1

## s6 — The celebration
- 배경: bg-04
- 등장: Kaggen smile [0.3, 0.7]
- 카메라: k1 focus Kaggen 1.2x 1500ms
- 연출:
  - c2: pose Kaggen smile
  - c3: fx cheering sound
- 문장 (Int1):
  1. "The village people were happy." — c3
  2. "They thanked clever Kaggen and sang songs for him." — c2, c3
  3. "His small trick had saved the day." — c2, k1
- Starter 연결: 1→c3 · 2→c2
- Easy 연결: 1→c3 · 2→c2
- Int2 연결: 1→c3 · 2→c2, c3 · 3→c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Kaggen do to help the thirsty village?' · 선택지: Fight the animals, Trick the animals, Ask the animals nicely · 정답: Trick the animals · 힌트: Kaggen is small but very clever.
- i2: tap, after s3 — 'Tap Kaggen to hear his warning shout.' · 대상: Kaggen · 반응: shout react
- i3: tap, after s4 — 'Tap Kaggen to see him squeeze into the crack.' · 대상: Kaggen · 반응: squeeze react
- i4: tap, after s5 — 'Tap the water hole to see it free.' · 대상: water-hole · 반응: free react
- i5: quiz, after s5 — 'Why did the big animals run away?' · 선택지: They were scared of Kaggen, They believed a huge beast was coming, They found another water hole · 정답: They believed a huge beast was coming · 힌트: Kaggen shouted that a huge beast was coming.

## 오디오
- 내레이션: 영국식 영어, warm and clear storytelling voice
- 효과음: s3 shout sound, s4 chase sound, s5 stampede sound, s6 cheering sound

## 일러스트 명세
- 배경 (4장): bg-01 dry hills near village; bg-02 water hole in dry hills; bg-03 rocky outcrop near water hole; bg-04 village square
- 인물 포즈: Kaggen watch, shout, zigzag, squeeze, smile; animals guard, growl, chase, frightened, run-away
- 핵심 사물: water-hole guarded; water-hole free; rock-crack hidden; rock-crack open
- 총 파일 수: 18개 (상한 24개)