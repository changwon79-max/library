# anansi-buys-all-the-stories — Anansi Buys All the Stories — 연출 가이드

*교훈: Small wit beats great strength. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Anansi — 외형: 작은 거미 · 포즈: climb, bow, tie, dig, pour, make, carry, happy
- Nyame — 외형: 하늘 신 · 포즈: idle, declare, give
- python — 외형: 큰 비단뱀 · 포즈: stretch, tied
- leopard — 외형: 표범 · 포즈: leap, tied
- hornets — 외형: 말벌 떼 · 포즈: fly, caught
- fairy — 외형: 작은 요정 · 포즈: eat, stuck
## s1 — Anansi reaches the sky palace
- 배경: bg-01
- 등장: Anansi climb [0.2, 0.8]; Nyame idle [0.7, 0.3]
- 카메라: k1 zoom-in Anansi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from bottom, pose climb
  - c2: enter Nyame from top, pose idle
  - c3: pose Anansi bow
  - c4: pose Nyame idle
- 문장 (Int1):
  1. "Anansi climbed high up to the bright sky." — c1, k1
  2. "He politely asked Nyame for all the stories." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c4

## s2 — Nyame sets the price
- 배경: bg-01
- 등장: Anansi bow [0.3, 0.7]; Nyame declare [0.7, 0.3]
- 카메라: k1 focus Nyame 1.2x 1200ms
- 연출:
  - c1: pose Nyame declare
  - c2: pose Anansi bow
  - c3: pose Nyame declare
  - c4: exit Anansi to bottom
- 문장 (Int1):
  1. "Nyame declared the price was four live creatures." — c1, k1
  2. "'Bring me a python, a leopard, hornets and a fairy,' he said." — c1
  3. "Anansi nodded and promised to try hard." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
## s3 — Anansi tricks the python
- 배경: bg-02
- 등장: Anansi tie [0.3, 0.6]; python stretch [0.7, 0.6]
- 카메라: k1 zoom-in python 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from left, pose tie
  - c2: enter python from right, pose stretch
  - c3: pose python tied
  - c4: pose Anansi carry
- 문장 (Int1):
  1. "Anansi found a long, straight stick beside a river." — c1
  2. "'Friend, is this stick longer than you?' he asked." — c1
  3. "The proud python stretched out, and Anansi tied him fast." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, c3, k1
## s4 — Anansi traps the leopard
- 배경: bg-03
- 등장: Anansi dig [0.3, 0.7]; leopard leap [0.7, 0.6]
- 연출:
  - c1: enter Anansi from left, pose dig
  - c2: enter leopard from right, pose leap
  - c3: pose leopard tied
  - c4: pose Anansi carry
- 문장 (Int1):
  1. "Anansi dug a deep pit as a trap and covered it with leaves." — c1
  2. "The leopard stepped in and could not climb out." — c2
  3. "Anansi tied him up with strong vine." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, c4
## s5 — Anansi catches the hornets
- 배경: bg-04
- 등장: Anansi pour [0.3, 0.6]; hornets fly [0.7, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Anansi from left, pose pour
  - c2: enter hornets from top, pose fly
  - c3: pose hornets caught
  - c4: pose Anansi carry
- 문장 (Int1):
  1. "Anansi poured water on the hornet nest." — c1, k1
  2. "The hornets flew into his calabash, and he shut the lid." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3, c4
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3, c4
## s6 — Anansi catches the fairy
- 배경: bg-05
- 등장: Anansi make [0.2, 0.7]; fairy eat [0.7, 0.6]
- 연출:
  - c1: enter Anansi from left, pose make
  - c2: enter fairy from right, pose eat
  - c3: pose fairy stuck
  - c4: pose Anansi carry
- 문장 (Int1):
  1. "Anansi made a small doll from sticky gum." — c1
  2. "He put sweet yams in the doll's hands." — c1
  3. "The fairy came to eat, and her hands stuck fast." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c4 · 3→c2, c3
## s7 — Anansi wins all the stories
- 배경: bg-01
- 등장: Anansi happy [0.3, 0.7]; Nyame give [0.7, 0.3]
- 카메라: k1 zoom-out Nyame 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Anansi from bottom, pose carry
  - c2: enter Nyame from top, pose give
  - c3: pose Anansi happy
  - c4: fx cheering sound
- 문장 (Int1):
  1. "Anansi carried all four creatures back to Nyame." — c1
  2. "Nyame smiled and gave him every story in the world." — c2, k1
  3. "'Now the stories belong to Anansi,' said Nyame." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2, c3, c4
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Which creature will Anansi catch first?' · 선택지: Python, Leopard, Hornets, Fairy · 정답: Python · 힌트: He finds a stick beside a river.
- i2: tap, after s3 — 'Tap the python to see him stretch.' · 대상: python · 반응: stretch react
- i3: tap, after s4 — 'Tap the leopard to see him leap.' · 대상: leopard · 반응: leap react
- i4: tap, after s7 — 'Tap Anansi to celebrate.' · 대상: Anansi · 반응: happy react
- i5: quiz, after s7 — 'How many creatures did Anansi bring to Nyame?' · 선택지: Three, Four, Five · 정답: Four · 힌트: The price was four live creatures.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지혜로운 목소리
- 효과음: s3 끈 묶는 소리, s4 나뭇잎 바스락 소리, s5 물 뿌리는 소리, s7 환호 소리

## 일러스트 명세
- 배경 (5장): bg-01 sky palace; bg-02 river bank; bg-03 baobab tree area; bg-04 hornet nest area; bg-05 fairy tree area
- 인물 포즈: Anansi climb, bow, tie, dig, pour, make, carry, happy; Nyame idle, declare, give; python stretch, tied; leopard leap, tied; hornets fly, caught; fairy eat, stuck
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)