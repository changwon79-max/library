# old-woman-and-pumpkins — The Old Woman and the Pumpkins — 연출 가이드

*교훈: Care comes back as love. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- old woman — 외형: 주름진 얼굴과 하얀 머리카락을 가진 노인 · 포즈: idle, plant, water, sing, smile, cook, happy
- pumpkins — 외형: 씨앗에서 자라나는 호박 덩굴 · 포즈: seeds, growing, orange, transform
- sisters — 외형: 두 명의 다정한 자매 · 포즈: idle, hug, work, eat, laugh, happy

## 사물 시트
- 없음

## s1 — Planting seeds
- 배경: bg-01
- 등장: old woman plant [0.3, 0.7]; pumpkins seeds [0.5, 0.6]
- 카메라: k1 zoom-in old woman 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter old woman from left, pose plant
  - c2: enter pumpkins from bottom, pose seeds
  - c3: pose old woman water
  - c4: pose old woman sing
- 문장 (Int1):
  1. "The old woman plants pumpkin seeds in her garden." — c1, c2
  2. "She waters them every morning with care." — c3
  3. "She sings a quiet song while planting." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s2 — Growing pumpkins
- 배경: bg-01
- 등장: old woman smile [0.3, 0.7]; pumpkins orange [0.5, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: pose pumpkins growing
  - c2: pose pumpkins orange
  - c3: pose old woman smile
  - c4: fx vines stretch across soil
- 문장 (Int1):
  1. "The pumpkins grow big and turn bright orange." — c1, c2
  2. "She smiles as they swell each day." — c3
  3. "The vines stretch far across the soil." — c4, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, k1

## s3 — Transformation
- 배경: bg-01
- 등장: old woman idle [0.3, 0.7]; pumpkins transform [0.5, 0.6]; sisters idle [0.5, 0.6]
- 카메라: k1 zoom-in pumpkins 1.0x → 1.4x 2000ms
- 연출:
  - c1: pose pumpkins transform
  - c2: enter sisters from left, pose idle
  - c3: pose sisters hug
  - c4: pose old woman smile
- 문장 (Int1):
  1. "One sunny morning the pumpkins become two sisters." — c1, c2, k1
  2. "They step out gently and hug her." — c3
  3. "Their eyes shine with gentle kindness." — c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3, c4
## s4 — Helping with chores
- 배경: bg-02
- 등장: old woman idle [0.5, 0.7]; sisters work [0.5, 0.6]
- 연출:
  - c1: pose sisters work
  - c2: pose old woman smile
- 문장 (Int1):
  1. "The sisters help the old woman with chores." — c1
  2. "They sweep the floor and fetch water." — c1
  3. "The old woman thanks them with a smile." — c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2
## s5 — Sharing food
- 배경: bg-02
- 등장: old woman cook [0.5, 0.7]; sisters eat [0.5, 0.6]
- 카메라: k1 focus old woman 1.2x 1500ms
- 연출:
  - c1: pose old woman cook
  - c2: pose sisters eat
  - c3: pose sisters laugh
  - c4: pose old woman happy
- 문장 (Int1):
  1. "The old woman shares warm porridge with them." — c1, c2
  2. "They eat together and laugh softly." — c2, c3
  3. "The porridge tastes sweet like sunrise." — c2, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c2, c4
## s6 — Living happily
- 배경: bg-01
- 등장: old woman happy [0.3, 0.7]; sisters happy [0.6, 0.7]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose old woman happy
  - c2: pose sisters happy
  - c3: fx peaceful night ambience
- 문장 (Int1):
  1. "They live happily together in the small hut." — c1, c2
  2. "Love grows each day like the pumpkins." — c1, c2
  3. "Peace settles over the garden each night." — c3, k1
- Starter 연결: 1→c1, c2 · 2→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, k1
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the pumpkins become?' · 선택지: Two sisters, Birds, Flowers · 정답: Two sisters · 힌트: The old woman cared for them with love every day.
- i2: quiz, after s4 — 'What chores did the sisters help with?' · 선택지: Sweep and fetch water, Cook and clean, Plant and water · 정답: Sweep and fetch water · 힌트: They sweep the floor and fetch water.
- i3: tap, after s1 — 'Tap the old woman to see her plant.' · 대상: old woman · 반응: plant react
- i4: tap, after s6 — 'Tap a sister to see her smile.' · 대상: sisters · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, warm gentle voice
- 효과음: s1 watering sound, s3 magical shimmer, s5 eating sounds, s6 peaceful night ambience

## 일러스트 명세
- 배경 (2장): bg-01 garden; bg-02 hut interior
- 인물 포즈: old woman idle, plant, water, sing, smile, cook, happy; pumpkins seeds, growing, orange, transform; sisters idle, hug, work, eat, laugh, happy
- 핵심 사물: 없음
- 총 파일 수: 19개 (상한 24개)
