# tortoise-hare — The Tortoise and the Hare — 연출 가이드

*교훈: Slow and steady wins the race. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hare — 외형: 큰 귀와 긴 다리를 가진 갈색 토끼 · 포즈: idle, run, sleep, boast
- tortoise — 외형: 초록 등껍질을 가진 작은 거북 · 포즈: idle, walk, win

## s1 — A sunny meadow where the hare challenges the tortoise to a race.
- 배경: A sunny meadow where the hare challenges the tortoise to a race.
- 등장: hare idle [0.3, 0.7]; tortoise idle [0.7, 0.75]
- 카메라: k1 zoom-in tortoise 1.3x 1500ms
- 연출:
  - c1: enter hare from left, pose idle
  - c2: enter tortoise from right, pose idle
  - c3: pose hare boast
- 문장 (Int1):
  1. "One sunny morning the hare challenged the tortoise to a race." — c1, c2
  2. "He said, 'You are so slow!'" — c3
  3. "The tortoise replied, 'I can beat you.'" — c2, k1

## s2 — The race track through the green field.
- 배경: The race track through the green field.
- 등장: hare run [0.2, 0.7]; tortoise walk [0.5, 0.75]
- 연출:
  - c1: move hare to right, pose run
  - c2: move tortoise forward slowly, pose walk
- 문장 (Int1):
  1. "The race began and the hare sprinted down the path." — c1
  2. "The tortoise moved forward at a slow, steady pace." — c2
  3. "Soon the hare was only a small dot." — c1

## s3 — A large shady tree where the hare rests.
- 배경: A large shady tree where the hare rests.
- 등장: hare sleep [0.4, 0.6]
- 연출:
  - c1: pose hare sleep
  - c2: fx soft snore sound
- 문장 (Int1):
  1. "The hare stopped under a large tree because he wanted a rest." — c1
  2. "'I have plenty of time,' he said." — c1
  3. "He closed his eyes in the cool shade." — c1, c2

## s4 — The quiet path past the sleeping hare.
- 배경: The quiet path past the sleeping hare.
- 등장: tortoise walk [0.3, 0.75]; hare sleep [0.6, 0.6]
- 연출:
  - c1: move tortoise forward slowly, pose walk
  - c2: react hare sleep, no move
- 문장 (Int1):
  1. "The tortoise walked past the tree but she did not stop." — c1
  2. "She kept her eyes on the finish line." — c1
  3. "Her friends cheered quietly as she moved along." — c1, c2

## s5 — The finish line at the end of the track.
- 배경: The finish line at the end of the track.
- 등장: hare run [0.2, 0.7]; tortoise win [0.8, 0.75]
- 카메라: k1 zoom-out finish line 1.0x 2000ms
- 연출:
  - c1: pose hare sleep, then emphasise hare startled
  - c2: move hare to finish, pose run
- 문장 (Int1):
  1. "The hare opened his eyes and saw the sun low in the sky." — c1
  2. "He sprinted to the finish but the tortoise was already there." — c2
  3. "The crowd was cheering for the winner." — c2, k1

## s6 — The meadow after the race, with cheering animals.
- 배경: The meadow after the race, with cheering animals.
- 등장: tortoise win [0.5, 0.7]; hare idle [0.3, 0.7]
- 연출:
  - c1: pose tortoise win
  - c2: react hare idle, head down
  - c3: fx cheering sound
- 문장 (Int1):
  1. "Finally the tortoise crossed the finish line first." — c1
  2. "The crowd cheered, 'Well done, steady friend!'" — c1, c3
  3. "The hare said, 'You win because you are steady.'" — c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Who will win the race?' · 선택지: The hare, The tortoise · 정답: The tortoise · 힌트: Think about who does not stop.
- i2: tap, after s3 — 'Tap the sleeping hare.' · 반응: hare react startled, then back to sleep
- i3: predict, after s4 — 'Will the tortoise stop to rest?' · 선택지: Yes, No · 정답: No · 힌트: She keeps going.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 느린 목소리
- 효과음: s3 코 고는 소리, s6 환호 소리

## 일러스트 명세
- 배경 (6장): bg-01 sunny meadow; bg-02 race track; bg-03 shady tree; bg-04 quiet path; bg-05 finish line; bg-06 meadow after race
- 인물 포즈: hare idle, run, sleep, boast; tortoise idle, walk, win
- 핵심 사물 (3–5개): finish line flag; large tree; race path stones
- 총 파일 수: 16개 (상한 24개)
