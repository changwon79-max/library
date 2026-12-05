# wolf-and-his-shadow — The Wolf and His Shadow — 연출 가이드

*교훈: Pride goes before a fall. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wolf — 외형: 회색 털을 가진 큰 늑대 · 포즈: idle, proud, walk, shout, surprised, scared, run, hide, humble
- rabbits — 외형: 풀밭에 앉은 작은 토끼들 · 포즈: idle, listen
- lion — 외형: 황갈색 갈기를 가진 사자 · 포즈: step-out, roar

## 사물 시트
- shadow — 상태: long → short
- sun — 상태: low → high

## s1 — Sunrise shadow
- 배경: bg-01
- 등장: wolf idle [0.3, 0.7]
- 카메라: k1 zoom-in shadow 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose idle
  - c2: pose wolf proud
  - c3: pose shadow long
- 문장 (Int1):
  1. "At sunrise, the wolf saw his long shadow on the grass." — c1, c3, k1
  2. "He thought he looked big and strong." — c2
  3. "'No animal is bigger than me,' he said proudly." — c2
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1, c3 · 2→c3, k1
- Int2 연결: 1→c1, c3, k1 · 2→c2 · 3→c2

## s2 — Boasting to rabbits
- 배경: bg-01
- 등장: wolf proud [0.3, 0.7]; rabbits idle [0.7, 0.7]
- 연출:
  - c1: enter rabbits from right, pose idle
  - c2: pose wolf shout
  - c3: react rabbits listen
- 문장 (Int1):
  1. "'Look how big I am!' cried the wolf." — c2
  2. "He told the rabbits that he was as big as a lion." — c2, c3
  3. "'I am the biggest animal here!' he shouted." — c2
- Starter 연결: 1→c2 · 2→c2
- Easy 연결: 1→c2, c3 · 2→c2
- Int2 연결: 1→c2, c3 · 2→c2 · 3→c2 · 4→c2

## s3 — Journey to lion
- 배경: bg-02
- 등장: wolf walk [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move wolf to [0.7, 0.7], pose walk
  - c2: pose wolf shout
- 문장 (Int1):
  1. "The proud wolf wanted to find the lion." — c1
  2. "He walked to the open field and called the lion." — c1, k1
  3. "'Come and see how strong I am!' he shouted." — c2
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c2

## s4 — Shadow shrinks
- 배경: bg-02
- 등장: wolf surprised [0.5, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sun high
  - c2: pose shadow short
  - c3: pose wolf surprised
  - c4: pose wolf scared
- 문장 (Int1):
  1. "The sun climbed high, and the shadow grew short." — c1, c2
  2. "The wolf stared at his small shadow in surprise." — c3, k1
  3. "'Where has my big shadow gone?' he cried." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s5 — Lion appears
- 배경: bg-03
- 등장: lion step-out [0.7, 0.6]; wolf scared [0.3, 0.7]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lion from right, pose step-out
  - c2: pose lion roar
  - c3: pose wolf scared
  - c4: move wolf to [0.1, 0.7], pose run
- 문장 (Int1):
  1. "Just then, a big lion stepped out of the trees." — c1, k1
  2. "The little wolf forgot his pride and ran away fast." — c3, c4
  3. "'I am only small after all,' he panted." — c3
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c3, c4 · 3→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c4

## s6 — Lesson learned
- 배경: bg-04
- 등장: wolf hide [0.5, 0.6]
- 연출:
  - c1: move wolf to [0.5, 0.6], pose hide
  - c2: pose wolf humble
  - c3: fx quiet wind
- 문장 (Int1):
  1. "He hid under a tree in the forest and shook with fear." — c1
  2. "The shadow was only a trick of the light." — c2
  3. "He learnt a quiet lesson under the tree." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the wolf find the lion?' · 선택지: Yes, No · 정답: Yes · 힌트: He walks across the valley to find him.
- i2: quiz, after s4 — 'Why did the wolf's shadow become small?' · 선택지: The sun climbed high, The wolf shrank, A cloud covered the sun · 정답: The sun climbed high · 힌트: The text says the sun climbed high.
- i3: tap, after s3 — 'Tap the wolf to hear him practise his roar.' · 대상: wolf · 반응: shout react
- i4: tap, after s5 — 'Tap the lion to hear his roar.' · 대상: lion · 반응: roar react
- i5: tap, after s6 — 'Tap the wolf to see him humble.' · 대상: wolf · 반응: humble react

## 오디오
- 내레이션: 영국식 영어, 처음엔 자랑스러운 목소리 나중엔 겸손한 목소리
- 효과음: s1 새소리, s3 강물 소리, s4 바람 소리, s5 사자 포효, s6 조용한 바람

## 일러스트 명세
- 배경 (4장): bg-01 dewy meadow at sunrise; bg-02 open valley with river; bg-03 forest edge with trees; bg-04 forest under old oak tree
- 인물 포즈: wolf idle, proud, walk, shout, surprised, scared, run, hide, humble; rabbits idle, listen; lion step-out, roar
- 핵심 사물: shadow long; shadow short; sun low; sun high
- 총 파일 수: 21개 (상한 24개)
