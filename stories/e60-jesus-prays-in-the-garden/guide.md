# jesus-prays-in-the-garden — Jesus Prays in the Garden — 연출 가이드

*교훈: Pray to God in hard times, and trust him. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 겉옷, 후광 없음 · 포즈: idle, pray, sad, calm
- peter — 외형: 수염 있는 제자 · 포즈: idle, sleep, wake
- james — 외형: 젊은 제자 · 포즈: idle, sleep
- john — 외형: 젊은 제자, 긴 머리 · 포즈: idle, sleep
- soldiers — 외형: 횃불을 든 병사들 무리 · 포즈: idle, walk

## 사물 시트
- moon — 상태: shining
- olive-trees — 상태: still

## s1 — To the garden at night
- 배경: bg-01
- 등장: jesus idle [0.4, 0.75]; peter idle [0.6, 0.75]; james idle [0.75, 0.75]; john idle [0.88, 0.75]; moon shining [0.85, 0.2]; olive-trees still [0.2, 0.6]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter jesus from left, pose idle
  - c2: enter peter from left, pose idle
  - c3: emphasise moon shining
  - c4: fx quiet night sounds
  - c5: react jesus
- 문장 (Int1):
  1. "After supper, Jesus went to a garden called Gethsemane." — c1, c4, k1
  2. "Tall olive trees stood quietly in the moonlight." — c2
  3. "Peter, James and John went with him." — c3, c5
- Starter 연결: 1→c1, c4, k1 · 2→c2, c5
- Easy 연결: 1→c1, c4, k1 · 2→c2, c5
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3, c5

## s2 — Watch and pray with me
- 배경: bg-01
- 등장: jesus sad [0.4, 0.75]; peter idle [0.62, 0.75]; james idle [0.77, 0.75]; john idle [0.9, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus sad
  - c2: pose peter idle
  - c3: pose james idle
- 문장 (Int1):
  1. "Jesus felt very sad and troubled that night." — c1
  2. "'My heart is heavy with sorrow,' he said." — c2, k1
  3. "'Stay here, and watch and pray with me.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — Not my will, but yours
- 배경: bg-01
- 등장: jesus pray [0.5, 0.75]; olive-trees still [0.25, 0.6]; moon shining [0.85, 0.2]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: move jesus to [0.55, 0.75], pose pray
  - c2: pose jesus pray
  - c3: emphasise moon shining
- 문장 (Int1):
  1. "Jesus went a little further and knelt down." — c1
  2. "'Father, if it is possible, take this away.'" — c2
  3. "'But not my will; your will be done.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — His friends fall asleep
- 배경: bg-01
- 등장: jesus idle [0.35, 0.75]; peter sleep [0.6, 0.82]; james sleep [0.75, 0.82]; john sleep [0.9, 0.82]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose peter sleep
  - c2: pose james sleep
  - c3: enter jesus from right, pose idle
- 문장 (Int1):
  1. "When Jesus came back, his friends were asleep." — c1, c2, k1
  2. "Their eyes were heavy, and they were tired." — c3
  3. "'Could you not watch with me?' he asked." — c3
- Starter 연결: 1→c1, c2, k1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3

## s5 — Jesus prays again
- 배경: bg-01
- 등장: jesus pray [0.5, 0.75]; peter sleep [0.75, 0.82]; moon shining [0.85, 0.2]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus pray
  - c2: pose peter sleep
  - c3: pose jesus calm
- 문장 (Int1):
  1. "Jesus went away and prayed to his Father again." — c1, k1
  2. "'Father, I will do what you ask.'" — c2
  3. "He prayed with trust in his heart." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Jesus goes quietly
- 배경: bg-02
- 등장: jesus calm [0.4, 0.75]; soldiers walk [0.7, 0.75]; peter wake [0.2, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter soldiers from right, pose walk
  - c2: pose jesus calm
  - c3: pose peter wake
- 문장 (Int1):
  1. "Then soldiers came into the garden with torches." — c1
  2. "Jesus stood up, calm and brave." — c2, k1
  3. "He went quietly with them, trusting his Father." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the moon.' · 대상: moon · 반응: shining react
- i2: predict, after s3 — 'What will Jesus find when he returns?' · 선택지: his friends asleep / his friends praying · 정답: his friends asleep · 힌트: It is late at night.
- i3: tap, after s4 — 'Tap sleeping Peter.' · 대상: peter · 반응: sleep react
- i4: quiz, after s6 — 'What did Jesus do in the garden?' · 선택지: he prayed / he hid · 정답: he prayed · 힌트: He talked to his Father.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 밤의 조용한 소리, s6 횃불과 발걸음 소리

## 일러스트 명세
- 배경 (2장): bg-01 올리브 나무가 있는 밤 정원, 빈 장소; bg-02 달빛 아래 정원 길, 빈 장소
- 인물 포즈: jesus idle, pray, sad, calm; peter idle, sleep, wake; james idle, sleep; john idle, sleep; soldiers idle, walk
- 핵심 사물: moon shining; olive-trees still
- 총 파일 수: 17개 (상한 24개)
