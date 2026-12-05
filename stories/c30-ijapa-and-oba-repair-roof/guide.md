# ijapa-and-oba-repair-roof — Ijapa and the Oba Repair a Roof — 연출 가이드

*교훈: Small hands can do great work. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Ijapa — 외형: 작은 거북이 · 포즈: idle, climb, work, determined
- Oba — 외형: 왕관을 쓴 왕 · 포즈: frown, call, wait, smile, praise, watch
- villagers — 외형: 마을 사람들 · 포즈: hurry, cheer, watch
- workmen — 외형: 힘센 일꾼들 · 포즈: climb, slip, sad
## 사물 시트
- roof — 상태: leaking → fixed
- ladder — 상태: slipped
- patch — 상태: applied → held
## s1 — The leaky roof
- 배경: bg-01
- 등장: Oba frown [0.5, 0.6]
- 카메라: k1 zoom-in roof 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Oba frown
  - c2: pose roof leaking
  - c3: fx rain drip sound
- 문장 (Int1):
  1. "Rain dripped through the Oba's palace roof." — c2, c3, k1
  2. "The Oba frowned at the wet floor." — c1
  3. "The walls shone with wet streaks." — c2, k1
- Starter 연결: 1→c2, c3
- Easy 연결: 1→c2, c3 · 2→c1
- Int2 연결: 1→c2, c3, k1 · 2→c2, k1 · 3→c1 · 4→c2, c3, k1

## s2 — The call for help
- 배경: bg-02
- 등장: Oba call [0.5, 0.5]; villagers hurry [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose Oba call
  - c2: enter villagers from left, pose hurry
  - c3: pose Oba wait
- 문장 (Int1):
  1. "The Oba shouted for help." — c1
  2. "Villagers heard the call and hurried." — c2, k1
  3. "The king waited patiently for aid." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — Workmen fail
- 배경: bg-03
- 등장: workmen climb [0.3, 0.4]; Oba wait [0.5, 0.3]
- 카메라: k1 zoom-in roof 1.0x → 1.3x 1500ms; k2 pan down 0.4
- 연출:
  - c1: move workmen to [0.5, 0.2], pose climb
  - c2: move workmen to [0.5, 0.6], pose slip
  - c3: pose workmen sad
  - c4: pose ladder slipped
- 문장 (Int1):
  1. "Two strong workmen climbed up with long ladders." — c1, k1
  2. "But the roof was too high, and they slipped down." — c2, c4, k2
  3. "'We cannot do it,' they said sadly." — c3
- Starter 연결: 1→c1 · 2→k1
- Easy 연결: 1→c1, k1 · 2→c2, k2
- Int2 연결: 1→c1, k1 · 2→c2, c4, k2 · 3→c3 · 4→c3

## s4 — Ijapa volunteers
- 배경: bg-02
- 등장: Ijapa determined [0.2, 0.6]; Oba wait [0.5, 0.5]; workmen sad [0.8, 0.6]; villagers watch [0.5, 0.8]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Ijapa from left, pose determined
  - c2: pose Oba wait
  - c3: react workmen sad
  - c4: react villagers watch
- 문장 (Int1):
  1. "Ijapa the tortoise stepped forward bravely." — c1
  2. "He said 'I can fix it'." — c1, c2
  3. "The big workmen laughed at him." — c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3 · 4→c4

## s5 — Ijapa repairs the roof
- 배경: bg-03
- 등장: Ijapa climb [0.5, 0.3]; Oba watch [0.5, 0.7]; villagers watch [0.3, 0.8]; workmen sad [0.7, 0.8]
- 카메라: k1 zoom-in Ijapa 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Ijapa to [0.5, 0.3], pose climb
  - c2: pose Ijapa work
  - c3: emphasise patch applied
  - c4: fx soft tune sound
- 문장 (Int1):
  1. "Ijapa climbed the ladder to the roof." — c1, k1
  2. "He patched the hole with mud and leaves." — c2, c3
  3. "He worked carefully until the job was done." — c2, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2, c4 · 4→c3

## s6 — The roof holds
- 배경: bg-01
- 등장: Oba smile [0.5, 0.5]; Ijapa idle [0.3, 0.6]; villagers cheer [0.7, 0.6]
- 카메라: k1 zoom-out roof 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise roof fixed
  - c2: pose Oba smile
  - c3: react villagers cheer
  - c4: fx gentle rain stop sound
- 문장 (Int1):
  1. "The rain stopped and the roof held." — c1, c4
  2. "Everyone cheered for the little hero." — c2, c3
  3. "The sun rose and dried the floor." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2, c3 · 3→c1, c2

## s7 — The Oba honours Ijapa
- 배경: bg-02
- 등장: Oba praise [0.5, 0.5]; Ijapa determined [0.4, 0.6]; villagers cheer [0.6, 0.6]
- 카메라: k1 focus Oba 1.2x 1200ms
- 연출:
  - c1: pose Oba praise
  - c2: emphasise Ijapa determined
  - c3: react villagers cheer
  - c4: fx celebratory song sound
- 문장 (Int1):
  1. "The Oba thanked Ijapa with a smile." — c1
  2. "He said 'Small hands can do great work'." — c1, c2
  3. "The village sang a song of praise." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Ijapa be able to fix the roof?' · 선택지: Yes, No · 정답: Yes · 힌트: The Oba nods and gives permission.
- i2: tap, after s4 — 'Tap Ijapa to see him climb.' · 대상: Ijapa · 반응: climb react
- i3: tap, after s5 — 'Tap the patch to see it hold.' · 대상: patch · 반응: held react
- i4: quiz, after s6 — 'What did the Oba say about Ijapa?' · 선택지: 'Small hands can do great work', 'Strong arms are best', 'The roof is too high' · 정답: 'Small hands can do great work' · 힌트: The Oba praised Ijapa in front of everyone.

## 오디오
- 내레이션: 영국식 영어, warm and steady voice
- 효과음: s4 soft laughter, s5 soft tune, s6 rain stopping, s7 celebratory song

## 일러스트 명세
- 배경 (3장): bg-01 palace interior; bg-02 palace courtyard; bg-03 palace exterior with roof
- 인물 포즈: Ijapa idle, climb, work, determined; Oba frown, call, wait, smile, praise, watch; villagers hurry, cheer, watch; workmen climb, slip, sad
- 핵심 사물: roof leaking; roof fixed; ladder slipped; patch applied; patch held
- 총 파일 수: 24개 (상한 24개)