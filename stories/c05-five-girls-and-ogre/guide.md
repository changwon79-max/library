# five-girls-and-ogre — Five Girls and the Ogre — 연출 가이드

*교훈: Wit and working together save you from danger. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- five girls — 외형: 다섯 명의 소녀들 · 포즈: idle, walk, climb, pick, whisper, run, cheer, hug
- ogre — 외형: 큰 오거 · 포즈: idle, appear, demand, count, smile
- mum — 외형: 소녀들의 어머니 · 포즈: idle, hug

## 사물 시트
- grapes — 상태: on-tree → picked → in-basket
- baskets — 상태: empty → full

## s1 — Walking to the bush
- 배경: bg-01
- 등장: five girls walk [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter five girls from left, pose walk
  - c2: move five girls to [0.7, 0.7], pose walk
  - c3: pose five girls idle
  - c4: fx singing sound
- 문장 (Int1):
  1. "Five girls walked to the bush to pick wild grapes." — c1, c2, k1
  2. "'Grapes are my favourite fruit,' said the youngest girl." — c3
  3. "They sang as they walked along the dusty path." — c2, c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c2, c4

## s2 — Climbing the grape tree
- 배경: bg-02
- 등장: five girls climb [0.5, 0.5]
- 카메라: k1 zoom-in grapes 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose five girls climb
  - c2: move five girls to [0.5, 0.3], pose pick
  - c3: pose grapes picked
  - c4: fx basket filling sound
  - c5: emphasise five girls cheer
- 문장 (Int1):
  1. "They found a tall grape tree full of ripe fruit." — c1, k1
  2. "It was hard to climb, but up they went." — c1
  3. "The sweet grapes filled their baskets." — c2, c3, c4
- Starter 연결: 1→c1, k1 · 2→c1, c2
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4 · 3→c5

## s3 — Ogre appears
- 배경: bg-02
- 등장: five girls idle [0.5, 0.3]; ogre appear [0.5, 0.8]
- 카메라: k1 zoom-in ogre 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ogre from bottom, pose appear
  - c2: pose ogre demand
  - c3: pose five girls idle
  - c4: fx thunder voice
- 문장 (Int1):
  1. "Suddenly a big ogre appeared under the tree." — c1, k1
  2. "His voice was deep like thunder." — c2, c4
  3. "'Little girls, throw some grapes down to me,' he called." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s4 — Whispering a plan
- 배경: bg-02
- 등장: five girls whisper [0.5, 0.3]
- 연출:
  - c1: pose five girls whisper
  - c2: emphasise five girls whisper
  - c3: fx whisper sound
- 문장 (Int1):
  1. "The girls whispered together on their branch." — c1, c3
  2. "'Let us trick him,' whispered the oldest girl." — c2
  3. "'We must be clever and quick.'" — c1
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c1

## s5 — Tricking the ogre
- 배경: bg-02
- 등장: five girls idle [0.5, 0.3]; ogre count [0.5, 0.8]
- 카메라: k1 focus ogre 1.2x 1200ms
- 연출:
  - c1: pose five girls whisper
  - c2: pose ogre count
  - c3: pose ogre smile
  - c4: fx counting sound
- 문장 (Int1):
  1. "'Close your eyes and count to ten,' the girls called." — c1
  2. "'We will pick you the biggest grapes.'" — c1
  3. "The ogre closed his eyes and counted loudly." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, c4

## s6 — Running home
- 배경: bg-03
- 등장: five girls run [0.2, 0.7]; mum idle [0.8, 0.7]; ogre count [0.5, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move five girls to [0.8, 0.7], pose run
  - c2: pose ogre smile
  - c3: pose five girls cheer
  - c4: pose mum hug
  - c5: move five girls to [0.8, 0.7], pose hug
- 문장 (Int1):
  1. "The girls climbed down and ran all the way home." — c1, k1
  2. "'Mum, we are safe!' they cried." — c3
  3. "Their mum hugged them tight." — c4, c5
- Starter 연결: 1→c2 · 2→c1, k1
- Easy 연결: 1→c2 · 2→c1, k1 · 3→c3, c5
- Int2 연결: 1→c1, k1 · 2→c3, c5 · 3→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the girls do to escape the ogre?' · 선택지: Fight him, Trick him, Run away · 정답: Trick him · 힌트: The girls whisper a clever plan.
- i2: tap, after s2 — 'Tap the grapes to pick them.' · 대상: grapes · 반응: picked react
- i3: tap, after s5 — 'Tap the ogre to hear him count.' · 대상: ogre · 반응: count react
- i4: quiz, after s6 — 'What did the girls tell the ogre to do?' · 선택지: Close his eyes and count, Give them grapes, Go away · 정답: Close his eyes and count · 힌트: The girls called down to him.
- i5: tap, after s6 — 'Tap the mum to see her hug the girls.' · 대상: mum · 반응: hug react

## 오디오
- 내레이션: 영국식 영어, warm and clear voice
- 효과음: s1 walking and singing sound, s3 ogre thunder voice, s5 counting sound, s6 happy reunion sound

## 일러스트 명세
- 배경 (3장): bg-01 dusty bush path; bg-02 tall grape tree in clearing; bg-03 family home garden
- 인물 포즈: five girls idle, walk, climb, pick, whisper, run, cheer, hug; ogre idle, appear, demand, count, smile; mum idle, hug
- 핵심 사물: grapes on-tree; grapes picked; grapes in-basket; baskets empty; baskets full
- 총 파일 수: 23개 (상한 24개)
