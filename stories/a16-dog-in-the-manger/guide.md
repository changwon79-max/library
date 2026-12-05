# dog-in-the-manger — The Dog in the Manger — 연출 가이드

*교훈: Do not grudge others what you cannot use yourself. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- dog — 외형: scruffy farm dog · 포즈: idle, sleep, growl, slink
- ox — 외형: large grey ox · 포즈: idle, walk, eat, sad
- farmer — 외형: stern farmer · 포즈: scold

## 사물 시트
- manger-hay — 상태: full → empty

## s1 — The stable
- 배경: bg-01
- 등장: manger-hay full [0.5, 0.6]
- 카메라: k1 zoom-in manger-hay 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter manger-hay from fade, pose full
- 문장 (Int1):
  1. "On a little farm there was a warm stable." — c1
  2. "Inside stood a wooden manger full of soft hay." — c1, k1
  3. "It smelled sweet and fresh." — c1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1

## s2 — Dog jumps in
- 배경: bg-01
- 등장: dog idle [0.2, 0.5]; manger-hay full [0.5, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter dog from left, pose idle
  - c2: move dog to [0.5, 0.6], pose sleep
  - c3: pose dog sleep
- 문장 (Int1):
  1. "A lazy dog jumped into the manger." — c1, c2, k1
  2. "He lay down on the hay and went to sleep." — c2, c3
  3. "'This is my bed now,' he said." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c2, c3 · 3→c3

## s3 — Ox enters
- 배경: bg-01
- 등장: ox walk [0.8, 0.7]; dog sleep [0.5, 0.6]; manger-hay full [0.5, 0.6]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter ox from right, pose walk
  - c2: move ox to [0.4, 0.7], pose walk
  - c3: pose ox walk
- 문장 (Int1):
  1. "In the evening a tired ox walked into the stable." — c1, c2, k1
  2. "He had worked hard in the field all day." — c2
  3. "'I am hungry,' he said." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3

## s4 — Dog growls
- 배경: bg-01
- 등장: ox eat [0.4, 0.6]; dog growl [0.5, 0.6]; manger-hay full [0.5, 0.6]
- 카메라: k1 zoom-in dog 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose ox eat
  - c2: pose dog growl
  - c3: emphasise dog growl
- 문장 (Int1):
  1. "The ox tried to eat the hay." — c1
  2. "The dog growled loudly at him." — c2, k1
  3. "'Go away, this hay is mine!' barked the dog." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s5 — Ox sad
- 배경: bg-01
- 등장: ox sad [0.3, 0.7]; dog sleep [0.5, 0.6]; manger-hay full [0.5, 0.6]
- 연출:
  - c1: pose ox sad
  - c2: emphasise ox sad
  - c3: idle dog sleep
- 문장 (Int1):
  1. "The hungry ox stood very sadly." — c1
  2. "'You cannot eat hay,' he said to the dog." — c2
  3. "But the dog would not move at all." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2 · 4→c2, c3

## s6 — Farmer scolds
- 배경: bg-01
- 등장: farmer scold [0.2, 0.5]; dog slink [0.5, 0.6]; ox eat [0.4, 0.6]; manger-hay empty [0.5, 0.6]
- 카메라: k1 zoom-out ox 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter farmer from left, pose scold
  - c2: move dog to [0.7, 0.6], pose slink
  - c3: exit dog to right
  - c4: pose ox eat
  - c5: pose manger-hay empty
- 문장 (Int1):
  1. "The farmer came in and saw the cross dog." — c1
  2. "'You cannot eat the hay, but you will not share it!' he said." — c1
  3. "The dog ran away and the ox ate his supper happily." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3 · 4→c4, c5, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the ox get to eat the hay?' · 선택지: Yes, No · 정답: No · 힌트: The dog is selfish and will not share.
- i2: tap, after s4 — 'Tap the dog to hear him growl.' · 대상: dog · 반응: growl react
- i3: tap, after s3 — 'Tap the ox to see him walk.' · 대상: ox · 반응: walk react
- i4: quiz, after s6 — 'Who scolded the dog?' · 선택지: The farmer, The ox, The hay · 정답: The farmer · 힌트: The farmer came in and saw the cross dog.

## 오디오
- 내레이션: 영국식 영어, warm and steady voice
- 효과음: s2 dog jumping sound, s4 dog growling sound, s6 farmer footsteps

## 일러스트 명세
- 배경 (1장): bg-01 stable interior with wooden manger
- 인물 포즈: dog idle, sleep, growl, slink; ox idle, walk, eat, sad; farmer scold
- 핵심 사물: manger-hay full; manger-hay empty
- 총 파일 수: 12개 (상한 24개)
