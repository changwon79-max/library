# anansi-and-moss-covered-rock — Anansi and the Moss-Covered Rock — 연출 가이드

*교훈: Tricks played on others come back to you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Anansi — 외형: 거미 모양의 교활한 트릭스터 · 포즈: idle, walk, speak, sleep, wake, creep, eat
- antelope — 외형: 작은 영양 · 포즈: idle, watch, listen, whisper, laugh
- lion — 외형: 큰 갈기 수사자 · 포즈: idle, speak, sleep
- elephant — 외형: 회색 큰 코끼리 · 포즈: sleep
- monkey — 외형: 갈색 원숭이 · 포즈: sleep

## 사물 시트
- moss-covered-rock — 상태: moss-covered

## s1 — The discovery
- 배경: bg-01
- 등장: Anansi walk [0.2, 0.7]; moss-covered-rock moss-covered [0.5, 0.5]
- 카메라: k1 zoom-in moss-covered-rock 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from left, pose walk
  - c2: move Anansi to [0.5, 0.7], pose walk
  - c3: pose Anansi speak
  - c4: pose Anansi sleep
  - c5: fx soft thud as he falls asleep
- 문장 (Int1):
  1. "Anansi walked through the forest and found a moss-covered rock." — c1, c2, k1
  2. "The rock looked strange, and soft green moss covered it all over." — k1
  3. "He said, 'Isn't this a strange moss-covered rock?' and fell fast asleep." — c3, c4, c5
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→k1 · 3→c3 · 4→c4, c5

## s2 — The trick on Lion
- 배경: bg-02
- 등장: Anansi wake [0.3, 0.7]; lion idle [0.7, 0.7]; moss-covered-rock moss-covered [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose Anansi wake
  - c2: pose Anansi idle
  - c3: move Anansi to [0.5, 0.7], pose speak
  - c4: enter moss-covered-rock from fade
  - c5: pose Anansi speak
  - c6: pose lion speak
  - c7: pose lion sleep
  - c8: fx soft thud as Lion falls
- 문장 (Int1):
  1. "When Anansi woke up, he knew the rock was magic." — c1, c2, c4
  2. "He ran to Lion and said, 'Isn't this a strange moss-covered rock?'" — c3, c5, k1
  3. "Lion said the words too, and he fell asleep at once." — c6, c7, c8
- Starter 연결: 1→c3, c4, c5 · 2→c6, c7
- Easy 연결: 1→c1, c2 · 2→c3, c5 · 3→c6, c7, c8
- Int2 연결: 1→c1, c2, c4 · 2→c3, c5, k1 · 3→c6, c7, c8

## s3 — Stealing suppers
- 배경: bg-02
- 등장: Anansi creep [0.2, 0.7]; lion sleep [0.4, 0.7]; elephant sleep [0.6, 0.7]; monkey sleep [0.8, 0.7]
- 연출:
  - c1: move Anansi to [0.4, 0.7], pose creep
  - c2: pose Anansi eat
  - c3: fx greedy laugh
  - c4: move Anansi to [0.6, 0.7], pose creep
  - c5: pose Anansi eat
  - c6: move Anansi to [0.8, 0.7], pose eat
  - c7: emphasise lion sleep
  - c8: pose Anansi eat
  - c9: fx cheerful tune
- 문장 (Int1):
  1. "Anansi took Lion's supper and ate it happily." — c1, c2, c3
  2. "He played the same trick on Elephant and Monkey." — c4, c5, c6
  3. "Soon he had eaten three fine suppers." — c7, c8, c9
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, c6 · 3→c7, c8, c9

## s4 — Antelope watches
- 배경: bg-01
- 등장: antelope watch [0.2, 0.6]
- 카메라: k1 zoom-in antelope 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter antelope from left, pose watch
  - c2: pose antelope listen
  - c3: pose antelope whisper
- 문장 (Int1):
  1. "A small antelope watched from behind a thick bush." — c1
  2. "She heard the magic words and remembered them well." — c2
  3. "She planned the same trick for Anansi." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — Antelope tricks Anansi
- 배경: bg-02
- 등장: antelope whisper [0.3, 0.7]; Anansi idle [0.7, 0.7]
- 카메라: k1 zoom-in Anansi 1.0x → 1.3x 2000ms
- 연출:
  - c1: enter antelope from left, pose whisper
  - c2: enter Anansi from right, pose idle
  - c3: pose antelope whisper
  - c4: pose Anansi speak
  - c5: pose Anansi sleep
- 문장 (Int1):
  1. "The next day Antelope met Anansi by the rock." — c1, c2
  2. "She whispered, 'Isn't this a strange moss-covered rock?'" — c3
  3. "Anansi said the words too, and he fell fast asleep." — c4, c5, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4, c5
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5, k1

## s6 — Anansi learns his lesson
- 배경: bg-02
- 등장: Anansi wake [0.5, 0.7]; antelope laugh [0.3, 0.7]
- 카메라: k1 zoom-out Anansi 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose antelope laugh
  - c2: pose Anansi wake
  - c3: pose antelope laugh
  - c4: pose Anansi idle
- 문장 (Int1):
  1. "Antelope took Anansi's supper and ate it with a smile." — c1
  2. "When Anansi woke up, his supper was gone." — c2, c3
  3. "He learned his lesson at last." — c4, k1
- Starter 연결: 1→c1 · 2→c2, c3, c4
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the antelope do with the magic words?' · 선택지: Play a trick on Anansi, Tell the other animals, Forget the words · 정답: Play a trick on Anansi · 힌트: She watched Anansi trick the others.
- i2: tap, after s4 — 'Tap the antelope to see her listen.' · 대상: antelope · 반응: listen react
- i3: tap, after s5 — 'Tap Anansi to see him fall asleep.' · 대상: Anansi · 반응: sleep react
- i4: quiz, after s6 — 'Who took Anansi's supper?' · 선택지: Antelope, Lion, Elephant · 정답: Antelope · 힌트: The antelope was laughing nearby.

## 오디오
- 내레이션: 영국식 영어, warm storytelling voice
- 효과음: s4 soft rustle, s5 magic chime, s6 sad note

## 일러스트 명세
- 배경 (2장): bg-01 dense forest path; bg-02 moss-covered rock clearing
- 인물 포즈: Anansi idle, walk, speak, sleep, wake, creep, eat; antelope idle, watch, listen, whisper, laugh; lion idle, speak, sleep; elephant sleep; monkey sleep
- 핵심 사물: moss-covered-rock moss-covered
- 총 파일 수: 20개 (상한 24개)