# anansi-finds-a-fool — Anansi Finds a Fool — 연출 가이드

*교훈: Trying to trick others ends in tricking yourself. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- anansi — 외형: 여덟 다리를 가진 거미 · 포즈: idle, walk, grumble, sweet-talk, frown, hungry, work, realise
- tortoise — 외형: 등껍질을 가진 거북 · 포즈: idle, walk, refuse, plod
- bird — 외형: 날개를 가진 새 · 포즈: idle, laugh, fly

## 사물 시트
- fish-traps — 상태: empty → set

## s1 — Anansi at home
- 배경: bg-01
- 등장: anansi idle [0.3, 0.7]; fish-traps empty [0.7, 0.6]
- 카메라: k1 zoom-in fish-traps 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter anansi from left, pose idle
  - c2: pose anansi grumble
  - c3: pose fish-traps empty
- 문장 (Int1):
  1. "Anansi the spider was lazy." — c1
  2. "His fish traps waited by the river." — c3, k1
  3. "'I do not want to work today,' he said." — c2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3 · 3→c2
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## s2 — Anansi searches the bush
- 배경: bg-02
- 등장: anansi walk [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move anansi to [0.5, 0.7], pose walk
  - c2: pose anansi sweet-talk
- 문장 (Int1):
  1. "Anansi walked into the bush to find a fool." — c1, k1
  2. "'A clever spider should not set his own traps,' he said." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c2

## s3 — Anansi meets Tortoise
- 배경: bg-02
- 등장: anansi idle [0.3, 0.7]; tortoise walk [0.7, 0.7]
- 카메라: k1 focus tortoise 1.2x 1200ms
- 연출:
  - c1: enter tortoise from right, pose walk
  - c2: pose anansi sweet-talk
  - c3: pose tortoise refuse
  - c4: move tortoise to [0.9, 0.7], pose plod
  - c5: pose anansi frown
- 문장 (Int1):
  1. "On the path he met Tortoise." — c1
  2. "'Please set my traps, friend,' said Anansi." — c2
  3. "Tortoise said, 'No, I am too slow,' and walked on." — c3, c4, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1 · 4→c4, c5

## s4 — Anansi meets Bird
- 배경: bg-03
- 등장: anansi idle [0.3, 0.7]; bird idle [0.5, 0.3]
- 카메라: k1 zoom-in bird 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter bird from top, pose idle
  - c2: pose anansi sweet-talk
  - c3: pose bird laugh
  - c4: exit bird to top
- 문장 (Int1):
  1. "Anansi met Bird in a tall tree." — c1
  2. "'Will you set my traps?' he asked." — c2
  3. "Bird laughed and flew away." — c3, c4, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s5 — Evening falls
- 배경: bg-04
- 등장: anansi hungry [0.5, 0.7]
- 카메라: k1 pan up 0.2; k2 zoom-out anansi 1.0x → 0.8x 2000ms
- 연출:
  - c1: pose anansi hungry
  - c2: fx stars appear
- 문장 (Int1):
  1. "Evening came but nobody helped Anansi." — c1
  2. "He felt hungry and tired." — c1
  3. "The stars came out over the dark bush." — c2, k1
- Starter 연결: 1→c1 · 2→k2
- Easy 연결: 1→c1 · 2→k2
- Int2 연결: 1→k2 · 2→c1 · 3→c1

## s6 — Anansi sets the traps
- 배경: bg-05
- 등장: anansi walk [0.2, 0.7]; fish-traps empty [0.5, 0.6]
- 카메라: k1 zoom-in fish-traps 1.0x → 1.3x 1500ms; k2 focus anansi 1.2x 1200ms
- 연출:
  - c1: move anansi to [0.5, 0.7], pose walk
  - c2: pose anansi work
  - c3: pose fish-traps set
  - c4: pose anansi realise
- 문장 (Int1):
  1. "Anansi went to the river alone." — c1
  2. "He set every trap with his own eight legs." — c2, c3, k1
  3. "'Perhaps I was the fool,' he said quietly." — c4, k2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, k2 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Anansi to hear him grumble.' · 대상: anansi · 반응: grumble react
- i2: predict, after s3 — 'Will the bird agree to help Anansi?' · 선택지: Yes, No · 정답: No · 힌트: The tortoise already refused.
- i3: tap, after s4 — 'Tap the bird to see her laugh.' · 대상: bird · 반응: laugh react
- i4: tap, after s5 — 'Tap Anansi to see him sigh.' · 대상: anansi · 반응: hungry react
- i5: quiz, after s6 — 'Who set the fish traps in the end?' · 선택지: Anansi, Tortoise, Bird · 정답: Anansi · 힌트: Anansi walked to the river alone.
- i6: tap, after s6 — 'Tap the fish traps to see them set.' · 대상: fish-traps · 반응: set react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 이야기하는 목소리
- 효과음: s1 투덜거리는 소리, s3 거북 발소리, s4 새 웃음소리, s5 저녁 분위기, s6 그물 설치 소리, s6 안도 한숨

## 일러스트 명세
- 배경 (5장): bg-01 anansi's shady home; bg-02 bush path; bg-03 tall tree; bg-04 dark bush at evening; bg-05 river bank
- 인물 포즈: anansi idle, walk, grumble, sweet-talk, frown, hungry, work, realise; tortoise idle, walk, refuse, plod; bird idle, laugh, fly
- 핵심 사물: fish-traps empty; fish-traps set
- 총 파일 수: 22개 (상한 24개)
