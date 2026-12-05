# lake-trip — The Lake Trip — 연출 가이드

*교훈: Water is beautiful, but stay safe. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: yellow flower dress · 포즈: idle, pack, ride, walk, wade, build, tell
- Opolot — 외형: school clothes · 포즈: ride, play
- Auma — 외형: school clothes · 포즈: ride, clap, eat
- Madam Rose — 외형: teacher clothes · 포즈: ride, call
- Apio — 외형: mother clothes · 포즈: idle
- Etop — 외형: child clothes · 포즈: idle
- Nono — 외형: goat · 포즈: watch
- Jajja — 외형: grandmother clothes · 포즈: idle, hug
- Fishermen — 외형: fishing clothes · 포즈: push-boat

## 사물 시트
- bag — 상태: empty → packed
- water-level — 상태: shallow → deep → shallow
- sand-castle — 상태: not-built → built
- mango — 상태: whole → eaten

## s1 — Packing for the trip
- 배경: bg-01
- 등장: Akello pack [0.3, 0.7]; Apio idle [0.7, 0.7]; Etop idle [0.2, 0.5]; Nono watch [0.25, 0.55]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Apio from right, pose idle
  - c4: enter Etop from left, pose idle
  - c6: enter Nono from right, pose watch
  - c7: pose Akello pack
  - c13: fx bag packing sound
- 문장 (Int1):
  1. "Akello packed her small bag for the big trip." — c7, c13
  2. "'I am going to the lake!' Akello told Apio." — c2
  3. "Etop waved and Nono the goat watched her." — c4, c6
- Starter 연결: 1→c7 · 2→c2
- Easy 연결: 1→c7, c13 · 2→c2
- Int2 연결: 1→c7, c13 · 2→c2 · 3→c4, c6
## s2 — Journey on the boda boda
- 배경: bg-02
- 등장: Madam Rose ride [0.3, 0.6]; Akello ride [0.4, 0.6]; Opolot ride [0.5, 0.6]; Auma ride [0.6, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Madam Rose from left, pose ride
  - c2: enter Akello from left, pose ride
  - c3: enter Opolot from left, pose ride
  - c4: enter Auma from left, pose ride
  - c5: move Madam Rose to [0.3, 0.6], pose ride
  - c6: move Akello to [0.4, 0.6], pose ride
  - c7: move Opolot to [0.5, 0.6], pose ride
  - c8: move Auma to [0.6, 0.6], pose ride
- 문장 (Int1):
  1. "Akello travelled with Madam Rose, Opolot and Auma." — c1, c2, c3
  2. "They rode on a boda boda past gardens of cassava and groundnuts." — c5, c6, k1
  3. "'I see the water!' Opolot shouted." — c7
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c5, c6, k1 · 3→c7
## s3 — First sight of the lake
- 배경: bg-03
- 등장: Akello idle [0.3, 0.7]; Auma clap [0.5, 0.7]; Fishermen push-boat [0.7, 0.5]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c3: enter Auma from left, pose clap
  - c6: pose Auma clap
  - c7: move Fishermen to [0.7, 0.5], pose push-boat
  - c8: fx bird calling sound
- 문장 (Int1):
  1. "The lake was big and blue like the sky." — c1, c3, k1
  2. "Fishermen pushed their boats onto the sand." — c7
  3. "'It is so beautiful!' Auma said." — c6
- Starter 연결: 1→c1 · 2→c7
- Easy 연결: 1→c1, c3 · 2→c6
- Int2 연결: 1→c1, c3, k1 · 2→c7 · 3→c6, c8
## s4 — Deep water danger
- 배경: bg-03
- 등장: Akello wade [0.4, 0.6]; Madam Rose call [0.6, 0.5]
- 카메라: k1 zoom-in water-level 1.0x → 1.4x 2000ms
- 연출:
  - c1: pose Akello walk
  - c2: pose Akello wade
  - c3: emphasise water-level deep
  - c4: pose Madam Rose call
  - c5: move Akello to [0.3, 0.65], pose wade
- 문장 (Int1):
  1. "Akello walked in and the water rose to her knees." — c1, c2, c3
  2. "She stepped deeper, but the water pulled at her dress." — c2, c5
  3. "Madam Rose called, 'Come back! Deep water is not safe alone.'" — c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4 · 3→c4
- Int2 연결: 1→c1, c2, c3 · 2→c2, c5 · 3→c4, k1
## s5 — Safe play at the edge
- 배경: bg-03
- 등장: Akello build [0.3, 0.7]; Opolot play [0.4, 0.7]; Auma eat [0.5, 0.7]
- 연출:
  - c1: pose Akello build
  - c2: pose Opolot play
  - c3: pose Auma eat
  - c5: emphasise sand-castle built
  - c7: fx happy laughter sound
- 문장 (Int1):
  1. "Akello played at the edge where the water was shallow." — c1
  2. "They built sand castles and ate sweet mangoes with Opolot and Auma." — c1, c2, c3
  3. "'This is the best trip,' she said with a smile." — c1, c7
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c5 · 3→c1, c7
- Int2 연결: 1→c1 · 2→c1, c2, c3 · 3→c1, c7
## s6 — Evening under the mango tree
- 배경: bg-01
- 등장: Akello tell [0.4, 0.7]; Jajja hug [0.6, 0.7]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose idle
  - c3: pose Akello tell
  - c5: pose Jajja hug
  - c6: fx evening cricket sound
- 문장 (Int1):
  1. "In the evening, Akello sat with Jajja under the mango tree." — c1, c2
  2. "'I learned never to go into deep water alone,' she said." — c3
  3. "Jajja smiled and said, 'Water is beautiful, but stay safe.'" — c5, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, c6 · 2→c3 · 3→c5, k1
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello listen to Madam Rose and stay safe?' · 선택지: Yes, No · 정답: Yes · 힌트: Madam Rose is a kind teacher who cares for the children.
- i2: tap, after s4 — 'Tap Akello to see her wade back to safety.' · 대상: Akello · 반응: wade react
- i3: tap, after s5 — 'Tap the sand castle to see it finished.' · 대상: sand-castle · 반응: built react
- i4: quiz, after s6 — 'What did Jajja say at the end of the story?' · 선택지: Water is beautiful, but stay safe., Never go to the lake., Swim in deep water. · 정답: Water is beautiful, but stay safe. · 힌트: The moral of the story.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 가방 싸는 소리, s2 보다보다 엔진 소리, s3 새 울음소리, s4 물 튀는 소리, s5 웃음소리, s6 저녁 귀뚜라미 소리

## 일러스트 명세
- 배경 (3장): bg-01 home yard with mango tree; bg-02 dirt road through cassava and groundnut gardens; bg-03 lake shore
- 인물 포즈: Akello idle, pack, ride, walk, wade, build, tell; Opolot ride, play; Auma ride, clap, eat; Madam Rose ride, call; Apio idle; Etop idle; Nono watch; Jajja idle, hug; Fishermen push-boat
- 핵심 사물: sand-castle built
- 총 파일 수: 24개 (상한 24개)