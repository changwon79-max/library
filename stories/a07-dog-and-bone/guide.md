# dog-and-bone — The Dog and the Bone — 연출 가이드

*교훈: Be happy with what you have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- dog — 외형: 갈색 털을 가진 중간 크기의 개 · 포즈: idle, walk, happy, look-down, bark, sad

## s1 — Dog discovers a bone on the path.
- 배경: Dog discovers a bone on the path.
- 등장: dog happy [0.5, 0.7]
- 카메라: k1 zoom-in dog 1.3x 1500ms
- 연출:
  - c1: enter dog from left, pose happy
  - c2: pose dog idle
  - c3: emphasise dog wag tail
- 문장 (Int1):
  1. "A dog found a bone on the path." — c1
  2. "He felt very happy with his prize." — c2
  3. "He wagged his tail with joy." — c3

## s2 — Dog walks home carrying the bone.
- 배경: Dog walks home carrying the bone.
- 등장: dog walk [0.3, 0.7]
- 카메라: k1 pan right 1.0x 2000ms
- 연출:
  - c1: move dog forward, pose walk
  - c2: pose dog happy
  - c3: fx sun shine
- 문장 (Int1):
  1. "The dog walked home carrying the bone." — c1
  2. "He sang a little tune on the way." — c2
  3. "The sun shone bright above him." — c3, k1

## s3 — Dog looks into a pond and sees his reflection.
- 배경: Dog looks into a pond and sees his reflection.
- 등장: dog look-down [0.5, 0.65]
- 카메라: k1 zoom-in pond 1.4x 1500ms
- 연출:
  - c1: move dog to pond, pose look-down
  - c2: react dog curious
  - c3: fx water ripple
- 문장 (Int1):
  1. "He stopped by a pond and looked down." — c1
  2. "His reflection stared back at him." — c2, k1
  3. "The water was calm and clear." — c3

## s4 — Dog thinks the reflection has a bigger bone.
- 배경: Dog thinks the reflection has a bigger bone.
- 등장: dog look-down [0.5, 0.65]
- 카메라: k1 focus dog 1.3x 1500ms
- 연출:
  - c1: pose dog look-down
  - c2: emphasise dog thought bubble
  - c3: react dog greedy
- 문장 (Int1):
  1. "The reflection seemed to hold a bigger bone." — c1, k1
  2. "The dog thought the other bone was better." — c2
  3. "He imagined a feast with two bones." — c3

## s5 — Dog drops his bone to grab the reflected one.
- 배경: Dog drops his bone to grab the reflected one.
- 등장: dog bark [0.5, 0.65]
- 카메라: k1 zoom-out pond 1.0x 2000ms
- 연출:
  - c1: pose dog bark
  - c2: fx bone drop splash
  - c3: react dog shocked
- 문장 (Int1):
  1. "He dropped his bone to grab the other." — c1, c2
  2. "The water swallowed the real bone quickly." — c2, k1
  3. "He watched the bone sink away." — c3

## s6 — Dog loses the bone and learns a lesson.
- 배경: Dog loses the bone and learns a lesson.
- 등장: dog sad [0.5, 0.7]
- 카메라: k1 zoom-out pond side 1.0x 2000ms
- 연출:
  - c1: pose dog sad
  - c2: emphasise dog nod
  - c3: fx gentle breeze
- 문장 (Int1):
  1. "The dog sat sad and learnt a lesson." — c1
  2. "He promised to be content." — c2
  3. "Be happy with what you have." — c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the dog see in the pond?' · 선택지: His reflection, A fish, A bigger bone · 정답: His reflection · 힌트: The water is calm and clear.
- i2: tap, after s3 — 'Tap the water to see the ripple.' · 반응: water ripple effect
- i3: predict, after s4 — 'What will happen if the dog opens his mouth to grab the other bone?' · 선택지: He keeps his bone, He loses his bone · 정답: He loses his bone · 힌트: The bone in the water is only a reflection.
- i4: quiz, after s5 — 'What happened to the real bone?' · 선택지: It sank, It floated, It disappeared · 정답: It sank · 힌트: The water swallowed it.
- i5: predict, after s6 — 'What will the dog do next time?' · 선택지: Be happy with what he has, Look for more bones, Jump in the pond · 정답: Be happy with what he has · 힌트: He learnt a lesson.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 물결 소리, s5 물 튀는 소리, s6 부드러운 바람 소리

## 일러스트 명세
- 배경 (6장): bg-01 path with bone; bg-02 home path; bg-03 pond; bg-04 pond reflection; bg-05 pond splash; bg-06 path lesson
- 인물 포즈: dog idle, walk, happy, look-down, bark, sad
- 핵심 사물 (3–5개): bone; pond water; reflection; sun; thought bubble
- 총 파일 수: 17개 (상한 24개)
