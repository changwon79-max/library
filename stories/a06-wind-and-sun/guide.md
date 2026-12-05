# wind-and-sun — The Wind and the Sun — 연출 가이드

*교훈: Gentleness is stronger than force. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wind — 외형: 투명한 하늘색 소용돌이 형태에 표현력 있는 얼굴 · 포즈: idle, blow_strong, blow_gentle, concede, happy
- sun — 외형: 따뜻한 빛을 발하는 주황색 구체에 친근한 얼굴 · 포즈: idle, shine_warm, whisper, happy

## s1 — The wind and the sun argue about who is stronger.
- 배경: The wind and the sun argue about who is stronger.
- 등장: wind idle [0.3, 0.5]; sun idle [0.7, 0.5]
- 카메라: k1 pan sky 1.0x 1200ms
- 연출:
  - c1: enter wind from left, pose idle
  - c2: enter sun from right, pose idle
  - c3: emphasise wind boast
- 문장 (Int1):
  1. "The wind and the sun argued loudly about who was stronger." — c1, c2
  2. "'I am stronger,' said the wind proudly." — c3
  3. "They argued loudly under the bright sky." — c1, c2, k1

## s2 — They see a traveller wearing a coat.
- 배경: They see a traveller wearing a coat.
- 등장: wind idle [0.25, 0.4]; sun idle [0.75, 0.4]
- 연출:
  - c1: pose wind idle, look down
  - c2: pose sun idle, look down
  - c3: emphasise wind point
- 문장 (Int1):
  1. "They saw an old traveller wearing a coat." — c1, c2
  2. "'Let us test our strength on him,' said the wind." — c3
  3. "The traveller walked slowly along the road." — c1, c2

## s3 — The wind blows hard to remove the coat.
- 배경: The wind blows hard to remove the coat.
- 등장: wind blow_strong [0.3, 0.5]; sun idle [0.7, 0.5]
- 카메라: k1 zoom-in wind 1.3x 1500ms
- 연출:
  - c1: pose wind blow_strong
  - c2: fx cold gust lines
  - c3: react sun idle, concerned
- 문장 (Int1):
  1. "The wind blew hard to remove the coat." — c1, k1
  2. "Cold gusts pushed the coat tighter." — c2
  3. "The traveller held the coat tighter." — c1, c3

## s4 — The sun shines warmly and the traveller removes his coat.
- 배경: The sun shines warmly and the traveller removes his coat.
- 등장: sun shine_warm [0.5, 0.4]; wind idle [0.3, 0.5]
- 카메라: k1 zoom-in sun 1.3x 1500ms
- 연출:
  - c1: pose sun shine_warm
  - c2: pose sun whisper
  - c3: react wind idle, surprised
- 문장 (Int1):
  1. "The sun shone warmly on the traveller." — c1, k1
  2. "'Feel the warmth,' whispered the sun." — c2
  3. "Soon the traveller took off his coat and smiled." — c1, c3

## s5 — The wind admits defeat and praises the sun's gentle way.
- 배경: The wind admits defeat and praises the sun's gentle way.
- 등장: wind concede [0.3, 0.5]; sun happy [0.7, 0.5]
- 연출:
  - c1: pose wind concede
  - c2: pose sun happy
  - c3: emphasise wind speak
- 문장 (Int1):
  1. "'You have won,' the wind said in a small voice." — c1, c3
  2. "'Your gentle way is far better than my rough blowing.'" — c1, c2

## s6 — The wind and the sun stay friends under the moral of the tale.
- 배경: The wind and the sun stay friends under the moral of the tale.
- 등장: wind happy [0.4, 0.5]; sun happy [0.6, 0.5]
- 카메라: k1 zoom-out sky 1.0x 2000ms
- 연출:
  - c1: pose wind happy
  - c2: pose sun happy
- 문장 (Int1):
  1. "From that day, the wind and the sun stayed good friends." — c1, c2
  2. "And everyone learnt that gentleness is stronger than force." — c1, c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s1 — 'Who will win the test of strength?' · 선택지: The wind, The sun · 정답: The sun · 힌트: Think about what makes a coat come off willingly.
- i2: tap, after s3 — 'Tap the wind to feel the cold gust.' · 반응: wind react blow_strong, then idle
- i3: predict, after s4 — 'Will the wind try to blow again?' · 선택지: Yes, No · 정답: No · 힌트: The wind sees the sun's way works better.
- i4: quiz, after s5 — 'What is the lesson of this tale?' · 선택지: Force wins, Gentleness wins, Speed wins · 정답: Gentleness wins · 힌트: Listen to the wind's own words.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s3 차가운 바람 소리, s4 부드러운 햇살 소리

## 일러스트 명세
- 배경 (6장): bg-01 arguing sky; bg-02 road with traveller; bg-03 wind blowing hard; bg-04 sun shining warmly; bg-05 wind conceding; bg-06 friends under moral sky
- 인물 포즈: wind idle, blow_strong, blow_gentle, concede, happy; sun idle, shine_warm, whisper, happy
- 핵심 사물 (3–5개): traveller coat; winding road; sky clouds
- 총 파일 수: 17개 (상한 24개)
