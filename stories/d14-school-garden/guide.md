# school-garden — The School Garden — 연출 가이드

*교훈: Plants grow when we care every day. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, clap, carry, work, play, look-down
- Madam Rose — 외형: 친절한 선생님 · 포즈: idle, speak, smile
- Opolot — 외형: 소년 · 포즈: idle, play, taste
- Auma — 외형: 소녀 · 포즈: idle, play, taste
- Jajja — 외형: 할머니 · 포즈: idle

## 사물 시트
- water-tin — 상태: empty → full → pouring
- plants — 상태: planted → drooping → tall

## s1 — The garden begins
- 배경: bg-01
- 등장: Madam Rose idle [0.2, 0.7]; Akello idle [0.4, 0.75]; Opolot idle [0.6, 0.75]; Auma idle [0.8, 0.75]
- 카메라: k1 zoom-in plants 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: enter Opolot from right, pose idle
  - c4: enter Auma from right, pose idle
  - c5: pose Madam Rose speak
  - c6: pose Akello clap
  - c7: enter plants from fade, pose planted
- 문장 (Int1):
  1. "One morning Madam Rose started a class garden behind the school." — c1, c2, c3
  2. "'We will plant seeds and watch them grow,' she said." — c5, c7, k1
  3. "Akello and her friends clapped their hands." — c6, c4
- Starter 연결: 1→c1 · 2→c7
- Easy 연결: 1→c1 · 2→c7, c6
- Int2 연결: 1→c1, c2, c3 · 2→c5, c7, k1 · 3→c6, c4

## s2 — Play and forget
- 배경: bg-02
- 등장: Opolot play [0.3, 0.7]; Auma play [0.5, 0.7]; Akello play [0.7, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: pose Opolot play
  - c2: pose Auma play
  - c3: pose Akello play
  - c4: move Akello to [0.9, 0.7], pose idle
  - c5: move Opolot to [0.9, 0.7], pose idle
  - c6: move Auma to [0.9, 0.7], pose idle
  - c7: fx dry soil crackle
- 문장 (Int1):
  1. "One day Akello played with Opolot and Auma." — c1, c2, c3
  2. "They ran and laughed until the sun went down." — c1, c2, k1
  3. "Akello forgot to water the garden." — c4, c5, c6
- Starter 연결: 1→c3 · 2→c7
- Easy 연결: 1→c3 · 2→c7, k1
- Int2 연결: 1→c1, c2, c3 · 2→c1, c2, k1 · 3→c4, c5, c6

## s3 — Kind reminder
- 배경: bg-01
- 등장: Madam Rose speak [0.3, 0.7]; Akello look-down [0.6, 0.75]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: enter Madam Rose from left, pose idle
  - c2: pose Madam Rose speak
  - c3: enter Akello from right, pose idle
  - c4: pose Akello look-down
  - c5: pose plants drooping
  - c6: fx gentle voice
- 문장 (Int1):
  1. "Madam Rose spoke to Akello kindly." — c1, c2
  2. "'Plants need water every day,' she said." — c2, c6
  3. "Akello felt sorry and nodded her head." — c4, c5, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c2, c6 · 3→c4, c5, k1

## s4 — Daily watering
- 배경: bg-01
- 등장: Akello carry [0.2, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter Akello from left, pose carry
  - c2: move Akello to [0.5, 0.7], pose carry
  - c3: pose water-tin full
  - c4: pose Akello work
  - c5: pose water-tin pouring
  - c6: pose plants tall
  - c7: pose Akello idle
- 문장 (Int1):
  1. "Every morning Akello carried water to the plants." — c1, c2, k1
  2. "She poured it slowly near each small stem." — c4, c5, c6
  3. "'The plants are thirsty,' she said with a smile." — c7
- Starter 연결: 1→c4 · 2→c6
- Easy 연결: 1→c1, c4 · 2→c6, c7
- Int2 연결: 1→c1, c2, k1 · 2→c4, c5, c6 · 3→c7

## s5 — Harvest time
- 배경: bg-01
- 등장: Akello work [0.3, 0.7]; Opolot taste [0.5, 0.7]; Auma taste [0.7, 0.7]
- 카메라: k1 zoom-out plants 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello work
  - c2: pose plants tall
  - c3: enter Opolot from left, pose idle
  - c4: enter Auma from right, pose idle
  - c5: pose Opolot taste
  - c6: pose Auma taste
- 문장 (Int1):
  1. "The garden grew strong and produced vegetables." — c2, k1
  2. "Akello harvested carrots and beans with joy." — c1, c3, c4
  3. "Her family enjoyed the fresh vegetables." — c5, c6
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c2, k1 · 2→c1, c3, c4
- Int2 연결: 1→c2, k1 · 2→c1, c3, c4 · 3→c5, c6

## s6 — Lesson learned
- 배경: bg-01
- 등장: Akello work [0.3, 0.7]; Madam Rose smile [0.6, 0.7]; plants tall [0.5, 0.5]
- 카메라: k1 focus Madam Rose 1.2x 1500ms
- 연출:
  - c1: pose Akello work
  - c2: pose Akello work
  - c3: pose plants tall
  - c4: enter Madam Rose from left, pose idle
  - c5: pose Madam Rose smile
  - c6: pose Madam Rose speak
- 문장 (Int1):
  1. "Akello learned that daily care makes plants grow." — c1
  2. "She felt proud of her garden." — c2, c3
  3. "She will care for the garden always." — c1, c3
- Starter 연결: 1→c1 · 2→c6
- Easy 연결: 1→c3 · 2→c6 · 3→c6
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5 · 4→c5, c6, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello water the garden every morning?' · 선택지: Yes, No · 정답: Yes · 힌트: Madam Rose said plants need water every day.
- i2: tap, after s4 — 'Tap the water tin to see Akello pour water.' · 대상: water-tin · 반응: pouring react
- i3: tap, after s5 — 'Tap the plants to see them grow tall.' · 대상: plants · 반응: tall react
- i4: quiz, after s6 — 'What did Madam Rose say plants need to grow?' · 선택지: Water every day, Sunshine only, Magic · 정답: Water every day · 힌트: She said it in the garden.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 격려하는 목소리
- 효과음: s2 마른 흙 소리, s4 물 붓는 소리, s5 수확 소리, s6 부드러운 종소리

## 일러스트 명세
- 배경 (2장): bg-01 school garden patch behind the school; bg-02 mango tree playground
- 인물 포즈: Akello idle, clap, carry, work, play, look-down; Madam Rose idle, speak, smile; Opolot idle, play, taste; Auma idle, play, taste; Jajja idle
- 핵심 사물: water-tin empty; water-tin full; water-tin pouring; plants planted; plants drooping; plants tall
- 총 파일 수: 24개 (상한 24개)