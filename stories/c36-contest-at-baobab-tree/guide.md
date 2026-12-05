# contest-at-baobab-tree — Contest at the Baobab Tree — 연출 가이드

*교훈: Wit is better than strength. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Elephant — 외형: 큰 귀와 긴 코를 가진 회색 코끼리 · 포즈: idle, lift, trumpet, pull, shame
- Lion — 외형: 갈색 갈기를 가진 사자 · 포즈: idle, push, roar, admit
- Mouse — 외형: 작은 회색 생쥐 · 포즈: idle, step-forward, clever, tie-rope, call, dance
- animals — 외형: 여러 작은 동물들 · 포즈: idle, cheer, laugh, clap

## 사물 시트
- rope — 상태: loose → tied-to-tree → pulled-taut

## s1 — The gathering
- 배경: bg-01
- 등장: Elephant idle [0.4, 0.7]; Lion idle [0.6, 0.7]; Mouse idle [0.5, 0.75]; animals idle [0.5, 0.5]
- 카메라: k1 zoom-in Elephant 1.0x → 1.3x 1500ms; k2 pan right 0.3
- 연출:
  - c1: enter animals from fade, pose idle
  - c2: enter Elephant from left, pose idle
  - c3: pose Elephant trumpet
  - c4: react animals cheer
- 문장 (Int1):
  1. "One day the animals met under the great baobab tree." — c1, c2, k2
  2. "'Let us hold a contest,' said Elephant, 'to find the strongest animal here.'" — c3, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k2 · 2→c3, k1 · 3→c4

## s2 — Elephant lifts the log
- 배경: bg-01
- 등장: Elephant lift [0.5, 0.65]; animals idle [0.5, 0.5]
- 카메라: k1 zoom-in Elephant 1.0x → 1.4x 1500ms; k2 focus Elephant 1.2x 1200ms
- 연출:
  - c1: pose Elephant lift
  - c2: pose Elephant trumpet
  - c3: idle animals idle
- 문장 (Int1):
  1. "Elephant lifted a heavy log above his head." — c1, k1
  2. "'Look at my strength!' he trumpeted proudly." — c2, c3, k2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3, k2

## s3 — Lion pushes the rock
- 배경: bg-01
- 등장: Lion push [0.5, 0.65]; animals idle [0.5, 0.5]
- 카메라: k1 pan right 0.4; k2 zoom-in Lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Lion push
  - c2: pose Lion roar
  - c3: idle animals idle
- 문장 (Int1):
  1. "Lion pushed a big rock across the dusty ground." — c1, k1
  2. "'I am very strong,' he roared, 'and nobody can beat me.'" — c2, c3, k2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3, k2

## s4 — Mouse asks for a turn
- 배경: bg-01
- 등장: Mouse step-forward [0.3, 0.7]; Elephant idle [0.6, 0.65]; Lion idle [0.7, 0.65]; animals idle [0.5, 0.5]
- 카메라: k1 focus Mouse 1.2x 1200ms; k2 pan left 0.2
- 연출:
  - c1: enter Mouse from left, pose step-forward
  - c2: pose Mouse step-forward
  - c3: react animals laugh
  - c4: pose Lion roar
- 문장 (Int1):
  1. "Little Mouse asked for a turn too." — c1, c2, k1
  2. "The big animals laughed at her." — c3, k2
  3. "'You are too small,' they said." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, k2 · 3→c4

## s5 — The challenge
- 배경: bg-01
- 등장: Mouse clever [0.3, 0.7]; Elephant idle [0.7, 0.65]; animals idle [0.5, 0.5]
- 카메라: k1 zoom-in Mouse 1.0x → 1.3x 1500ms; k2 zoom-in rope 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose Mouse clever
  - c2: pose Elephant idle
  - c3: emphasise rope loose
- 문장 (Int1):
  1. "'I challenge Elephant to a pulling game,' said Mouse." — c1, k1
  2. "We will each hold one end of the rope and pull." — c1, c3, k2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c1, c3, k2 · 3→c2

## s6 — The rope and the tree
- 배경: bg-01
- 등장: Mouse tie-rope [0.3, 0.7]; Elephant pull [0.7, 0.65]; animals idle [0.5, 0.5]
- 카메라: k1 zoom-in rope 1.0x → 1.4x 1500ms; k2 zoom-out Elephant 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Mouse tie-rope
  - c2: pose rope tied-to-tree
  - c3: pose Mouse call
  - c4: pose Elephant pull
  - c5: pose rope pulled-taut
  - c6: pose Mouse dance
- 문장 (Int1):
  1. "Mouse tied one end of the rope to the baobab tree." — c1, c2, k1
  2. "Elephant pulled and pulled, but the rope did not move." — c4, c5, k2
  3. "'That tree is stronger than you!' laughed Mouse." — c6
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2, k1 · 2→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c4, c5, k2 · 4→c6

## s7 — The winner
- 배경: bg-01
- 등장: Elephant shame [0.6, 0.65]; Lion admit [0.4, 0.65]; Mouse dance [0.5, 0.7]; animals clap [0.5, 0.5]
- 카메라: k1 focus Mouse 1.2x 1200ms; k2 pan right 0.3
- 연출:
  - c1: pose Elephant shame
  - c2: pose Lion admit
  - c3: react animals clap
  - c4: pose Mouse dance
- 문장 (Int1):
  1. "The animals clapped for clever little Mouse." — c3, c4, k2
  2. "She had used a trick to win the contest." — c4
  3. "From that day, they knew wit is better than strength." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'Who will win the pulling game?' · 선택지: Elephant, Mouse · 정답: Mouse · 힌트: Mouse has clever ideas.
- i2: quiz, after s6 — 'What did Mouse tie the rope to?' · 선택지: The baobab tree, A rock, Elephant's trunk · 정답: The baobab tree · 힌트: The tree is stronger than you.
- i3: tap, after s2 — 'Tap Elephant to see him lift the log.' · 대상: Elephant · 반응: lift react
- i4: tap, after s7 — 'Tap Mouse to celebrate.' · 대상: Mouse · 반응: dance react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 이야기하는 목소리
- 효과음: s2 코끼리 소리, s3 사자 울음소리, s6 당기는 소리, s7 환호 소리

## 일러스트 명세
- 배경 (1장): bg-01 baobab tree clearing
- 인물 포즈: Elephant idle, lift, trumpet, pull, shame; Lion idle, push, roar, admit; Mouse idle, step-forward, clever, tie-rope, call, dance; animals idle, cheer, laugh, clap
- 핵심 사물: rope loose; rope tied-to-tree; rope pulled-taut
- 총 파일 수: 23개 (상한 24개)
