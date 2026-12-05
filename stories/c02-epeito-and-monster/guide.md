# epeito-and-monster — Epeito and the Monster — 연출 가이드

*교훈: Courage and wit protect the village. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Epeito — 외형: 어린 소년, 용감하고 영리한 표정 · 포즈: idle, brave-smile, point, announce, cheer
- monster — 외형: 거대하고 탐욕스러운 괴물 · 포즈: idle, roar, climb, open, sorry, run
- people — 외형: 겁에 질린 마을 사람들 · 포즈: hide, tremble, cheer
- bees — 외형: 성난 벌 떼 · 포즈: burst, chase, buzz

## 사물 시트
- beehive — 상태: hanging → opened → empty

## s1 — Monster arrives
- 배경: bg-01
- 등장: monster idle [0.5, 0.5]; people hide [0.3, 0.7]; people hide [0.7, 0.7]
- 카메라: k1 zoom-in monster 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter monster from top, pose idle
  - c2: enter people from left, pose hide
  - c3: pose monster roar
  - c4: react people hide
- 문장 (Int1):
  1. "One dark night a big monster came to the quiet village." — c1, c2, k1
  2. "It gave a loud roar and everyone hid inside their huts." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c3, c4

## s2 — Monster demands food
- 배경: bg-01
- 등장: monster roar [0.5, 0.5]; people tremble [0.3, 0.7]; people tremble [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose monster roar
  - c2: react people tremble
  - c3: idle monster roar
- 문장 (Int1):
  1. "The monster roared, 'Give me food and cows now!'" — c1, k1
  2. "The frightened people hid and said nothing at all." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s3 — Epeito steps forward
- 배경: bg-01
- 등장: Epeito brave-smile [0.5, 0.6]; monster idle [0.5, 0.4]; people hide [0.3, 0.7]; people hide [0.7, 0.7]
- 연출:
  - c1: enter Epeito from left, pose brave-smile
  - c2: pose Epeito announce
  - c3: react people cheer
  - c4: idle Epeito brave-smile
- 문장 (Int1):
  1. "Young Epeito stepped forward with a brave smile." — c1
  2. "'Do not fear,' he told the people." — c2
  3. "'I can send this monster away.'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s4 — Honey pot revealed
- 배경: bg-02
- 등장: Epeito point [0.3, 0.6]; monster idle [0.7, 0.5]; beehive hanging [0.5, 0.3]
- 카메라: k1 focus beehive 1.2x 1200ms
- 연출:
  - c1: move Epeito to [0.4, 0.6], pose point
  - c2: pose Epeito announce
  - c3: emphasise beehive hanging
  - c4: idle monster idle
- 문장 (Int1):
  1. "Epeito pointed at a beehive in a tall tree." — c1, k1
  2. "'That is our honey pot,' he said." — c2
  3. "'It is full of sweet honey for you.'" — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s5 — Bees burst out
- 배경: bg-02
- 등장: monster open [0.5, 0.5]; beehive opened [0.5, 0.3]; bees burst [0.5, 0.4]
- 카메라: k1 zoom-in bees 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose monster climb
  - c2: pose monster open
  - c3: react beehive opened
  - c4: enter bees from top, pose burst
  - c5: react bees buzz
- 문장 (Int1):
  1. "The greedy monster climbed up and opened the beehive." — c1, c2, c3
  2. "A swarm of angry bees burst out." — c4, k1
  3. "'Buzz! Buzz!' they sang together." — c5
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, k1 · 3→c5

## s6 — Village safe
- 배경: bg-01
- 등장: bees chase [0.5, 0.5]; monster run [0.7, 0.5]; people cheer [0.3, 0.7]; people cheer [0.7, 0.7]; Epeito cheer [0.5, 0.6]
- 카메라: k1 zoom-out monster 1.3x → 1.0x 2000ms
- 연출:
  - c1: move bees to [0.7, 0.5], pose chase
  - c2: move monster to [0.9, 0.5], pose run
  - c3: react people cheer
  - c4: pose Epeito cheer
  - c5: fx cheering sound
- 문장 (Int1):
  1. "The bees chased the monster far away over the hills." — c1, c2, k1
  2. "The village was safe at last." — c3
  3. "Everyone cheered for clever, brave Epeito." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Epeito's plan work?' · 선택지: Yes, No · 정답: Yes · 힌트: He points to the beehive.
- i2: tap, after s4 — 'Tap the beehive to see what happens.' · 대상: beehive · 반응: opened react
- i3: tap, after s5 — 'Tap the bees to hear them buzz.' · 대상: bees · 반응: buzz react
- i4: quiz, after s6 — 'What did Epeito call the beehive?' · 선택지: Honey pot, Sweet tree, Bee home · 정답: Honey pot · 힌트: He announced it loudly.
- i5: tap, after s1 — 'Tap the monster to hear him roar.' · 대상: monster · 반응: roar react

## 오디오
- 내레이션: 영국식 영어, 차분하고 긴장감 있는 목소리
- 효과음: s1 괴물 포효 소리, s5 벌 떼 윙윙 소리, s6 환호 소리

## 일러스트 명세
- 배경 (2장): bg-01 quiet village at night; bg-02 tall tree with beehive
- 인물 포즈: Epeito idle, brave-smile, point, announce, cheer; monster idle, roar, climb, open, sorry, run; people hide, tremble, cheer; bees burst, chase, buzz
- 핵심 사물: beehive hanging; beehive opened; beehive empty
- 총 파일 수: 22개 (상한 24개)
