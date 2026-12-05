# lions-share — The Lion's Share — 연출 가이드

*교훈: Do not go hunting with those stronger than you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- lion — 외형: 갈색 갈기와 큰 발톱을 가진 수사자 · 포즈: idle, walk, angry, roar, pleased
- fox — 외형: 붉은 털과 덥수룩한 꼬리를 가진 여우 · 포즈: idle, walk, nervous, divide, sad-smile
- wolf — 외형: 회색 털과 날카로운 이빨을 가진 늑대 · 포즈: idle, walk, divide, flee

## 사물 시트
- deer — 상태: grazing → caught → divided
- meat-piles — 상태: equal → lion-claims → fox-divides

## s1 — The hunt begins
- 배경: bg-01
- 등장: lion idle [0.2, 0.7]; fox idle [0.5, 0.7]; wolf idle [0.8, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter lion from left, pose idle
  - c2: enter fox from right, pose idle
  - c3: enter wolf from right, pose idle
  - c4: move lion to [0.4, 0.7], pose walk
  - c5: move fox to [0.5, 0.7], pose walk
  - c6: move wolf to [0.6, 0.7], pose walk
- 문장 (Int1):
  1. "One morning, a lion, a fox and a wolf went hunting in the forest." — c1, c2, c3
  2. "'We will hunt together,' said the lion." — c4
  3. "The strong lion led the way." — c4, c5, c6
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c4, c5, c6

## s2 — The deer is caught
- 배경: bg-02
- 등장: deer grazing [0.5, 0.6]; lion walk [0.2, 0.65]; fox walk [0.4, 0.65]; wolf walk [0.6, 0.65]
- 카메라: k1 zoom-in deer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter deer from left, pose grazing
  - c2: move lion to [0.3, 0.6], pose walk
  - c3: move fox to [0.5, 0.6], pose walk
  - c4: move wolf to [0.7, 0.6], pose walk
  - c5: pose deer caught
  - c6: pose lion pleased
- 문장 (Int1):
  1. "Soon they saw a large deer." — c1, c2, c3
  2. "The three hunters caught it quickly." — c2, c3, c5
  3. "'What a fine meal!' cried the lion." — c6, k1
- Starter 연결: 1→c1, c2 · 2→c5
- Easy 연결: 1→c1, c2, c3 · 2→c2, c3, c5
- Int2 연결: 1→c1, c2, c3 · 2→c5, c6, k1

## s3 — The wolf divides
- 배경: bg-02
- 등장: lion angry [0.2, 0.6]; wolf divide [0.5, 0.6]; fox nervous [0.7, 0.6]; meat-piles equal [0.5, 0.7]
- 카메라: k1 focus wolf 1.2x 1200ms
- 연출:
  - c1: pose lion angry
  - c2: pose wolf divide
  - c3: fx dividing sound
  - c4: pose fox nervous
  - c5: emphasise meat-piles equal
- 문장 (Int1):
  1. "'Wolf, divide the deer into three shares,' ordered the lion." — c1
  2. "The wolf made three equal parts." — c2, c3, c5
  3. "'One share for each of us,' he said." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c5
- Easy 연결: 1→c1 · 2→c2, c3, c5
- Int2 연결: 1→c1 · 2→c2, c3, c5

## s4 — The lion claims all
- 배경: bg-02
- 등장: lion roar [0.3, 0.6]; wolf flee [0.6, 0.6]; meat-piles lion-claims [0.5, 0.7]; fox nervous [0.7, 0.6]
- 카메라: k1 zoom-in lion 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose lion angry
  - c2: pose lion roar
  - c3: exit wolf to right
  - c4: emphasise meat-piles lion-claims
  - c5: pose fox nervous
- 문장 (Int1):
  1. "The lion grew very angry." — c1
  2. "'That is my share, my share and my share again!' he roared." — c2, c4, k1
  3. "The wolf disappeared and was never seen again." — c3, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c3, c5

## s5 — The fox divides
- 배경: bg-02
- 등장: lion pleased [0.3, 0.6]; fox divide [0.5, 0.6]; meat-piles fox-divides [0.5, 0.7]
- 카메라: k1 focus fox 1.2x 1200ms
- 연출:
  - c1: pose lion pleased
  - c2: pose fox divide
  - c3: pose fox sad-smile
  - c4: emphasise meat-piles fox-divides
- 문장 (Int1):
  1. "'Fox, you divide the meat now,' said the lion." — c1
  2. "The clever fox put almost everything in one pile." — c2, c4, k1
  3. "'This big share is yours, and the small one is mine.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4 · 3→c3
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c3

## s6 — The lesson learnt
- 배경: bg-01
- 등장: lion pleased [0.4, 0.6]; fox sad-smile [0.6, 0.6]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose lion pleased
  - c2: pose fox sad-smile
  - c3: exit fox to left
  - c4: pose lion idle
- 문장 (Int1):
  1. "'Who taught you to share so well?' asked the lion." — c1
  2. "'I learnt it from the wolf,' replied the fox." — c2
  3. "After that, the fox never hunted with the lion again." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the lion do with the three equal piles?' · 선택지: Share fairly, Take all for himself · 정답: Take all for himself · 힌트: The lion is the strongest.
- i2: quiz, after s5 — 'Who did the fox say taught her to divide the meat?' · 선택지: The lion, The wolf, The deer · 정답: The wolf · 힌트: The fox learnt from the wolf's fate.
- i3: tap, after s2 — 'Tap the deer to see it caught.' · 대상: deer · 반응: caught react
- i4: tap, after s6 — 'Tap the fox to see her leave.' · 대상: fox · 반응: walk react

## 오디오
- 내레이션: 영국식 영어, 사자는 낮고 위엄 있는 목소리, 여우는 교활하고 부드러운 목소리
- 효과음: s2 사냥 소리, s3 고기 자르는 소리, s4 사자 포효, s6 발자국 소리 멀어짐

## 일러스트 명세
- 배경 (2장): bg-01 forest path; bg-02 sunny clearing
- 인물 포즈: lion idle, walk, angry, roar, pleased; fox idle, walk, nervous, divide, sad-smile; wolf idle, walk, divide, flee
- 핵심 사물: deer grazing, caught; meat-piles equal, lion-claims, fox-divides
- 총 파일 수: 18개 (상한 24개)
