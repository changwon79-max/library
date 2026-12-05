# tortoise-and-elephant-at-water — The Tortoise and the Elephant at the Water — 연출 가이드

*교훈: A calm heart beats the greatest strength. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- tortoise — 외형: 작은 거북, 단단한 등껍질 · 포즈: idle, walk, calm, smile, stretch-neck
- elephant — 외형: 큰 코끼리, 회색 피부 · 포즈: idle, stand, stamp, laugh, tired, share
- animals — 외형: 여러 작은 동물들 · 포즈: thirsty, cheer, drink

## 사물 시트
- shell — 상태: whole → unbroken
- waterhole — 상태: full → shared

## s1 — The drought
- 배경: bg-01
- 등장: animals thirsty [0.3, 0.7]; tortoise idle [0.6, 0.75]; elephant idle [0.8, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter animals from left, pose thirsty
  - c2: enter tortoise from right, pose idle
  - c3: enter elephant from right, pose idle
  - c4: pose tortoise walk
- 문장 (Int1):
  1. "The sun was very hot and the land was dry." — c1
  2. "For many days no rain fell." — c1, k1
  3. "The animals walked far and wide to find water." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3, c4

## s2 — Elephant claims waterhole
- 배경: bg-02
- 등장: elephant stand [0.5, 0.65]; tortoise idle [0.2, 0.75]; animals thirsty [0.8, 0.7]
- 카메라: k1 zoom-in elephant 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter elephant from top, pose stand
  - c2: pose elephant stand
  - c3: emphasise elephant stand
  - c4: react animals thirsty
- 문장 (Int1):
  1. "The elephant found the last waterhole." — c1, k1
  2. "'This water is mine now,' he said." — c2
  3. "'No one may drink here but me.'" — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — Tortoise wager
- 배경: bg-02
- 등장: tortoise walk [0.3, 0.7]; elephant laugh [0.5, 0.65]; animals cheer [0.7, 0.6]
- 카메라: k1 focus tortoise 1.2x 1200ms
- 연출:
  - c1: move tortoise to [0.4, 0.7], pose walk
  - c2: pose tortoise calm
  - c3: react elephant laugh
  - c4: react animals cheer
- 문장 (Int1):
  1. "Then the small tortoise walked up to the waterhole." — c1, k1
  2. "'Try to break my shell,' she said." — c2
  3. "'If it is whole at sunset, you must share the water.'" — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s4 — Elephant stamps
- 배경: bg-02
- 등장: elephant stamp [0.5, 0.65]; tortoise calm [0.4, 0.7]
- 카메라: k1 zoom-in shell 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose elephant stamp
  - c2: pose elephant stamp
  - c3: emphasise shell whole
  - c4: idle tortoise calm
- 문장 (Int1):
  1. "The elephant laughed and stamped on her shell." — c1
  2. "He stamped again and again." — c2, k1
  3. "But the hard shell did not break." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — Sunset
- 배경: bg-02
- 등장: elephant tired [0.5, 0.65]; tortoise calm [0.4, 0.7]
- 카메라: k1 zoom-out waterhole 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx sunset glow
  - c2: emphasise shell unbroken
  - c3: pose elephant tired
  - c4: idle tortoise calm
- 문장 (Int1):
  1. "The sun went down behind the hills." — c1, k1
  2. "The shell was still whole." — c2
  3. "The big elephant was very tired." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s6 — Sharing the water
- 배경: bg-02
- 등장: elephant share [0.5, 0.65]; tortoise smile [0.4, 0.7]; animals drink [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose elephant share
  - c2: react tortoise smile
  - c3: react animals drink
  - c4: fx gentle drinking sounds
- 문장 (Int1):
  1. "'A deal is a deal,' said the elephant." — c1
  2. "'Come and share my water.'" — c1, k1
  3. "All the animals drank together that evening." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1 · 3→c3
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the elephant break the tortoise shell by sunset?' · 선택지: Yes, No · 정답: No · 힌트: The shell is very hard and the tortoise is calm.
- i2: tap, after s2 — 'Tap the elephant to hear him trumpet.' · 대상: elephant · 반응: stand react
- i3: tap, after s6 — 'Tap the tortoise to celebrate.' · 대상: tortoise · 반응: smile react
- i4: quiz, after s5 — 'What did the tortoise say would happen if her shell was whole at sunset?' · 선택지: Share water, Leave, Fight · 정답: Share water · 힌트: She made a wager at the water's edge.

## 오디오
- 내레이션: 영국식 영어, 차분하고 꾸준한 목소리
- 효과음: s1 마른 바람 소리, s4 땅 울리는 소리, s6 물 마시는 소리

## 일러스트 명세
- 배경 (2장): bg-01 dry cracked land; bg-02 waterhole with baobab tree
- 인물 포즈: tortoise idle, walk, calm, smile, stretch-neck; elephant idle, stand, stamp, laugh, tired, share; animals thirsty, cheer, drink
- 핵심 사물: shell whole; shell unbroken; waterhole full; waterhole shared
- 총 파일 수: 20개 (상한 24개)
