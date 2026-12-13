# noahs-ark — Noah's Ark — 연출 가이드

*교훈: God keeps his promises. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- noah — 외형: 흰 수염의 노인, 갈색 옷 · 포즈: idle, build, kneel, smile
- elephant — 외형: 회색 코끼리 · 포즈: idle, walk
- giraffe — 외형: 긴 목의 기린 · 포즈: idle, walk
- dove — 외형: 흰 비둘기 · 포즈: fly, perch
- crowd — 외형: 노아의 가족 · 포즈: idle, smile

## 사물 시트
- ark — 상태: building → floating → resting
- rainbow — 상태: shine
- branch — 상태: fresh
- light — 상태: glow

## s1 — God tells Noah
- 배경: bg-01
- 등장: noah idle [0.4, 0.75]; light glow [0.65, 0.35]; ark building [0.12, 0.8]
- 카메라: k1 zoom-in noah 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from fade
  - c2: pose noah kneel
  - c3: emphasise light glow
  - c4: enter ark from fade
- 문장 (Int1):
  1. "Long ago, people were unkind and hurt each other." — c3
  2. "God was sad, but Noah loved and obeyed God." — c2
  3. "God said, 'Noah, build a great ark of wood.'" — c1, c3, c4
- Starter 연결: 1→c1, c2 · 2→c2
- Easy 연결: 1→c3 · 2→c1, c2, c4
- Int2 연결: 1→c3 · 2→c2 · 3→c1, c3, c4

## s2 — Building the ark
- 배경: bg-02
- 등장: noah build [0.3, 0.75]; ark building [0.6, 0.7]; elephant walk [0.15, 0.8]; giraffe walk [0.85, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose noah build
  - c2: enter elephant from left, pose walk
  - c3: enter giraffe from right, pose walk
  - c4: emphasise ark building
- 문장 (Int1):
  1. "Noah built the ark, big and strong." — c1, c4
  2. "Animals came two by two, elephants and giraffes." — c2, c3
  3. "Noah's family brought food for everyone inside." — c1
- Starter 연결: 1→c1, c4 · 2→c2, c3
- Easy 연결: 1→c1, c4 · 2→c2, c3
- Int2 연결: 1→c1, c4 · 2→c2, c3 · 3→c1

## s3 — Rain and flood
- 배경: bg-03
- 등장: ark floating [0.5, 0.65]; noah idle [0.12, 0.78]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: fx heavy rain sounds
  - c2: move ark to [0.55, 0.6]
  - c3: fx gentle waves
  - c4: enter noah from left, pose idle
- 문장 (Int1):
  1. "Then rain poured from the sky for many days." — c1
  2. "Water covered the hills, but the ark floated safely." — c2, k1
  3. "Inside, Noah's family and the animals were safe." — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s4 — Water goes down
- 배경: bg-04
- 등장: ark resting [0.5, 0.6]; noah idle [0.5, 0.8]
- 카메라: k1 zoom-out ark 1.3x → 1.0x 2000ms
- 연출:
  - c1: move ark to [0.5, 0.62]
  - c2: pose noah idle
  - c3: fx soft wind
- 문장 (Int1):
  1. "God sent a wind, and the water went down." — c3
  2. "The ark rested on top of a high mountain." — c1, k1
  3. "Noah waited and watched for dry land." — c2
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3 · 2→c1, k1
- Int2 연결: 1→c3 · 2→c3 · 3→c1, k1

## s5 — The dove returns
- 배경: bg-05
- 등장: dove fly [0.4, 0.4]; branch fresh [0.6, 0.4]; ark resting [0.5, 0.7]; noah idle [0.12, 0.4]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter dove from right, pose fly
  - c2: emphasise branch fresh
  - c3: pose dove perch
  - c4: enter noah from left, pose idle
- 문장 (Int1):
  1. "Noah sent a dove out over the water." — c1, c4
  2. "The dove returned with a fresh olive branch." — c2
  3. "Noah knew the trees were growing again." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3

## s6 — The rainbow promise
- 배경: bg-06
- 등장: noah kneel [0.35, 0.75]; crowd smile [0.6, 0.75]; elephant walk [0.85, 0.8]; rainbow shine [0.5, 0.3]; ark building [0.12, 0.8]; light glow [0.2, 0.8]
- 카메라: k1 zoom-out rainbow 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose noah kneel
  - c2: enter rainbow from fade
  - c3: emphasise rainbow shine
  - c4: react crowd smile
  - c5: enter ark from fade
  - c6: enter light from fade
- 문장 (Int1):
  1. "At last everyone came out of the ark." — c4, c5
  2. "Noah thanked God with a happy heart." — c1
  3. "God set a rainbow in the sky as his promise." — c2, c3, k1
- Starter 연결: 1→c2, c3 · 2→c3
- Easy 연결: 1→c2, c3 · 2→c3
- Int2 연결: 1→c4, c5 · 2→c1 · 3→c2, c3, k1, c6

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the elephant.' · 대상: elephant · 반응: walk react
- i2: predict, after s3 — 'Will the water go down?' · 선택지: Yes, it will / No, it will not · 정답: Yes, it will · 힌트: God promised to keep Noah safe.
- i3: tap, after s5 — 'Tap the dove.' · 대상: dove · 반응: perch react
- i4: quiz, after s6 — 'What did God put in the sky?' · 선택지: A rainbow / A star · 정답: A rainbow · 힌트: It is God's promise.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 빗소리, s6 새소리

## 일러스트 명세
- 배경 (6장): bg-01 들판과 언덕; bg-02 방주 짓는 빈터; bg-03 비 내리는 바다; bg-04 산과 물; bg-05 물 위 하늘; bg-06 무지개 하늘 아래 들판
- 인물 포즈: noah idle, build, kneel, smile; elephant idle, walk; giraffe idle, walk; dove fly, perch; crowd idle, smile
- 핵심 사물: ark building; ark floating; ark resting; rainbow shine; branch fresh; light glow
- 총 파일 수: 24개 (상한 24개)
