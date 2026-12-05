# tortoise-hare — The Tortoise and the Hare — 연출 가이드

*교훈: Slow and steady wins the race. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hare — 외형: 큰 귀와 긴 다리를 가진 갈색 토끼 · 포즈: idle, run, sleep, boast, startled
- tortoise — 외형: 초록 등껍질을 가진 작은 거북 · 포즈: idle, walk, win
- crowd — 외형: 풀밭에 모인 작은 동물들 · 포즈: cheer

## 사물 시트
- 없음

## s1 — The challenge
- 배경: bg-01
- 등장: hare idle [0.3, 0.7]; tortoise idle [0.7, 0.75]
- 카메라: k1 zoom-in tortoise 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hare from left, pose idle
  - c2: enter tortoise from right, pose idle
  - c3: pose hare boast
- 문장 (Int1):
  1. "One sunny morning the hare challenged the tortoise to a race." — c1, c2
  2. "He said, 'You are so slow!'" — c3
  3. "The tortoise replied, 'I can beat you.'" — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1 · 2→c3 · 3→c1

## s2 — The race begins
- 배경: bg-02
- 등장: hare run [0.2, 0.7]; tortoise walk [0.5, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move hare to [0.8, 0.7], pose run
  - c2: move tortoise to [0.6, 0.75], pose walk
- 문장 (Int1):
  1. "The race began and the hare sprinted down the path." — c1, k1
  2. "The tortoise moved forward at a slow, steady pace." — c2
  3. "Soon the hare was only a small dot." — c1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s3 — The hare rests
- 배경: bg-03
- 등장: hare sleep [0.4, 0.6]
- 연출:
  - c1: pose hare sleep
  - c2: fx soft snore sound
- 문장 (Int1):
  1. "The hare stopped under a large tree because he wanted a rest." — c1
  2. "'I have plenty of time,' he said." — c1
  3. "He closed his eyes in the cool shade." — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c2

## s4 — The tortoise passes
- 배경: bg-02
- 등장: tortoise walk [0.3, 0.75]; hare sleep [0.6, 0.6]; crowd cheer [0.5, 0.5]
- 연출:
  - c1: move tortoise to [0.7, 0.75], pose walk
  - c2: react crowd cheer
- 문장 (Int1):
  1. "The tortoise walked past the tree but she did not stop." — c1
  2. "She kept her eyes on the finish line." — c1
  3. "Her friends cheered quietly as she moved along." — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c2

## s5 — The hare wakes
- 배경: bg-02
- 등장: hare run [0.2, 0.7]; tortoise win [0.8, 0.75]; crowd cheer [0.5, 0.5]
- 카메라: k1 zoom-out tortoise 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose hare startled
  - c2: move hare to [0.8, 0.7], pose run
  - c3: react crowd cheer
- 문장 (Int1):
  1. "The hare opened his eyes and saw the sun low in the sky." — c1
  2. "He sprinted to the finish but the tortoise was already there." — c2
  3. "The crowd was cheering for the winner." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s6 — The winner
- 배경: bg-01
- 등장: tortoise win [0.5, 0.7]; hare idle [0.3, 0.7]; crowd cheer [0.6, 0.5]
- 연출:
  - c1: pose tortoise win
  - c2: react hare idle
  - c3: fx cheering sound
- 문장 (Int1):
  1. "The tortoise was the winner at last." — c1
  2. "The crowd cheered proudly, 'Well done, steady friend!'" — c1, c3
  3. "The hare said, 'You win because you are steady.'" — c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the hare wake up in time?' · 선택지: Yes, No · 정답: No · 힌트: He sleeps soundly under the tree.
- i2: tap, after s2 — 'Tap the hare to see him run.' · 대상: hare · 반응: run react
- i3: tap, after s6 — 'Tap the tortoise to celebrate.' · 대상: tortoise · 반응: win react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 느린 목소리
- 효과음: s3 코 고는 소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 sunny meadow; bg-02 race track through the field; bg-03 shady oak tree
- 인물 포즈: hare idle, run, sleep, boast, startled; tortoise idle, walk, win; crowd cheer
- 핵심 사물: 없음
- 총 파일 수: 12개 (상한 24개)
