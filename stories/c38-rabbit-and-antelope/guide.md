# rabbit-and-antelope — The Rabbit and the Antelope — 연출 가이드

*교훈: If you shun the work but want the good, you will be found out. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbit — 외형: 긴 귀와 부드러운 발을 가진 토끼 · 포즈: idle, hop, sleep, creep, drink, stuck, cry, dig
- antelope — 외형: 가늘고 빠른 다리를 가진 영양 · 포즈: idle, speak, think, catch, smile
- animals — 외형: 여러 작은 동물들 · 포즈: gather, cheer

## 사물 시트
- well — 상태: dry → dug → filled → low
- sticky-figure — 상태: made → stuck
## s1 — The dry river
- 배경: bg-01
- 등장: rabbit idle [0.2, 0.7]; antelope idle [0.5, 0.7]; animals gather [0.8, 0.65]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter rabbit from left, pose idle
  - c2: enter antelope from right, pose idle
  - c3: enter animals from top, pose gather
  - c4: emphasise well dry
- 문장 (Int1):
  1. "The river was dry and all the animals were thirsty." — c1, c2, k1
  2. "The sun was hot every day." — c4
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1

## s2 — The gathering
- 배경: bg-02
- 등장: rabbit idle [0.2, 0.7]; antelope speak [0.5, 0.6]; animals gather [0.7, 0.65]
- 카메라: k1 focus antelope 1.2x 1500ms
- 연출:
  - c1: enter rabbit from left, pose idle
  - c2: enter antelope from right, pose idle
  - c3: enter animals from top, pose gather
  - c4: pose antelope speak
  - c5: emphasise well dug
- 문장 (Int1):
  1. "The animals met under a big tree." — c1, c2, c3
  2. "'Let us dig a well together,' said Antelope." — c4, k1, c5
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, k1 · 3→c4, c5

## s3 — Rabbit refuses
- 배경: bg-02
- 등장: rabbit idle [0.3, 0.7]; antelope idle [0.5, 0.6]; animals gather [0.7, 0.65]
- 연출:
  - c1: pose rabbit idle
  - c2: pose rabbit hop
  - c3: fx hop away sound
  - c4: pose rabbit sleep
- 문장 (Int1):
  1. "Rabbit did not want to work." — c1
  2. "'My tummy hurts today,' he said with a small smile." — c1
  3. "He hopped away to sleep." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, c4

## s4 — Night drinking
- 배경: bg-03
- 등장: rabbit creep [0.3, 0.6]; well filled [0.5, 0.7]
- 카메라: k1 zoom-in rabbit 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rabbit from left, pose creep
  - c2: move rabbit to [0.5, 0.65], pose drink
  - c3: pose well low
  - c4: fx drinking sound
- 문장 (Int1):
  1. "At night, Rabbit crept to the well." — c1, k1
  2. "He drank the cool water again and again." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4

## s5 — Morning discovery
- 배경: bg-03
- 등장: antelope think [0.5, 0.6]; animals gather [0.7, 0.65]; well low [0.5, 0.7]
- 카메라: k1 focus well 1.2x 1200ms
- 연출:
  - c1: enter antelope from right, pose think
  - c2: enter animals from top, pose gather
  - c3: emphasise well low
  - c4: pose antelope speak
- 문장 (Int1):
  1. "In the morning, Antelope saw little footprints by the well." — c1, c3, k1
  2. "'A thief is drinking our water!' she said." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1, c3, k1 · 2→c4 · 3→c1, c3

## s6 — Trap set
- 배경: bg-03
- 등장: antelope think [0.4, 0.6]; animals gather [0.7, 0.65]; sticky-figure made [0.5, 0.7]
- 연출:
  - c1: pose antelope think
  - c2: pose sticky-figure made
  - c3: pose antelope smile
  - c4: enter animals from top, pose gather
- 문장 (Int1):
  1. "Antelope made a sticky figure and put it beside the well." — c1, c2
  2. "'Now we will see,' she said." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2 · 2→c3

## s7 — Caught and working
- 배경: bg-03
- 등장: rabbit stuck [0.5, 0.65]; antelope catch [0.5, 0.55]; animals cheer [0.7, 0.6]; sticky-figure stuck [0.5, 0.7]; well filled [0.5, 0.7]
- 카메라: k1 zoom-out antelope 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter rabbit from left, pose stuck
  - c2: pose rabbit cry
  - c3: enter antelope from right, pose catch
  - c4: pose rabbit dig
  - c5: pose animals cheer
  - c6: pose well filled
  - c7: fx cheering sound
- 문장 (Int1):
  1. "That night, Rabbit touched the figure and stuck fast." — c1
  2. "'Please let me go! I will dig!' he cried." — c2
  3. "So Rabbit worked hard every day after that." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4 · 4→c5, c6, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Rabbit help dig the well tomorrow?' · 선택지: Yes, No · 정답: No · 힌트: He hopped away to sleep instead.
- i2: tap, after s4 — 'Tap the well to see the water level drop.' · 대상: well · 반응: low react
- i3: tap, after s6 — 'Tap the sticky figure to see it wait.' · 대상: sticky-figure · 반응: made react
- i4: quiz, after s7 — 'Why did Antelope make the sticky figure?' · 선택지: To catch the thief, To decorate the well, To scare the animals · 정답: To catch the thief · 힌트: She wanted to find who stole the water.

## 오디오
- 내레이션: 영국식 영어, 차분하고 명확한 목소리
- 효과음: s3 홉 소리, s4 마시는 소리, s7 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 dry riverbed; bg-02 big tree clearing; bg-03 well clearing
- 인물 포즈: rabbit idle, hop, sleep, creep, drink, stuck, cry, dig; antelope idle, speak, think, catch, smile; animals gather, cheer
- 핵심 사물: well dry; well dug; well filled; well low; sticky-figure made; sticky-figure stuck
- 총 파일 수: 24개 (상한 24개)