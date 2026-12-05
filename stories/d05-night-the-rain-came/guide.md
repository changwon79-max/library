# night-the-rain-came — The Night the Rain Came — 연출 가이드

*교훈: A family is stronger together. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, look-up, hold-hand, spread-cloth, sleep
- Okello — 외형: 아버지 · 포즈: idle, move-bed, speak
- Apio — 외형: 어머니 · 포즈: idle, put-pot, hug
- Jajja — 외형: 할머니 · 포즈: idle, watch-sky, speak, smile
- Etop — 외형: 어린 소년 · 포즈: idle, cry, carry-cloth

## 사물 시트
- pots — 상태: catching-water
- floor — 상태: dry
- lamp — 상태: lit

## s1 — Evening clouds gather
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Jajja idle [0.5, 0.65]; Etop idle [0.7, 0.75]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose idle
  - c3: enter Etop from bottom, pose idle
  - c4: pose Jajja watch-sky
  - c5: pose Akello look-up
- 문장 (Int1):
  1. "One evening, dark clouds gathered over the village." — c1, c2, k1
  2. "'The rain is coming tonight,' said Jajja." — c4
  3. "Akello looked up at the sky from under the big mango tree." — c5
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5

## s2 — Rain hammers the roof
- 배경: bg-02
- 등장: Akello sleep [0.5, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: fx heavy rain on tin roof
  - c2: pose Akello sleep
  - c3: emphasise Akello sleep
- 문장 (Int1):
  1. "At night, heavy rain fell hard on the tin roof." — c1, k1
  2. "It was so loud that Akello could not sleep." — c2
  3. "The sound grew louder each minute." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — Water drips on Etop's bed
- 배경: bg-02
- 등장: Etop cry [0.3, 0.6]; Akello hold-hand [0.4, 0.55]; Apio idle [0.6, 0.6]; Okello idle [0.7, 0.6]
- 연출:
  - c1: fx water dripping through roof
  - c2: pose Etop cry
  - c3: pose Akello hold-hand
  - c4: pose lamp lit
- 문장 (Int1):
  1. "Then water dripped through the roof onto Etop's bed." — c1
  2. "'Mama! My bed is wet!' cried Etop." — c2
  3. "Akello held her little brother's cold hand." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — Family blocks the leaks
- 배경: bg-02
- 등장: Okello move-bed [0.3, 0.6]; Apio put-pot [0.5, 0.6]; Akello idle [0.65, 0.6]; Jajja idle [0.4, 0.55]
- 연출:
  - c1: move Okello to [0.5, 0.6], pose move-bed
  - c2: move Apio to [0.6, 0.6], pose put-pot
  - c3: pose Okello speak
  - c4: react pots catching-water
- 문장 (Int1):
  1. "Okello moved the bed away from the drips." — c1
  2. "Apio put pots under the holes in the roof." — c2, c4
  3. "'We will keep the house dry,' said Okello." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## s5 — Cloths soak the floor
- 배경: bg-02
- 등장: Akello spread-cloth [0.4, 0.65]; Etop carry-cloth [0.55, 0.65]; Apio hug [0.7, 0.6]
- 연출:
  - c1: pose Akello spread-cloth
  - c2: pose Etop carry-cloth
  - c4: pose Apio hug
  - c5: react floor dry
- 문장 (Int1):
  1. "Akello and Etop spread old cloths on the wet floor." — c1, c2
  2. "They worked until the floor was dry." — c5
  3. "'Thank you for your help,' said Apio." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c5
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c4 · 4→c5

## s6 — Morning moral
- 배경: bg-03
- 등장: Jajja smile [0.5, 0.6]; Akello idle [0.35, 0.65]; Etop idle [0.45, 0.7]; Okello idle [0.6, 0.6]; Apio idle [0.65, 0.6]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: fx morning sunshine
  - c2: pose Jajja speak
  - c3: pose Jajja smile
- 문장 (Int1):
  1. "In the morning, the sun shone over the village." — c1
  2. "'Last night the rain was strong, but we were stronger,' said Jajja." — c2, k1
  3. "Then she smiled and said, 'A family is stronger together.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the family stop the leaks before the beds get soaked?' · 선택지: Yes, No · 정답: Yes · 힌트: They work together to block the holes.
- i2: tap, after s3 — 'Tap Etop to comfort him.' · 대상: Etop · 반응: sleep react
- i3: tap, after s4 — 'Tap the pots to hear the rain drum.' · 대상: pots · 반응: catching-water react
- i4: quiz, after s6 — 'What did Jajja say makes a family stronger?' · 선택지: Working together, A big house, Sunny weather · 정답: Working together · 힌트: The last sentence of the story.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 먼 천둥 소리, s2 빗소리, s3 물 떨어지는 소리, s4 빗소리가 그릇에 떨어지는 소리, s6 새소리

## 일러스트 명세
- 배경 (3장): bg-01 evening village with mud-brick house and mango tree; bg-02 bedroom interior with tin roof; bg-03 morning village yard after rain
- 인물 포즈: Akello idle, look-up, hold-hand, spread-cloth, sleep; Okello idle, move-bed, speak; Apio idle, put-pot, hug; Jajja idle, watch-sky, speak, smile; Etop idle, cry, carry-cloth
- 핵심 사물: pots catching-water; floor dry; lamp lit
- 총 파일 수: 24개 (상한 24개)