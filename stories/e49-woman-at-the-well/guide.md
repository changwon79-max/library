# woman-at-the-well — The Woman at the Well — 연출 가이드

*교훈: Jesus gives living water to everyone. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: sit, speak, smile
- woman — 외형: 물동이를 든 사마리아 여자 · 포즈: carry-jar, surprised, run, tell
- villagers — 외형: 마을 사람들 · 포즈: come, listen, believe

## 사물 시트
- well — 상태: deep
- jar — 상태: full → left-behind

## s1 — Tired by the well
- 배경: bg-01
- 등장: jesus sit [0.5, 0.72]; well deep [0.62, 0.78]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus sit
  - c2: fx gentle well water sounds
- 문장 (Int1):
  1. "Jesus travelled through Samaria on his journey." — c1, k1
  2. "Tired from walking, he sat beside Jacob's well." — c1
  3. "It was noon, and the sun was hot." — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s2 — A drink, please
- 배경: bg-01
- 등장: woman carry-jar [0.68, 0.75]; jesus sit [0.45, 0.72]; jar full [0.68, 0.62]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter woman from right, pose carry-jar
  - c2: pose jesus speak
- 문장 (Int1):
  1. "A woman from Samaria came to draw water." — c1
  2. "Jesus said, 'Will you give me a drink?'" — c2, k1
  3. "His disciples had gone to buy food." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2

## s3 — Living water
- 배경: bg-01
- 등장: woman surprised [0.62, 0.75]; jesus speak [0.45, 0.72]
- 카메라: k1 zoom-in woman 1.0x → 1.3x 1200ms
- 연출:
  - c1: pose woman surprised
  - c2: pose jesus speak
- 문장 (Int1):
  1. "'You are a Jew,' the woman said, surprised." — c1
  2. "'How can you ask me for a drink?'" — c1
  3. "Jesus answered, 'I can give you living water.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2

## s4 — Never thirsty again
- 배경: bg-01
- 등장: woman surprised [0.6, 0.75]; jesus smile [0.45, 0.72]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose jesus speak
  - c2: pose woman surprised
  - c3: pose jesus smile
- 문장 (Int1):
  1. "'Whoever drinks my water will never thirst again.'" — c1, k1
  2. "'Sir, give me this water,' the woman said eagerly." — c2
  3. "Jesus knew everything about her life already." — c3
- Starter 연결: 1→c2, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Running to tell
- 배경: bg-02
- 등장: woman run [0.5, 0.78]; jar left-behind [0.3, 0.85]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise jar left-behind
  - c2: move woman to [0.75, 0.78], pose run
  - c3: pose woman tell
- 문장 (Int1):
  1. "The woman left her water jar behind her." — c1
  2. "She ran back to the town excitedly." — c2
  3. "'Come, see a man who told me everything!'" — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — The town believes
- 배경: bg-02
- 등장: villagers believe [0.6, 0.8]; jesus speak [0.4, 0.72]; woman tell [0.52, 0.76]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter villagers from right, pose come
  - c2: pose jesus speak
  - c3: react villagers believe
- 문장 (Int1):
  1. "Many people from the town believed in Jesus." — c1, c3
  2. "They begged him to stay with them longer." — c1, k1
  3. "Jesus stayed two days, teaching them God's love." — c2
- Starter 연결: 1→c1, c3, k1 · 2→c2
- Easy 연결: 1→c1, c3, k1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c1, k1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the jar.' · 대상: jar · 반응: full react
- i2: predict, after s3 — 'What water will Jesus give?' · 선택지: living water / well water only · 정답: living water · 힌트: It makes people never thirsty.
- i3: tap, after s5 — 'Tap the woman.' · 대상: woman · 반응: run react
- i4: quiz, after s6 — 'How long did Jesus stay in the town?' · 선택지: two days / two weeks · 정답: two days · 힌트: The villagers begged him to stay.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 우물물 소리, s5 달리는 발소리

## 일러스트 명세
- 배경 (2장): bg-01 야곱의 우물과 마을 길; bg-02 사마리아 마을
- 인물 포즈: jesus sit, speak, smile; woman carry-jar, surprised, run, tell; villagers come, listen, believe
- 핵심 사물: well deep; jar full; jar left-behind
- 총 파일 수: 15개 (상한 24개)
