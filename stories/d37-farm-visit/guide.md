# farm-visit — The Farm Visit — 연출 가이드

*교훈: Food grows from hard work. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀, 노란 꽃무늬 드레스 · 포즈: wake, ask, walk, touch, dig, smile, carry
- Okello — 외형: 아버지, 농부 복장 · 포즈: smile, walk, dig, show, explain, carry
- Simba — 외형: 개 · 포즈: idle
- Apio — 외형: 어머니 · 포즈: smile
- Jajja — 외형: 할머니 · 포즈: idle

## 사물 시트
- basket — 상태: empty → held → full
- cassava-plant — 상태: in-ground → dug-up
- groundnut-plant — 상태: in-ground → pulled-up → shaken
- hoe — 상태: idle → digging

## s1 — Morning wake-up
- 배경: bg-01
- 등장: Akello wake [0.3, 0.7]; Okello smile [0.6, 0.7]; Simba idle [0.8, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose wake
  - c3: enter Simba from bottom, pose idle
  - c4: pose Akello ask
  - c5: pose Okello smile
- 문장 (Int1):
  1. "One bright morning, Akello woke up early." — c1, k1
  2. "'Papa, may I come to the garden with you today?' she asked." — c4
  3. "Okello smiled and gave her a small basket." — c5
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c4 · 3→c5 · 4→c3

## s2 — Walk to the garden
- 배경: bg-02
- 등장: Akello walk [0.3, 0.7]; Okello walk [0.5, 0.7]; Simba idle [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move Akello to [0.3, 0.7], pose walk
  - c2: move Okello to [0.5, 0.7], pose walk
  - c4: pose Akello ask
  - c5: pose Okello smile
- 문장 (Int1):
  1. "They walked past the mango tree and down the dusty path." — c1, c2, k1
  2. "'Is the garden far, Papa?' asked Akello." — c4
  3. "'It is not far,' said Okello." — c5
- Starter 연결: 1→c1, c2 · 2→c1, c2, k1
- Easy 연결: 1→c1, c2 · 2→c1, c2, k1
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5

## s3 — Cassava discovery
- 배경: bg-03
- 등장: Okello dig [0.4, 0.7]; Akello touch [0.6, 0.7]; Simba idle [0.8, 0.6]
- 카메라: k1 zoom-in cassava-plant 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Okello dig
  - c2: enter cassava-plant from bottom, pose dug-up
  - c3: pose Okello show
  - c4: pose Okello explain
  - c5: pose Akello touch
- 문장 (Int1):
  1. "Okello dug up a big cassava plant." — c1, c2, c3
  2. "'Look! The cassava grows under the ground,' said Okello." — c3, c4, k1
  3. "Akello touched the brown root and laughed." — c5
- Starter 연결: 1→c1, c2, c3 · 2→c3, c4
- Easy 연결: 1→c1, c2, c3 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, c2, c3 · 2→c3, c4 · 3→c5

## s4 — Groundnuts
- 배경: bg-03
- 등장: Okello dig [0.3, 0.7]; Akello touch [0.7, 0.75]
- 카메라: k1 zoom-in groundnut-plant 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Okello dig
  - c2: pose groundnut-plant pulled-up
  - c3: pose groundnut-plant shaken
  - c4: pose Okello show
  - c5: pose Akello touch
  - c6: pose basket full
- 문장 (Int1):
  1. "Next, Okello pulled up a groundnut plant from the soft soil." — c1, c2
  2. "'The groundnuts hide under the earth,' he said." — c4
  3. "Akello picked the round groundnuts and put them in the basket." — c5, c6
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c4 · 3→c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c5, c6

## s5 — Hot Sun Digging
- 배경: bg-03
- 등장: Akello dig [0.4, 0.7]; Okello explain [0.6, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Akello dig
  - c2: pose hoe digging
  - c3: pose Okello explain
  - c4: pose Akello smile
  - c5: fx hot sun shimmer
- 문장 (Int1):
  1. "The sun was hot, but Akello kept digging with her small hoe." — c1, c2
  2. "'Hard work makes the food grow,' said Okello." — c3
  3. "Akello wiped her face and smiled at her father." — c4
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c4 · 4→c3

## s6 — Home with Food
- 배경: bg-01
- 등장: Akello carry [0.3, 0.7]; Okello carry [0.5, 0.7]; Apio smile [0.7, 0.7]; Jajja idle [0.8, 0.7]
- 연출:
  - c1: pose Akello carry
  - c2: pose Okello carry
  - c3: pose Apio smile
  - c4: pose Jajja idle
  - c5: pose basket full
- 문장 (Int1):
  1. "They carried the food home to Apio and Jajja." — c1, c2
  2. "'Now you know where our food comes from,' said Okello." — c2, c3
  3. "'Yes, Papa! Food grows from hard work!' said Akello." — c1, c3
- Starter 연결: 1→c1, c3 · 2→c1, c2, c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c1, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c1, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s3 — 'Tap the cassava to see it dug up.' · 대상: cassava-plant · 반응: dug-up react
- i2: predict, after s3 — 'What will Okello pull up next?' · 선택지: Cassava, Groundnuts, Mangoes · 정답: Groundnuts · 힌트: Look at the soft soil near Okello's hoe.
- i3: tap, after s4 — 'Tap the groundnuts to see them shake.' · 대상: groundnut-plant · 반응: shaken react
- i4: quiz, after s5 — 'What did Okello say makes the food grow?' · 선택지: Rain, Hard work, Magic · 정답: Hard work · 힌트: He spoke while the sun was hot.
- i5: tap, after s6 — 'Tap Akello to hear her say the lesson.' · 대상: Akello · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 땅 파는 소리, s4 식물 뽑히는 소리, s5 뜨거운 태양 분위기, s6 기쁜 집 안 소리

## 일러스트 명세
- 배경 (3장): bg-01 village home exterior; bg-02 dusty path; bg-03 garden with crops
- 인물 포즈: Akello wake, ask, walk, touch, dig, smile, carry; Okello smile, walk, dig, show, explain, carry; Simba idle; Apio smile; Jajja idle
- 핵심 사물: cassava-plant dug-up; groundnut-plant pulled-up; groundnut-plant shaken; basket full; hoe digging
- 총 파일 수: 24개 (상한 24개)