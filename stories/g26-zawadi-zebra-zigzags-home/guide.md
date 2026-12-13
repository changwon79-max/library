# zawadi-zebra-zigzags-home — Zawadi Zebra Zigzags Home — 연출 가이드

*교훈: Stay close to your family, and listen for them if you get lost. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Zigzag, zigzag, Zawadi!"이 나올 때마다 Zawadi가 지그재그로 달리는 포즈(zigzag)로 통통, s5에서는 기쁘게(happy), 글자 배지 fx "Z z — zigzag!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). Z로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- zawadi — 외형: 어린 얼룩말, 굵은 흑백 지그재그 줄무늬 · 포즈: idle, zoom, lost, zigzag, happy, cheer
- herd — 외형: 얼룩말 무리 · 포즈: idle, call, cheer
- mother — 외형: 엄마 얼룩말 · 포즈: nuzzle

## 사물 시트
- butterfly — 지그재그 무늬 날개의 나비 · 상태: fly
- zip — 찾기 장면 그림: zip · 상태: shown
- zigzag-path — 찾기 장면 그림: 지그재그 오솔길 · 상태: shown
- zebra-crossing — 찾기 장면 그림: 얼룩말 무늬 횡단보도 · 상태: shown
- zoo — 찾기 장면 그림: zoo · 상태: shown

## s1 — Zawadi the zebra
- 배경: bg-01
- 등장: zawadi idle [0.4, 0.78]; herd idle [0.76, 0.76]
- 카메라: k1 zoom-in zawadi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter zawadi from left, pose idle
  - c2: emphasise herd idle
- 문장 (Int1):
  1. "Zawadi is a young zebra with zigzag stripes." — c1, k1
  2. "She lives with her herd near Lake Mburo." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — Zoom!
- 배경: bg-02
- 등장: zawadi zoom [0.2, 0.78]; butterfly fly [0.4, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise butterfly fly
  - c2: move zawadi to [0.7, 0.78], pose zoom
  - c3: move butterfly to [0.9, 0.4]
  - c4: react zawadi zigzag
  - c5: fx Z z — zigzag!
- 문장 (Int1):
  1. "One day, Zawadi sees a beautiful butterfly." — c1
  2. "She zooms after it, far away from her herd." — c2, c3, k1
  3. "Zigzag, zigzag, Zawadi!" — c4, c5
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5

## s3 — Lost
- 배경: bg-03
- 등장: zawadi lost [0.45, 0.78]
- 카메라: k1 zoom-out zawadi 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx Zero zebras!
  - c2: pose zawadi lost
  - c3: fx Bye, butterfly!
- 문장 (Int1):
  1. "Soon the butterfly flies away." — c3
  2. "Zawadi looks around, but she can see zero zebras." — c1, c2, k1
  3. "She is lost!" — c2
- Starter 연결: 1→c2 · 2→c1, k1
- Easy 연결: 1→c3 · 2→c1, c2, k1
- Int2 연결: 1→c3 · 2→c1, c2, k1 · 3→c2

## s4 — Zigzag home
- 배경: bg-03
- 등장: zawadi zigzag [0.2, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: fx Zawadi! Zawadi!
  - c2: move zawadi to [0.75, 0.8], pose zigzag
  - c3: react zawadi zigzag
  - c4: fx Z z — zigzag!
- 문장 (Int1):
  1. "Then she hears her herd calling, 'Zawadi! Zawadi!'" — c1
  2. "She zigzags through the bushes towards the sound." — c2, k1
  3. "Zigzag, zigzag, Zawadi!" — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — Home with the herd
- 배경: bg-04
- 등장: zawadi happy [0.4, 0.78]; mother nuzzle [0.56, 0.76]; herd cheer [0.8, 0.76]
- 카메라: k1 zoom-out zawadi 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose herd cheer
  - c2: pose mother nuzzle
  - c3: react zawadi happy
  - c4: react zawadi happy
  - c5: fx Z z — zigzag!
- 문장 (Int1):
  1. "At last, Zawadi zooms back to her herd." — c1
  2. "Her mother nuzzles her, and Zawadi stays close." — c2, c3, k1
  3. "Zigzag, zigzag, Zawadi!" — c4, c5
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c2 · 3→c4, c5, k1
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5

## s6 — Find the z things
- 배경: bg-05
- 등장: zip shown [0.18, 0.82]; zigzag-path shown [0.36, 0.62]; zebra-crossing shown [0.55, 0.82]; zoo shown [0.72, 0.62]; zawadi idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise zip shown
  - c2: emphasise zigzag-path shown
  - c3: emphasise zebra-crossing shown
  - c4: emphasise zoo shown
  - c5: react zawadi idle
  - c6: fx Find the z things!
- 문장 (Int1):
  1. "Look around and find things that begin with z." — c5, c6
  2. "There is a zip, a zigzag path and a zebra crossing." — c1, c2, k1
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c5, c6 · 2→c1, c2, k1

## s7 — Zz Cheer
- 배경: bg-04
- 등장: zawadi cheer [0.4, 0.78]; herd cheer [0.74, 0.76]; mother nuzzle [0.6, 0.76]; zip shown [0.12, 0.2]; zigzag-path shown [0.37, 0.2]; zebra-crossing shown [0.63, 0.2]; zoo shown [0.88, 0.2]
- 카메라: k1 zoom-out zawadi 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx Z z!
  - c2: pose zawadi cheer
  - c3: emphasise zip shown
  - c4: emphasise zigzag-path shown
  - c5: emphasise zebra-crossing shown
  - c6: emphasise zoo shown
  - c7: react herd cheer
- 문장 (Int1):
  1. "Z is for Zawadi, the zebra." — c1, c2
  2. "Z is for zigzag and zoom." — c1, c4
  3. "Z is for zip and zero." — c1, c3
  4. "Clap for Z and z!" — c7, k1
- Starter 연결: 1→c1, c2 · 2→c7, k1
- Easy 연결: 1→c1, c2 · 2→c1, c4 · 3→c7, k1
- Int2 연결: 1→c1, c2 · 2→c1, c4 · 3→c1, c3 · 4→c1, c5, c6 · 5→c7, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the butterfly.' · 대상: butterfly · 반응: fly react
- i2: predict, after s3 — 'How can Zawadi find her herd?' · 선택지: Listen for them / Run faster and faster · 정답: Listen for them · 힌트: Her herd will call.
- i3: tap, after s6 — 'Tap the zip.' · 대상: zip · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with z?' · 선택지: bed / zebra / cat · 정답: zebra · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Zigzag, zigzag, Zawadi!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- Z로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 다그닥다그닥, s3 조용한 밤 벌레 소리, s4 먼 데서 부르는 소리, s5 히힝, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 음부로 호수 근처 평원; bg-02 멀리 펼쳐진 평원; bg-03 저녁 덤불숲; bg-04 해 질 녘 무리 곁; bg-05 z로 시작하는 것이 있는 장면
- 인물 포즈: zawadi idle, zoom, lost, zigzag, happy, cheer; herd idle, call, cheer; mother nuzzle
- 핵심 사물: butterfly fly; zip shown; zigzag-path shown; zebra-crossing shown; zoo shown
- s6 찾기 장면: zip, zigzag-path, zebra-crossing, zoo — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 20개 (상한 24개)
