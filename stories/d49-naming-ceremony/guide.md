# naming-ceremony — The Naming Ceremony — 연출 가이드

*교훈: A name is a blessing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, jump-joy, stir, hold-baby
- Jajja — 외형: 할머니 · 포즈: idle, cook, lift-baby
- Etop — 외형: 어린 소년 · 포즈: idle, dance
- Okello — 외형: 소년 · 포즈: idle
- Apio — 외형: 어머니 · 포즈: idle
- Opolot — 외형: 남성 · 포즈: idle
- Auma — 외형: 여성 · 포즈: idle
- Simba — 외형: 개 · 포즈: idle
- Nono — 외형: 염소 · 포즈: idle
- Madam Rose — 외형: 여성 · 포즈: idle
- Baby — 외형: 아기 · 포즈: sleep

## 사물 시트
- pot — 상태: empty → cooking
- water-bucket — 상태: empty → full

## s1 — The happy news
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Etop idle [0.7, 0.5]; Apio idle [0.5, 0.6]; Baby sleep [0.5, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Etop from right, pose dance
  - c3: enter Apio from left, pose idle
  - c4: pose Akello jump-joy
  - c5: fx gentle morning birdsong
- 문장 (Int1):
  1. "One rainy morning Akello woke up to happy news." — c1, k1
  2. "'A baby sister came last night!' said Etop." — c2
  3. "Akello jumped out of bed with joy." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4

## s2 — Cooking for the naming day
- 배경: bg-02
- 등장: Jajja idle [0.4, 0.6]; Akello idle [0.6, 0.6]; Okello idle [0.3, 0.7]; Nono idle [0.8, 0.7]; Madam Rose idle [0.2, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Jajja from left, pose cook
  - c2: enter Akello from right, pose stir
  - c3: enter Okello from left, pose idle
  - c4: enter Madam Rose from right, pose idle
  - c5: emphasise pot cooking
  - c6: emphasise water-bucket full
- 문장 (Int1):
  1. "Jajja cooked posho and beans for the naming day." — c1, c5
  2. "Akello came to help her stir the big pot." — c2
  3. "Okello carried fresh water from the deep borehole." — c3, c6
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c5 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c5 · 2→c2 · 3→c3, c6 · 4→c4

## s3 — Under the mango tree
- 배경: bg-03
- 등장: Opolot idle [0.3, 0.6]; Auma idle [0.7, 0.6]; Okello idle [0.5, 0.7]; Simba idle [0.4, 0.8]; Nono idle [0.6, 0.8]; Jajja idle [0.5, 0.5]; Baby sleep [0.5, 0.5]
- 연출:
  - c1: enter Opolot from left, pose idle
  - c2: enter Auma from right, pose idle
  - c3: enter Okello from left, pose idle
  - c4: react Simba idle
  - c5: react Nono idle
  - c6: fx soft singing begins
- 문장 (Int1):
  1. "Friends and family came to the big mango tree." — c1, c2, c3
  2. "Opolot and Auma began to sing sweet songs." — c1, c2, c6
  3. "Simba the dog sat near Nono the goat." — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2, c3 · 2→c1, c2, c6 · 3→c4, c5

## s4 — The name Amoit
- 배경: bg-03
- 등장: Jajja idle [0.5, 0.5]; Baby sleep [0.5, 0.5]; Opolot idle [0.3, 0.6]; Auma idle [0.7, 0.6]; Okello idle [0.4, 0.7]; Simba idle [0.3, 0.8]; Nono idle [0.7, 0.8]; Akello idle [0.5, 0.7]
- 카메라: k1 zoom-in Baby 1.0x → 1.4x 1800ms
- 연출:
  - c1: pose Jajja lift-baby
  - c2: emphasise Baby sleep
  - c3: pose Jajja idle
  - c4: react Opolot idle
  - c5: react Auma idle
  - c6: react Okello idle
  - c7: fx cheerful clapping
- 문장 (Int1):
  1. "Jajja lifted the baby high for all to see." — c1, k1
  2. "'Her name is Amoit,' Jajja said with a smile." — c3, c2
  3. "Everyone clapped and cheered in the sunshine." — c4, c5, c7
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3, c2 · 3→c4, c5, c7

## s5 — The meaning of Akello
- 배경: bg-03
- 등장: Akello idle [0.4, 0.6]; Jajja idle [0.6, 0.6]; Etop idle [0.5, 0.7]; Baby sleep [0.6, 0.5]
- 연출:
  - c1: pose Akello idle
  - c2: pose Jajja idle
  - c3: emphasise Akello idle
  - c4: pose Etop idle
  - c5: fx gentle breeze
- 문장 (Int1):
  1. "'Jajja, what does my name mean?' asked Akello." — c1, c3
  2. "'Akello means I have brought joy,' said Jajja." — c2
  3. "Akello touched her bracelet and smiled." — c1, c3, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c1
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c1, c3 · 4→c4

## s6 — A blessing in the evening
- 배경: bg-03
- 등장: Akello hold-baby [0.5, 0.6]; Baby sleep [0.5, 0.6]; Jajja idle [0.6, 0.5]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello hold-baby
  - c2: pose Jajja idle
  - c3: emphasise Baby sleep
  - c4: fx evening crickets
- 문장 (Int1):
  1. "In the evening Akello held baby Amoit." — c1, k1
  2. "'A name is a blessing,' Jajja said softly." — c2
  3. "Akello felt proud of her name." — c1, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What name will Jajja give the baby?' · 선택지: Amoit, Akello, Rose · 정답: Amoit · 힌트: The name means goodness.
- i2: tap, after s3 — 'Tap Simba to see him listen.' · 대상: Simba · 반응: idle react
- i3: tap, after s4 — 'Tap the baby to see her sleep.' · 대상: Baby · 반응: sleep react
- i4: quiz, after s5 — 'What does Akello mean?' · 선택지: I have brought joy, I am strong, I love singing · 정답: I have brought joy · 힌트: Jajja told Akello the meaning.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 아침 새소리, s2 냄비 끓는 소리, s3 노래 소리, s4 박수 소리, s6 저녁 귀뚜라미 소리

## 일러스트 명세
- 배경 (3장): bg-01 bedroom interior; bg-02 kitchen yard; bg-03 mango tree yard
- 인물 포즈: Akello idle, jump-joy, stir, hold-baby; Jajja idle, cook, lift-baby; Etop idle, dance; Okello idle; Apio idle; Opolot idle; Auma idle; Simba idle; Nono idle; Madam Rose idle; Baby sleep
- 핵심 사물: pot empty; pot cooking; water-bucket empty; water-bucket full
- 총 파일 수: 24개 (상한 24개)
