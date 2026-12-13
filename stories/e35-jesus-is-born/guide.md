# jesus-is-born — Jesus Is Born — 연출 가이드

*교훈: Jesus came for everyone. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- mary — 외형: 긴 갈색 머리, 파란 옷 · 포즈: idle, smile, hold-baby
- joseph — 외형: 짧은 수염의 남자, 갈색 옷 · 포즈: idle, smile, walk
- baby-jesus — 외형: 포대기에 싸인 아기 · 포즈: sleep, smile
- shepherds — 외형: 양치기들 무리 · 포즈: idle, scared, cheer
- angel — 외형: 흰 옷의 천사 · 포즈: idle, speak
- sheep — 외형: 작은 양 · 포즈: idle, walk

## 사물 시트
- manger — 상태: empty → full
- star — 상태: shine

## s1 — The journey to Bethlehem
- 배경: bg-01
- 등장: mary idle [0.4, 0.75]; joseph walk [0.6, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter mary from left, pose idle
  - c2: enter joseph from left, pose walk
  - c3: fx donkey footsteps
  - c4: react mary
- 문장 (Int1):
  1. "Mary and Joseph had to travel to Bethlehem." — c1, c2
  2. "It was a long journey over the hills." — c2, k1
  3. "Mary's baby would be born very soon." — c1, c4
- Starter 연결: 1→c1, c2 · 2→c2, k1, c4
- Easy 연결: 1→c1, c2 · 2→c2, k1, c4
- Int2 연결: 1→c1, c2 · 2→c2, k1 · 3→c1, c4

## s2 — No room at the inn
- 배경: bg-02
- 등장: mary idle [0.4, 0.75]; joseph idle [0.6, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose joseph idle
  - c2: pose mary idle
  - c3: fx busy town sounds
- 문장 (Int1):
  1. "When they arrived, Bethlehem was full of people." — c3
  2. "There was no room for them at the inn." — c1, c2, k1
  3. "So they stayed where the animals slept." — c1, c2
- Starter 연결: 1→c3, k1 · 2→c1, c2
- Easy 연결: 1→c3, k1 · 2→c1, c2
- Int2 연결: 1→c3 · 2→c1, c2, k1 · 3→c1, c2

## s3 — Baby Jesus in the manger
- 배경: bg-03
- 등장: mary hold-baby [0.4, 0.75]; baby-jesus sleep [0.5, 0.7]; manger full [0.55, 0.8]; joseph smile [0.7, 0.75]
- 카메라: k1 zoom-in baby-jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose mary hold-baby
  - c2: emphasise manger full
  - c3: pose joseph smile
  - c4: fx soft baby sounds
- 문장 (Int1):
  1. "That night, Mary's baby was born." — c1, c4
  2. "She wrapped him in cloths and laid him in a manger." — c2
  3. "His name was Jesus, God's own Son." — c1, k1
- Starter 연결: 1→c1, c4 · 2→c2, k1
- Easy 연결: 1→c1, c4 · 2→c2, k1
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c1, k1

## s4 — Angels and shepherds
- 배경: bg-04
- 등장: shepherds idle [0.4, 0.75]; sheep idle [0.6, 0.8]; angel idle [0.65, 0.35]; star shine [0.12, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose shepherds idle
  - c2: enter angel from top, pose idle
  - c3: pose shepherds scared
  - c4: fx beautiful singing
  - c5: enter star from fade
- 문장 (Int1):
  1. "That night, shepherds were watching their sheep in the fields." — c1, k1
  2. "Suddenly an angel appeared, and God's glory shone around them." — c2, c3
  3. "Then many angels sang under the bright stars." — c2, c4, c5
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c2, c4
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2, c4

## s5 — Good news of great joy
- 배경: bg-04
- 등장: angel speak [0.6, 0.35]; shepherds idle [0.4, 0.75]; star shine [0.8, 0.25]
- 카메라: k1 zoom-in angel 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose angel speak
  - c2: pose shepherds idle
  - c3: emphasise star shine
- 문장 (Int1):
  1. "'Do not be afraid,' the angel said." — c1
  2. "'I bring good news of great joy for everyone.'" — c1, k1
  3. "'Today a Saviour is born in Bethlehem.'" — c1, c3
- Starter 연결: 1→c1, k1 · 2→c1, c3
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c1, c3

## s6 — The shepherds visit Jesus
- 배경: bg-03
- 등장: shepherds cheer [0.3, 0.75]; mary smile [0.55, 0.75]; baby-jesus smile [0.65, 0.7]; manger full [0.7, 0.8]; joseph idle [0.88, 0.73]; angel idle [0.12, 0.73]
- 카메라: k1 zoom-out shepherds 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter shepherds from left, pose cheer
  - c2: pose mary smile
  - c3: fx joyful praising
  - c4: enter joseph from right, pose idle
  - c5: enter angel from left, pose idle
- 문장 (Int1):
  1. "The shepherds hurried to Bethlehem and found the baby." — c1
  2. "He was lying in the manger, just as the angel said." — c2, c5
  3. "They praised God and told everyone the good news." — c1, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, c4 · 2→c2, c5 · 3→c1, c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Mary.' · 대상: mary · 반응: smile react
- i2: predict, after s2 — 'Where will the baby sleep?' · 선택지: in a manger / in a palace · 정답: in a manger · 힌트: There was no room at the inn.
- i3: tap, after s4 — 'Tap the angel.' · 대상: angel · 반응: speak react
- i4: quiz, after s6 — 'Who did the angels sing to?' · 선택지: the shepherds / the king · 정답: the shepherds · 힌트: They were watching sheep at night.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 천사들의 노래, s6 기쁜 찬양

## 일러스트 명세
- 배경 (4장): bg-01 언덕길과 먼 마을; bg-02 사람들로 붐비는 마을 거리; bg-03 동물이 자는 마구간 안; bg-04 밤하늘 아래 들판
- 인물 포즈: mary idle, smile, hold-baby; joseph idle, smile, walk; baby-jesus sleep, smile; shepherds idle, scared, cheer; angel idle, speak; sheep idle, walk
- 핵심 사물: manger empty; manger full; star shine
- 총 파일 수: 22개 (상한 24개)
