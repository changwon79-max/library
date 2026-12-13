# only-one-said-thank-you — Only One Said Thank You — 연출 가이드

*교훈: Always say thank you to God. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, walk, speak, smile
- ten-men — 외형: 멀리 선 열 명의 남자들 · 포즈: stand-far, call, walk, healed
- thankful-man — 외형: 단순한 옷의 사마리아 남자 · 포즈: praise, kneel, thank

## 사물 시트
- gate — 상태: closed → open

## s1 — Ten men call out
- 배경: bg-01
- 등장: ten-men stand-far [0.7, 0.75]; jesus walk [0.35, 0.72]
- 카메라: k1 zoom-in ten-men 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter jesus from left, pose walk
  - c2: pose ten-men stand-far
  - c3: pose ten-men call
- 문장 (Int1):
  1. "As Jesus entered a village, ten sick men met him." — c1, c2, k1
  2. "They stood at a distance and called out loudly." — c2
  3. "'Jesus, Master, have mercy on us!' they cried." — c3
- Starter 연결: 1→c2, k1 · 2→c3
- Easy 연결: 1→c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3

## s2 — Go to the priests
- 배경: bg-01
- 등장: jesus speak [0.4, 0.72]; ten-men walk [0.7, 0.75]; gate open [0.88, 0.7]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus speak
  - c2: move ten-men to [0.82, 0.75], pose walk
- 문장 (Int1):
  1. "Jesus saw them and felt deep love for them." — c1
  2. "'Go, show yourselves to the priests,' he said." — c1, k1
  3. "The men obeyed and started walking to the village." — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## s3 — Healed on the way
- 배경: bg-02
- 등장: ten-men healed [0.55, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move ten-men to [0.7, 0.75], pose walk
  - c2: pose ten-men healed
  - c3: fx joyful shouts
- 문장 (Int1):
  1. "As they walked along, something wonderful happened." — c1
  2. "Their sick skin became clean and healthy again." — c2
  3. "All ten men were healed on the way." — c2, c3
- Starter 연결: 1→c2 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s4 — One turns back
- 배경: bg-02
- 등장: thankful-man praise [0.45, 0.75]; ten-men walk [0.8, 0.78]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: move ten-men to [0.9, 0.78], pose walk
  - c2: move thankful-man to [0.3, 0.75], pose praise
  - c3: fx loud praise to God
- 문장 (Int1):
  1. "Nine men hurried on towards their homes happily." — c1, k1
  2. "But one man saw he was healed." — c2
  3. "He turned back, praising God in a loud voice." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s5 — Thank you, Jesus
- 배경: bg-01
- 등장: thankful-man kneel [0.5, 0.8]; jesus idle [0.62, 0.72]
- 카메라: k1 zoom-in thankful-man 1.0x → 1.3x 1200ms
- 연출:
  - c1: pose thankful-man kneel
  - c2: pose thankful-man thank
  - c3: pose jesus idle
- 문장 (Int1):
  1. "He fell at Jesus' feet and thanked him warmly." — c1, c2
  2. "He was a Samaritan, a man from another land." — c1
  3. "His heart was full of thanks and praise." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c2

## s6 — Go in peace
- 배경: bg-01
- 등장: jesus smile [0.55, 0.72]; thankful-man thank [0.42, 0.78]; ten-men stand-far [0.88, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus speak
  - c2: pose jesus smile
  - c3: pose thankful-man thank
  - c4: enter ten-men from right, pose stand-far
- 문장 (Int1):
  1. "'Were not all ten healed?' Jesus asked." — c1
  2. "'Where are the other nine men now?'" — c1, k1
  3. "'Your faith has healed you. Go in peace.'" — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c1, k1 · 3→c2, c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the ten men.' · 대상: ten-men · 반응: call react
- i2: predict, after s3 — 'What will the healed men do?' · 선택지: one will come back to thank Jesus / all will forget Jesus · 정답: one will come back to thank Jesus · 힌트: Remember the title of the story.
- i3: tap, after s5 — 'Tap the thankful man.' · 대상: thankful-man · 반응: thank react
- i4: quiz, after s6 — 'How many men came back to say thank you?' · 선택지: one man / ten men · 정답: one man · 힌트: Nine hurried home.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 멀리서 부르는 소리, s4 큰 찬양 소리

## 일러스트 명세
- 배경 (2장): bg-01 마을 입구 길; bg-02 마을로 이어지는 길
- 인물 포즈: jesus idle, walk, speak, smile; ten-men stand-far, call, walk, healed; thankful-man praise, kneel, thank
- 핵심 사물: gate closed; gate open
- 총 파일 수: 15개 (상한 24개)
