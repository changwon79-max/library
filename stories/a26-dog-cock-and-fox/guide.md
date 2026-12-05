# dog-cock-and-fox — The Dog, the Cock and the Fox — 연출 가이드

*교훈: Cleverness can turn danger away. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- dog — 외형: 갈색 털을 가진 중형 개 · 포즈: idle, walk, sleep, growl, wag-tail
- cock — 외형: 붉은 볏과 화려한 깃털을 가진 수탉 · 포즈: idle, fly-up, perch, crow, think, happy, smile, walk
- fox — 외형: 붉은 털과 덥수룩한 꼬리를 가진 여우 · 포즈: idle, creep, hungry, flatter, peer, flee

## 사물 시트
- 없음

## s1 — The journey begins
- 배경: bg-01
- 등장: dog idle [0.3, 0.7]; cock idle [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter dog from left, pose idle
  - c2: enter cock from right, pose idle
  - c3: move dog to [0.5, 0.7], pose walk
  - c4: move cock to [0.5, 0.7], pose walk
  - c5: pose cock happy
- 문장 (Int1):
  1. "A dog and a cock were good friends." — c1, c2
  2. "One sunny day they set off along a dusty path." — c3, c4, k1
  3. "'What a fine day for travelling!' said the cock happily." — c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5

## s2 — Night at the tree
- 배경: bg-02
- 등장: dog idle [0.3, 0.8]; cock fly-up [0.5, 0.3]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: move dog to [0.3, 0.8], pose idle
  - c2: move cock to [0.5, 0.3], pose fly-up
  - c3: pose cock perch
  - c4: pose dog sleep
- 문장 (Int1):
  1. "When night fell, they stopped beside a tall tree." — c1, c2
  2. "The cock flew up to sleep on a high branch." — c2, c3, k1
  3. "The dog curled up at the bottom, warm and safe." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s3 — Morning song
- 배경: bg-02
- 등장: cock perch [0.5, 0.3]; dog sleep [0.3, 0.8]
- 카메라: k1 zoom-in cock 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose cock crow
  - c2: fx cock crowing sound
- 문장 (Int1):
  1. "In the morning the cock crowed from his perch." — c1, k1
  2. "'Cock-a-doodle-doo! What a lovely morning!' he sang." — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c1

## s4 — Fox approaches
- 배경: bg-03
- 등장: fox creep [0.2, 0.7]; cock perch [0.5, 0.3]; dog sleep [0.3, 0.8]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter fox from left, pose creep
  - c2: move fox to [0.4, 0.7], pose creep
  - c3: pose fox hungry
- 문장 (Int1):
  1. "A hungry fox heard the song and crept out of the wood." — c1, c2, k1
  2. "'What a tasty breakfast!' he thought." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3

## s5 — Fox flatters cock
- 배경: bg-02
- 등장: fox flatter [0.3, 0.8]; cock perch [0.5, 0.3]; dog sleep [0.3, 0.8]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose fox flatter
  - c2: pose cock think
  - c3: emphasise cock think
- 문장 (Int1):
  1. "'Dear cock, your voice is so beautiful!' called the fox sweetly." — c1, k1
  2. "'Please come down so I can hear you better,' said the fox." — c1
  3. "But the clever cock said, 'Wake the doorkeeper at the bottom first.'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3 · 4→c2

## s6 — Fox meets dog
- 배경: bg-02
- 등장: fox peer [0.3, 0.8]; dog growl [0.3, 0.8]; cock perch [0.5, 0.3]
- 카메라: k1 zoom-out dog 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose fox peer
  - c2: pose dog growl
  - c3: move fox to [0.1, 0.8], pose flee
  - c4: pose dog idle
  - c5: pose cock smile
  - c6: fx dog growl sound
- 문장 (Int1):
  1. "The fox peered at the bottom of the tree." — c1, k1
  2. "There sat the dog, growling loudly, and away ran the frightened fox!" — c2, c3, c6
  3. "'Your quick thinking kept us safe,' laughed the dog." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3, c6 · 3→c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the fox catch the cock?' · 선택지: Yes, No · 정답: No · 힌트: The cock has a clever plan.
- i2: quiz, after s6 — 'What did the cock tell the fox to do?' · 선택지: Wake the doorkeeper, Come down, Sing louder · 정답: Wake the doorkeeper · 힌트: The cock spoke of a doorkeeper at the bottom.
- i3: tap, after s2 — 'Tap the cock to hear him crow.' · 대상: cock · 반응: crow react
- i4: tap, after s6 — 'Tap the dog to see him growl.' · 대상: dog · 반응: growl react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 맑은 목소리
- 효과음: s3 수탉 울음소리, s6 개 으르렁 소리

## 일러스트 명세
- 배경 (3장): bg-01 sunny country path; bg-02 tall tree; bg-03 woods edge
- 인물 포즈: dog idle, walk, sleep, growl, wag-tail; cock idle, fly-up, perch, crow, think, happy, smile, walk; fox idle, creep, hungry, flatter, peer, flee
- 핵심 사물: 없음
- 총 파일 수: 22개 (상한 24개)
