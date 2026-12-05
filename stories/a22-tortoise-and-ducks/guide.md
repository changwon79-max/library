# tortoise-and-ducks — The Tortoise and the Ducks — 연출 가이드

*교훈: Pride and boasting bring a fall. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- tortoise — 외형: 작고 초록 등껍질을 가진 거북이 · 포즈: idle, watch, hold-stick, proud, fall, sorry
- ducks — 외형: 두 마리의 친근한 오리 · 포즈: idle, fly, carry, land
- villagers — 외형: 마을 광장에 모인 사람들 · 포즈: idle, point, cheer

## 사물 시트
- stick — 상태: brought → held → dropped

## s1 — The tortoise watches ducks
- 배경: bg-01
- 등장: tortoise watch [0.3, 0.7]; ducks fly [0.7, 0.3]
- 카메라: k1 zoom-in tortoise 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter tortoise from left, pose idle
  - c2: pose tortoise watch
  - c3: enter ducks from top, pose fly
  - c4: emphasise tortoise watch
- 문장 (Int1):
  1. "The tortoise lived in a small home beside a quiet pond." — c1, c2
  2. "Every day he watched the ducks fly across the bright sky." — c2, c3
  3. "He wished he could travel and see new places." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c4

## s2 — Ducks offer to carry tortoise
- 배경: bg-01
- 등장: tortoise idle [0.5, 0.7]; ducks idle [0.4, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter ducks from left, pose idle
  - c2: pose ducks idle
  - c3: react tortoise idle
  - c4: fx quack sound
- 문장 (Int1):
  1. "One morning two ducks came to visit him at the pond." — c1
  2. "'You look sad,' said Duck with a kind smile." — c2
  3. "'We can carry you,' said Duck, 'but you must hold a stick.'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c2
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3 · 4→c2

## s3 — Tortoise lifted by stick
- 배경: bg-01
- 등장: tortoise hold-stick [0.5, 0.6]; ducks carry [0.3, 0.5]
- 카메라: k1 zoom-in stick 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ducks from left, pose carry
  - c2: pose tortoise hold-stick
  - c3: pose ducks carry
  - c4: move ducks to [0.3, 0.3], pose fly
  - c5: move tortoise to [0.5, 0.4], pose hold-stick
- 문장 (Int1):
  1. "The ducks brought a strong stick for the tortoise." — c1
  2. "The tortoise held the middle of the stick in his mouth." — c2
  3. "Each duck held one end in its beak." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5

## s4 — Flight over village
- 배경: bg-02
- 등장: tortoise hold-stick [0.5, 0.4]; ducks fly [0.3, 0.3]; villagers point [0.5, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move ducks to [0.3, 0.3], pose fly
  - c2: move tortoise to [0.5, 0.4], pose hold-stick
  - c3: enter villagers from bottom, pose point
  - c4: react villagers point
- 문장 (Int1):
  1. "The ducks flapped hard and lifted him into the sky." — c1, c2
  2. "They flew with him over the small village." — c1, c2, k1
  3. "The people below stopped and pointed up." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1, k1
- Int2 연결: 1→c3 · 2→c4 · 3→c4 · 4→c2

## s5 — Tortoise boasts and drops stick
- 배경: bg-02
- 등장: tortoise proud [0.5, 0.4]; ducks fly [0.3, 0.3]; villagers cheer [0.5, 0.8]
- 카메라: k1 zoom-out tortoise 1.3x → 1.0x 2000ms
- 연출:
  - c1: react villagers cheer
  - c2: pose tortoise proud
  - c3: pose tortoise hold-stick
  - c4: fx stick slip sound
  - c5: move tortoise to [0.5, 0.7], pose fall
- 문장 (Int1):
  1. "The people shouted, 'What a clever tortoise!'" — c1
  2. "The tortoise felt proud and puffed out his chest." — c2
  3. "He opened his mouth to boast." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c2 · 2→c2 · 3→c3, c4, c5
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5

## s6 — Fall and lesson
- 배경: bg-03
- 등장: tortoise sorry [0.5, 0.6]; ducks land [0.4, 0.6]
- 카메라: k1 focus tortoise 1.2x 1500ms
- 연출:
  - c1: pose tortoise fall
  - c2: move ducks to [0.4, 0.6], pose land
  - c3: pose tortoise sorry
  - c4: fx landing sound
- 문장 (Int1):
  1. "He let go of the stick and fell down." — c1
  2. "The ducks landed beside him, and he felt very sorry." — c2, c3
  3. "He learnt that pride and boasting bring a fall." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c2, c3 · 2→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the tortoise keep the stick in his mouth?' · 선택지: Yes, No · 정답: No · 힌트: He wants to boast to the villagers.
- i2: quiz, after s5 — 'What did the people shout at the tortoise?' · 선택지: 'What a clever tortoise!', 'Be careful!', 'Come down!' · 정답: 'What a clever tortoise!' · 힌트: They shouted when he flew over.
- i3: tap, after s3 — 'Tap the stick to see the tortoise hold it.' · 대상: stick · 반응: hold-stick react
- i4: tap, after s6 — 'Tap the tortoise to see him learn.' · 대상: tortoise · 반응: sorry react

## 오디오
- 내레이션: 영국식 영어, 차분하고 이야기하는 목소리
- 효과음: s1 새 날개 소리, s2 꽥 소리, s3 막대기 소리, s4 마을 소리, s5 막대기 떨어지는 소리, s6 착지 소리

## 일러스트 명세
- 배경 (3장): bg-01 grassy pond; bg-02 village sky; bg-03 soft grass landing
- 인물 포즈: tortoise idle, watch, hold-stick, proud, fall, sorry; ducks idle, fly, carry, land; villagers idle, point, cheer
- 핵심 사물: stick brought; stick held; stick dropped
- 총 파일 수: 19개 (상한 24개)
