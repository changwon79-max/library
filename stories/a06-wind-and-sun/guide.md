# wind-and-sun — The Wind and the Sun — 연출 가이드

*교훈: Gentleness is stronger than force. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wind — 외형: 투명한 하늘색 소용돌이 형태에 표현력 있는 얼굴 · 포즈: idle, boast, blow-strong, concede, happy
- sun — 외형: 따뜻한 빛을 발하는 주황색 구체에 친근한 얼굴 · 포즈: idle, shine-warm, whisper, happy
- traveller — 외형: 두꺼운 외투를 입은 늙은 나그네 · 포즈: walk, hold-coat, remove-coat

## 사물 시트
- coat — 상태: worn → held → removed

## s1 — The challenge
- 배경: bg-01
- 등장: wind idle [0.3, 0.5]; sun idle [0.7, 0.5]
- 카메라: k1 zoom-in wind 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wind from left, pose idle
  - c2: enter sun from right, pose idle
  - c3: pose wind boast
- 문장 (Int1):
  1. "The wind and the sun argued loudly about who was stronger." — c1, c2
  2. "'I am stronger,' said the wind proudly." — c3, k1
  3. "They argued loudly under the bright sky." — c1, c2
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c1, c2

## s2 — The traveller appears
- 배경: bg-02
- 등장: wind idle [0.25, 0.4]; sun idle [0.75, 0.4]; traveller walk [0.5, 0.75]
- 카메라: k1 focus traveller 1.2x 1200ms
- 연출:
  - c1: enter traveller from left, pose walk
  - c2: pose coat worn
  - c3: emphasise wind boast
  - c4: move traveller to [0.6, 0.75], pose walk
- 문장 (Int1):
  1. "They saw an old traveller wearing a coat." — c1, c2, k1
  2. "'Let us test our strength on him,' said the wind." — c3
  3. "The traveller walked slowly along the road." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s3 — The wind blows
- 배경: bg-02
- 등장: wind blow-strong [0.3, 0.5]; traveller hold-coat [0.6, 0.75]; sun idle [0.75, 0.4]
- 카메라: k1 zoom-in wind 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wind blow-strong
  - c2: fx cold gust lines
  - c3: pose coat held
  - c4: pose traveller hold-coat
- 문장 (Int1):
  1. "The wind blew hard to remove the coat." — c1, k1
  2. "Cold gusts pushed the coat tighter." — c2, c3
  3. "The traveller held the coat tighter." — c4, c3
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s4 — The sun shines
- 배경: bg-02
- 등장: sun shine-warm [0.5, 0.4]; traveller remove-coat [0.6, 0.75]; wind idle [0.25, 0.4]
- 카메라: k1 zoom-in sun 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sun shine-warm
  - c2: pose sun whisper
  - c3: pose coat removed
  - c4: pose traveller remove-coat
- 문장 (Int1):
  1. "The sun shone warmly on the traveller." — c1, k1
  2. "'Feel the warmth,' whispered the sun." — c2
  3. "Soon the traveller took off his coat and smiled." — c4, c3
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c4, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c4

## s5 — The wind concedes
- 배경: bg-01
- 등장: wind concede [0.3, 0.5]; sun happy [0.7, 0.5]
- 연출:
  - c1: pose wind concede
  - c2: pose sun happy
- 문장 (Int1):
  1. "'You have won,' the wind said in a small voice." — c1
  2. "'Your gentle way is far better than my rough blowing.'" — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2

## s6 — Friends at last
- 배경: bg-01
- 등장: wind happy [0.4, 0.5]; sun happy [0.6, 0.5]
- 카메라: k1 zoom-out sun 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose wind happy
  - c2: pose sun happy
- 문장 (Int1):
  1. "From that day, the wind and the sun stayed good friends." — c1, c2
  2. "And everyone learnt that gentleness is stronger than force." — c1, c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Who will win the test of strength?' · 선택지: The wind, The sun · 정답: The sun · 힌트: Think about what makes a coat come off willingly.
- i2: tap, after s3 — 'Tap the wind to feel the cold gust.' · 대상: wind · 반응: blow-strong react
- i3: tap, after s4 — 'Tap the sun to feel the warm light.' · 대상: sun · 반응: shine-warm react
- i4: quiz, after s5 — 'What is the lesson of this tale?' · 선택지: Force wins, Gentleness wins, Speed wins · 정답: Gentleness wins · 힌트: Listen to the wind's own words.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s3 차가운 바람 소리, s4 부드러운 햇살 소리

## 일러스트 명세
- 배경 (2장): bg-01 open sky with soft clouds; bg-02 dusty country road through fields
- 인물 포즈: wind idle, boast, blow-strong, concede, happy; sun idle, shine-warm, whisper, happy; traveller walk, hold-coat, remove-coat
- 핵심 사물: coat worn; coat held; coat removed
- 총 파일 수: 17개 (상한 24개)
