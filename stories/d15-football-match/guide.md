# football-match — The Football Match — 연출 가이드

*교훈: Everyone can play. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 노란 드레스를 입은 소녀 · 포즈: idle, walk, run, kick
- Opolot — 외형: 소년 · 포즈: say, join, cheer
- Auma — 외형: 소녀 · 포즈: walk, join, run, pass, cheer
- Madam Rose — 외형: 교사 · 포즈: pick, say, lift
- Okello — 외형: 괭이를 든 남자 · 포즈: dig
- Jajja — 외형: 할머니 · 포즈: smile
- Etop — 외형: 어린 소년 · 포즈: listen

## 사물 시트
- ball — 상태: still → moving → in-net
- whistle — 상태: silent → blown

## s1 — Morning wake-up
- 배경: bg-01
- 등장: Akello idle [0.5, 0.7]; Etop listen [0.3, 0.7]; Jajja smile [0.7, 0.65]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from bottom, pose idle
  - c3: enter Etop from left, pose listen
  - c4: enter Jajja from right, pose smile
- 문장 (Int1):
  1. "Akello woke up early under the big mango tree." — c1, k1
  2. "'Today is the football match!' she told her brother Etop." — c1, c3
  3. "Jajja smiled and said, 'Play well, my girl.'" — c4
- Starter 연결: 1→c1 · 2→c1, c3
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c4

## s2 — Walk to school
- 배경: bg-02
- 등장: Akello walk [0.3, 0.7]; Auma walk [0.4, 0.7]; Opolot say [0.6, 0.7]; Okello dig [0.8, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Auma from left, pose walk
  - c5: enter Opolot from left, pose say
  - c6: enter Okello from right, pose dig
- 문장 (Int1):
  1. "Akello and Auma walked along the dusty road." — c1, c2, k1
  2. "They passed the cassava garden where Okello was digging." — c6, k1
  3. "'Hurry, the match starts soon!' said Opolot." — c5
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c1, c2, k1
- Int2 연결: 1→c1, c2, k1 · 2→c5 · 3→c6

## s3 — Team picking
- 배경: bg-03
- 등장: Madam Rose pick [0.5, 0.5]; Akello idle [0.3, 0.6]; Auma join [0.4, 0.6]; Opolot join [0.6, 0.6]
- 연출:
  - c1: enter Madam Rose from top, pose pick
  - c3: enter Akello from left, pose idle
  - c4: enter Auma from left, pose join
  - c5: enter Opolot from left, pose join
  - c6: pose Madam Rose say
- 문장 (Int1):
  1. "Madam Rose picked the teams on the school field." — c1
  2. "'Akello, you will play forward,' she said with a smile." — c3, c6
  3. "Auma and Opolot joined the same team." — c4, c5
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c4, c5
- Int2 연결: 1→c1 · 2→c3, c6 · 3→c4, c5

## s4 — The match begins
- 배경: bg-03
- 등장: Akello run [0.3, 0.7]; Auma run [0.5, 0.7]; Opolot say [0.7, 0.6]; Madam Rose say [0.5, 0.5]; ball still [0.3, 0.7]; whistle silent [0.5, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose whistle blown
  - c2: move Akello to [0.5, 0.7], pose run
  - c3: pose ball moving
  - c4: pose Opolot say
- 문장 (Int1):
  1. "The whistle blows and the game starts." — c1
  2. "Akello sprints forward with the ball at her feet." — c2, c3
  3. "'Pass the ball, Akello!' called Opolot." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s5 — The final minutes
- 배경: bg-03
- 등장: Auma run [0.3, 0.6]; Akello idle [0.7, 0.6]; Opolot say [0.5, 0.5]; ball moving [0.3, 0.6]
- 카메라: k1 zoom-in ball 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Auma to [0.7, 0.6], pose run
  - c2: pose ball moving
  - c3: pose Auma pass
  - c4: move ball to [0.7, 0.6], pose moving
- 문장 (Int1):
  1. "Akello scored too, and the score was one all near the end." — c1
  2. "Auma ran with the ball towards the goal." — c1, c2
  3. "She passed it to Akello at the last minute." — c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, c4

## s6 — The winning goal
- 배경: bg-03
- 등장: Akello kick [0.5, 0.6]; ball in-net [0.5, 0.5]; Auma cheer [0.4, 0.6]; Opolot cheer [0.6, 0.6]; Madam Rose lift [0.5, 0.4]
- 카메라: k1 zoom-in Akello 1.0x → 1.4x 1500ms; k2 zoom-out ball 1.4x → 1.0x 2000ms
- 연출:
  - c1: pose Akello kick
  - c2: pose ball in-net
  - c3: pose Auma cheer
  - c4: pose Opolot cheer
  - c5: pose Madam Rose lift
  - c6: fx cheering sound
- 문장 (Int1):
  1. "Akello kicked the ball hard into the net." — c1, c2, k1
  2. "'Goal! We won!' they cheered together." — c3, c4, c6
  3. "Madam Rose smiled and said, 'Everyone can play.'" — c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, c6 · 3→c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Who will score the winning goal?' · 선택지: Akello, Auma, Opolot · 정답: Akello · 힌트: Akello plays forward near the goal.
- i2: tap, after s4 — 'Tap the whistle to hear it blow.' · 대상: whistle · 반응: blown react
- i3: tap, after s6 — 'Tap Akello to see her kick.' · 대상: Akello · 반응: kick react
- i4: quiz, after s5 — 'What was the score before the last goal?' · 선택지: One all, Two nil, Nil nil · 정답: One all · 힌트: The score was one all near the end.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 활기찬 목소리
- 효과음: s4 휘슬 소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 mud-brick house under mango tree; bg-02 dusty road past cassava garden; bg-03 school football field
- 인물 포즈: Akello idle, walk, run, kick; Opolot say, join, cheer; Auma walk, join, run, pass, cheer; Madam Rose pick, say, lift; Okello dig; Jajja smile; Etop listen
- 핵심 사물: ball moving; ball in-net; whistle blown
- 총 파일 수: 24개 (상한 24개)