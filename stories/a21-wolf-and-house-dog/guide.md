# wolf-and-house-dog — The Wolf and the House Dog — 연출 가이드

*교훈: Freedom is worth more than comfort. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wolf — 외형: 마른 회색 늑대, 갈비뼈가 드러남 · 포즈: idle, walk, hungry, think, run, howl
- dog — 외형: 통통한 집개, 윤기 나는 털, 목에 목줄 자국 · 포즈: idle, friendly, invite, show-collar, walk

## 사물 시트
- 없음

## s1 — The hungry wolf
- 배경: bg-01
- 등장: wolf walk [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter wolf from left, pose walk
  - c2: pose wolf hungry
  - c3: fx stomach rumble sound
- 문장 (Int1):
  1. "One cold night, a thin wolf walked through the dark forest." — c1, k1
  2. "He was very hungry and could not find any food." — c2, c3
  3. "'I must find something to eat,' he said." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2

## s2 — Meeting the dog
- 배경: bg-02
- 등장: wolf walk [0.3, 0.7]; dog friendly [0.7, 0.7]
- 카메라: k1 zoom-in dog 1.0x → 1.3x 1500ms
- 연출:
  - c1: move wolf to [0.4, 0.7], pose walk
  - c2: enter dog from right, pose friendly
  - c3: pose dog friendly
- 문장 (Int1):
  1. "On the road, he met a friendly dog with a shiny coat." — c1, c2
  2. "'You look thin and hungry,' said the dog." — c2, c3, k1
  3. "The dog looked well fed and happy." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3

## s3 — The invitation
- 배경: bg-03
- 등장: dog invite [0.5, 0.6]; wolf think [0.3, 0.65]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose dog invite
  - c2: pose wolf think
  - c3: emphasise wolf think
- 문장 (Int1):
  1. "'Come and live at my house,' said the dog kindly." — c1
  2. "'My master gives me warm bread and meat every day.'" — c1
  3. "The wolf liked the warm home and the soft bed." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1

## s4 — The mark
- 배경: bg-02
- 등장: wolf walk [0.4, 0.7]; dog walk [0.6, 0.7]
- 카메라: k1 zoom-in dog 1.0x → 1.4x 1500ms
- 연출:
  - c1: move wolf to [0.4, 0.7], pose walk
  - c2: move dog to [0.6, 0.7], pose walk
  - c3: pose wolf think
  - c4: pose dog show-collar
- 문장 (Int1):
  1. "The wolf saw a strange mark on the dog's neck." — c1, c2, k1
  2. "'What is that?' he asked." — c3
  3. "'It is where my collar and chain rub,' said the dog." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s5 — The choice
- 배경: bg-02
- 등장: wolf think [0.4, 0.7]; dog idle [0.6, 0.7]
- 카메라: k1 zoom-out wolf 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose wolf think
  - c2: pose wolf idle
  - c3: emphasise wolf idle
- 문장 (Int1):
  1. "'Thank you, but no,' said the wolf." — c1
  2. "'I want to be free, even if I am hungry.'" — c2
  3. "He ran quickly back to his free forest." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s6 — Freedom
- 배경: bg-04
- 등장: wolf run [0.2, 0.7]
- 카메라: k1 pan right 0.4; k2 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose run
  - c2: pose wolf run
  - c3: pose wolf howl
- 문장 (Int1):
  1. "The wolf ran free in the green woods." — c1, k1
  2. "He felt happy and strong again." — c2
  3. "Now he lives wild and free." — c3, k2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the wolf stay with the dog?' · 선택지: Yes, No · 정답: No · 힌트: The wolf values freedom.
- i2: tap, after s4 — 'Tap the dog to see his collar.' · 대상: dog · 반응: show-collar react
- i3: tap, after s6 — 'Tap the wolf to hear him howl.' · 대상: wolf · 반응: howl react
- i4: quiz, after s5 — 'Why did the wolf choose to leave?' · 선택지: He was still hungry, He wanted to be free, He disliked the dog · 정답: He wanted to be free · 힌트: The wolf said a full belly is not worth a chained neck.

## 오디오
- 내레이션: 영국식 영어, 차분하고 진지한 목소리
- 효과음: s1 배고픈 소리, s6 늑대 울음소리

## 일러스트 명세
- 배경 (4장): bg-01 cold forest at night; bg-02 moonlit road; bg-03 warm house interior; bg-04 sunlit woods
- 인물 포즈: wolf idle, walk, hungry, think, run, howl; dog idle, friendly, invite, show-collar, walk
- 핵심 사물: 없음
- 총 파일 수: 15개 (상한 24개)
