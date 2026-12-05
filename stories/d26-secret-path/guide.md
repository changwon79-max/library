# secret-path — The Secret Path — 연출 가이드

*교훈: Shortcuts are not always shorter. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀 · 포즈: idle, walk, point, hungry
- Opolot — 외형: 소년 · 포즈: idle, walk, smile, happy
- Auma — 외형: 소녀 · 포즈: idle, walk, smile
- Jajja — 외형: 할머니 · 포즈: idle
- Etop — 외형: 어린 아이 · 포즈: idle
- Simba — 외형: 개 · 포즈: idle

## 사물 시트
- 없음

## s1 — Leaving school
- 배경: bg-01
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.4, 0.7]; Auma walk [0.6, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from left, pose walk
  - c3: enter Auma from left, pose walk
  - c4: pose Akello hungry
- 문장 (Int1):
  1. "On a sunny afternoon, Akello left school with her friends Opolot and Auma." — c1, c2, c3
  2. "The road home was long and dusty." — k1
  3. "'I am hungry,' said Akello." — c4
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c1, c2, c3
- Int2 연결: 1→c1, c2, c3 · 2→c4

## s2 — The shortcut
- 배경: bg-02
- 등장: Akello idle [0.3, 0.7]; Opolot idle [0.5, 0.7]; Auma idle [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello point
  - c2: emphasise Akello point
  - c3: react Opolot smile
  - c4: react Auma smile
  - c5: move Opolot to [0.6, 0.7], pose walk
  - c6: move Auma to [0.8, 0.7], pose walk
- 문장 (Int1):
  1. "Soon Akello saw a narrow path behind the tall grass." — c1, k1
  2. "'Look! That path is a shortcut to our village,' said Akello." — c2
  3. "Opolot and Auma smiled and followed their friend." — c3, c4, c5
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c3, c4, c5

## s3 — Walking the path
- 배경: bg-03
- 등장: Akello walk [0.3, 0.7]; Opolot walk [0.5, 0.7]; Auma walk [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move Akello to [0.4, 0.7], pose walk
  - c2: move Opolot to [0.5, 0.7], pose walk
  - c3: move Auma to [0.6, 0.7], pose walk
  - c4: fx birds singing
  - c5: pose Opolot happy
- 문장 (Int1):
  1. "The three friends walked along the path through the tall grass." — c1, c2, k1
  2. "Birds sang and the grass brushed their arms." — c4
  3. "'This is quick,' said Opolot happily." — c5
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c5
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5

## s4 — The swamp
- 배경: bg-04
- 등장: Akello walk [0.4, 0.6]; Opolot walk [0.3, 0.65]; Auma walk [0.5, 0.65]
- 카메라: k1 pan right 0.3; k2 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Akello to [0.4, 0.6], pose walk
  - c2: move Opolot to [0.3, 0.65], pose walk
  - c3: move Auma to [0.5, 0.65], pose walk
  - c4: pose Akello point
  - c5: pose Akello idle
- 문장 (Int1):
  1. "But the path stopped at a swamp with deep muddy water." — c1, c2, k1
  2. "The mud was soft and brown and wide." — c4, k1
  3. "'Oh no,' said Akello quietly." — c5, k2
- Starter 연결: 1→c1, c2, c3 · 2→c4, k1
- Easy 연결: 1→c1, c2, c3 · 2→c4, k1
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5, k2

## s5 — Turning back
- 배경: bg-04
- 등장: Auma idle [0.4, 0.6]; Akello idle [0.35, 0.6]; Opolot idle [0.45, 0.6]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose Auma idle
  - c2: emphasise Akello idle
  - c3: pose Opolot idle
  - c4: move Akello to [0.2, 0.6], pose walk
  - c5: move Opolot to [0.2, 0.65], pose walk
  - c6: move Auma to [0.2, 0.7], pose walk
- 문장 (Int1):
  1. "'We cannot cross this swamp,' said Auma." — c1
  2. "The friends looked at the water and shook their heads." — c2, c3
  3. "Then they turned back along the narrow path." — c4, c5, k1
- Starter 연결: 1→c1 · 2→c4, c5, c6
- Easy 연결: 1→c1 · 2→c2 · 3→c4, c5, c6
- Int2 연결: 1→c1 · 2→c2 · 3→c4, c5, k1

## s6 — The long road home
- 배경: bg-05
- 등장: Akello walk [0.5, 0.7]; Opolot walk [0.4, 0.7]; Auma walk [0.6, 0.7]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: move Akello to [0.5, 0.7], pose walk
  - c2: move Opolot to [0.4, 0.7], pose walk
  - c3: move Auma to [0.6, 0.7], pose walk
  - c4: pose Akello idle
  - c5: pose Opolot smile
  - c6: pose Auma smile
- 문장 (Int1):
  1. "The friends took the long road home in the evening sun." — c1, c2, c3
  2. "'Shortcuts are not always shorter,' said Akello with a small laugh." — c4
  3. "Opolot and Auma agreed, and they walked home together." — c5, c6, k1
- Starter 연결: 1→c1, c2, c3 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4 · 3→c5, c6
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the shortcut get them home faster?' · 선택지: Yes, No · 정답: No · 힌트: The path leads to a swamp.
- i2: tap, after s3 — 'Tap Simba to see him run.' · 대상: Simba · 반응: idle react
- i3: tap, after s4 — 'Tap Auma to see her worry.' · 대상: Auma · 반응: idle react
- i4: quiz, after s6 — 'What did Akello learn?' · 선택지: Shortcuts are faster, Shortcuts are not always shorter, The swamp is fun · 정답: Shortcuts are not always shorter · 힌트: She said it at the end.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 개구리 소리와 물소리, s6 저녁 길 소리 (새소리)

## 일러스트 명세
- 배경 (5장): bg-01 sunny school path; bg-02 mango trees area; bg-03 tall grass path; bg-04 swamp with muddy water; bg-05 long dusty road with mango tree
- 인물 포즈: Akello idle, walk, point, hungry; Opolot idle, walk, smile, happy; Auma idle, walk, smile; Jajja idle; Etop idle; Simba idle
- 핵심 사물: 없음
- 총 파일 수: 19개 (상한 24개)
