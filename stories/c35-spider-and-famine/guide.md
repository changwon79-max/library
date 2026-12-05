# spider-and-famine — Spider Deals with the Famine — 연출 가이드

*교훈: Sharing in hard times is true wealth. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- spider — 외형: 작은 거미 · 포즈: idle, travel, search, gather, carry, return, place, happy
- villagers — 외형: 굶주린 마을 사람들 무리 · 포즈: hungry, sad, cheer, eat, grateful
- elders — 외형: 마을의 연로한 어른들 · 포즈: receive

## 사물 시트
- sack — 상태: empty → filled → heavy → placed
- grain — 상태: gathered → shared

## s1 — Famine strikes
- 배경: bg-01
- 등장: villagers hungry [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter villagers from left, pose hungry
  - c2: pose villagers sad
  - c3: fx wind howling
- 문장 (Int1):
  1. "The famine struck the village and hunger grew." — c1, k1
  2. "People whispered that the crops had failed." — c2
  3. "Children cried for bread and water." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s2 — Spider decides to help
- 배경: bg-02
- 등장: spider idle [0.3, 0.6]; villagers sad [0.7, 0.6]
- 카메라: k1 zoom-in spider 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter spider from right, pose idle
  - c2: pose spider travel
  - c3: emphasise spider travel
- 문장 (Int1):
  1. "The spider heard the cries and felt pity." — c1, k1
  2. "He promised to help and find food for everyone." — c2
  3. "He spun a plan in his mind." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Spider searches for food
- 배경: bg-03
- 등장: spider search [0.4, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move spider to [0.7, 0.6], pose travel
  - c2: pose spider search
  - c3: pose spider gather
- 문장 (Int1):
  1. "The spider travelled far across the dry fields." — c1, k1
  2. "He looked under rocks and inside hollow trees." — c2
  3. "At last his long search found a store of grain." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s4 — Spider gathers grain
- 배경: bg-04
- 등장: spider gather [0.5, 0.6]; sack empty [0.5, 0.7]
- 연출:
  - c1: pose spider gather
  - c2: pose sack filled
  - c3: pose sack heavy
  - c4: pose grain gathered
- 문장 (Int1):
  1. "He filled his silk sack to the top." — c1, c2
  2. "The sack grew heavy with golden grain." — c2, c3
  3. "He gathered grain until the sack was full." — c1, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, c4

## s5 — Spider returns with food
- 배경: bg-01
- 등장: spider carry [0.3, 0.6]; villagers cheer [0.7, 0.6]; elders receive [0.5, 0.5]; sack heavy [0.3, 0.65]
- 카메라: k1 zoom-out sack 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter spider from left, pose carry
  - c2: move spider to [0.5, 0.6], pose return
  - c3: pose spider place
  - c4: pose sack placed
  - c5: react villagers cheer
  - c6: react elders receive
- 문장 (Int1):
  1. "The spider returned to the village at dusk." — c1, c2, k1
  2. "He placed the sack before the elders." — c3, c4, c6
  3. "The villagers ran to meet him with joy." — c2, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, c6 · 3→c5

## s6 — Villagers share the grain
- 배경: bg-01
- 등장: spider happy [0.3, 0.6]; villagers eat [0.7, 0.6]; elders receive [0.5, 0.5]; grain shared [0.5, 0.7]
- 연출:
  - c1: pose spider happy
  - c2: pose villagers eat
  - c3: pose villagers grateful
  - c4: pose grain shared
  - c5: fx cheerful humming
- 문장 (Int1):
  1. "The villagers shared the grain with grateful hearts." — c2, c3, c4
  2. "All ate and the famine eased." — c2, c4
  3. "All ate well and thanked Spider." — c1, c3, c5
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c2, c3 · 2→c2, c4
- Int2 연결: 1→c2, c3, c4 · 2→c4 · 3→c1, c3, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the spider find food for the village?' · 선택지: Yes, No · 정답: Yes · 힌트: He hears their cries and feels pity.
- i2: tap, after s3 — 'Tap the spider to see him search.' · 대상: spider · 반응: search react
- i3: tap, after s5 — 'Tap the sack to see the grain.' · 대상: sack · 반응: filled react
- i4: quiz, after s6 — 'What did the elder say about sharing?' · 선택지: 'Sharing in hard times is true wealth.', 'Food is for the strong.', 'Keep what you find.' · 정답: 'Sharing in hard times is true wealth.' · 힌트: The elder speaks at the end.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 바람 소리, s4 곡식 담는 소리, s6 즐거운 웅얼거림

## 일러스트 명세
- 배경 (4장): bg-01 famine village; bg-02 spider home; bg-03 dry fields; bg-04 hidden grain store
- 인물 포즈: spider idle, travel, search, gather, carry, return, place, happy; villagers hungry, sad, cheer, eat, grateful; elders receive
- 핵심 사물: sack empty; sack filled; sack heavy; sack placed; grain gathered; grain shared
- 총 파일 수: 24개 (상한 24개)
