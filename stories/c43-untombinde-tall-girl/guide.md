# untombinde-tall-girl — Untombinde, the Tall Girl — 연출 가이드

*교훈: Kindness and patience win over trials. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Untombinde — 외형: 매우 키가 큰 소녀 · 포즈: idle, walk, carry, reach, spread-arms, smile
- mum — 외형: 소녀의 어머니 · 포즈: idle
- children — 외형: 마을 아이들 · 포즈: laugh, huddle
- villagers — 외형: 마을 주민들 · 포즈: struggle, cheer
- old woman — 외형: 나이 든 여성 · 포즈: sigh, hold-basket
- chief — 외형: 마을 추장 · 포즈: announce

## 사물 시트
- water-pots — 상태: heavy → carried → empty
- fruit — 상태: on-tree → picked → in-basket

## s1 — The tall girl
- 배경: bg-01
- 등장: Untombinde idle [0.3, 0.7]; mum idle [0.7, 0.7]
- 카메라: k1 zoom-in Untombinde 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Untombinde from left, pose idle
  - c2: enter mum from right, pose idle
- 문장 (Int1):
  1. "Untombinde was a very tall girl in a Swati village." — c1, k1
  2. "She lived there with her mum in a small round house." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s2 — Children laugh
- 배경: bg-02
- 등장: Untombinde walk [0.5, 0.7]; children laugh [0.3, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move Untombinde to [0.5, 0.7], pose walk
  - c2: enter children from left, pose laugh
  - c3: pose Untombinde smile
- 문장 (Int1):
  1. "Some children laughed at her height." — c1, c2
  2. "'You are so tall!' they called." — c2
  3. "Untombinde only answered with a warm smile." — c1, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c1, c3

## s3 — Carrying water
- 배경: bg-03
- 등장: villagers struggle [0.3, 0.7]; Untombinde carry [0.7, 0.7]; water-pots heavy [0.5, 0.5]
- 카메라: k1 zoom-in water-pots 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter villagers from left, pose struggle
  - c2: pose water-pots heavy
  - c3: enter Untombinde from right, pose carry
  - c4: pose water-pots carried
  - c5: move Untombinde to [0.5, 0.7], pose carry
- 문장 (Int1):
  1. "One hot day, the water pots felt very heavy." — c1, c2, k1
  2. "'I will carry them for you,' said Untombinde kindly." — c3
  3. "She helped every villager with a happy heart." — c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s4 — Picking fruit
- 배경: bg-04
- 등장: old woman sigh [0.3, 0.7]; Untombinde reach [0.7, 0.7]; fruit on-tree [0.5, 0.3]
- 카메라: k1 zoom-in fruit 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter old woman from left, pose sigh
  - c2: pose fruit on-tree
  - c3: enter Untombinde from right, pose reach
  - c4: pose fruit picked
  - c5: pose fruit in-basket
  - c6: pose old woman hold-basket
- 문장 (Int1):
  1. "An old woman wanted fruit from a tall tree." — c1, c2, k1
  2. "Untombinde reached up and picked the sweet fruit." — c3, c4
  3. "'Thank you, child,' the old woman said." — c5, c6
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5, c6

## s5 — Rain shelter
- 배경: bg-02
- 등장: Untombinde spread-arms [0.5, 0.5]; children huddle [0.5, 0.7]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: enter Untombinde from left, pose spread-arms
  - c2: enter children from right, pose huddle
  - c3: fx rain sound
- 문장 (Int1):
  1. "On the way to the feast, rain began to fall." — c3, k1
  2. "Untombinde held her arms over the children like a roof." — c1
  3. "'Stay close and stay dry,' she said." — c1, c2
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3, k1 · 2→c1
- Int2 연결: 1→c3, k1 · 2→c1 · 3→c1, c2

## s6 — Feast celebration
- 배경: bg-01
- 등장: Untombinde smile [0.5, 0.7]; chief announce [0.3, 0.5]; villagers cheer [0.7, 0.5]; children huddle [0.5, 0.3]
- 카메라: k1 zoom-out Untombinde 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter chief from left, pose announce
  - c2: pose Untombinde smile
  - c3: react villagers cheer
  - c4: fx cheering sound
- 문장 (Int1):
  1. "At the feast, the village sang for kind Untombinde." — c1, k1
  2. "'Our tall girl has a tall heart!' they cheered." — c1, c3
  3. "Untombinde smiled all evening long." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c1, c3 · 3→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Untombinde stay kind when children laugh?' · 선택지: Yes, No · 정답: Yes · 힌트: She answers with a warm smile.
- i2: tap, after s3 — 'Tap the water pots to see Untombinde carry them.' · 대상: water-pots · 반응: carried react
- i3: tap, after s4 — 'Tap the fruit to see it fall into the basket.' · 대상: fruit · 반응: in-basket react
- i4: quiz, after s5 — 'What did Untombinde use to shelter the children?' · 선택지: Her arms, A blanket, A tree · 정답: Her arms · 힌트: She spread her arms like a wide roof.
- i5: tap, after s6 — 'Tap Untombinde to see her smile.' · 대상: Untombinde · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 물 소리, s4 과일 따는 소리, s5 비 소리, s6 환호 소리

## 일러스트 명세
- 배경 (4장): bg-01 Swati village round house exterior; bg-02 village path; bg-03 river bank; bg-04 tall fruit tree
- 인물 포즈: Untombinde idle, walk, carry, reach, spread-arms, smile; mum idle; children laugh, huddle; villagers struggle, cheer; old woman sigh, hold-basket; chief announce
- 핵심 사물: water-pots heavy; water-pots carried; water-pots empty; fruit on-tree; fruit picked; fruit in-basket
- 총 파일 수: 24개 (상한 24개)
