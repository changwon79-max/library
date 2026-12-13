# elijah-on-mount-carmel — Elijah on Mount Carmel — 연출 가이드

*교훈: The Lord is the true God. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- elijah — 외형: 긴 겉옷의 선지자 엘리야 · 포즈: idle, pray, pour, smile
- ahab — 외형: 왕관 쓴 아합 왕 · 포즈: idle, worried
- prophets — 외형: 바알 선지자들 무리 · 포즈: idle, shout, tired
- crowd — 외형: 모인 백성 무리 · 포즈: idle, watch, cheer

## 사물 시트
- altar — 상태: stones → burning
- water-jars — 상태: full → poured
- cloud — 상태: small → growing
- rain — 상태: falling

## s1 — A land without rain
- 배경: bg-01
- 등장: elijah idle [0.4, 0.75]; ahab worried [0.65, 0.75]
- 카메라: k1 zoom-in elijah 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter elijah from left, pose idle
  - c2: pose ahab worried
  - c3: fx hot dry wind
- 문장 (Int1):
  1. "For three years, no rain fell on Israel." — c1, k1
  2. "The land was dry and the people thirsty." — c2
  3. "Elijah went to speak to King Ahab." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — Two altars on the mountain
- 배경: bg-02
- 등장: elijah idle [0.3, 0.75]; prophets idle [0.65, 0.75]; crowd watch [0.85, 0.8]; altar stones [0.48, 0.7]; ahab idle [0.12, 0.77]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose elijah idle
  - c2: idle prophets idle
  - c3: idle crowd watch
  - c4: enter ahab from left, pose idle
- 문장 (Int1):
  1. "Ahab gathered all the people on Mount Carmel." — c1, c4
  2. "'How long will you waver?' Elijah asked them." — c2
  3. "'The God who answers by fire is God.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3

## s3 — Baal does not answer
- 배경: bg-02
- 등장: prophets shout [0.55, 0.75]; altar stones [0.35, 0.7]; crowd watch [0.82, 0.8]
- 카메라: k1 zoom-out prophets 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose prophets shout
  - c2: idle altar stones
  - c3: pose prophets tired
- 문장 (Int1):
  1. "Baal's prophets shouted and danced all morning." — c1
  2. "'Baal, answer us!' they cried again and again." — c2
  3. "But there was no voice and no fire." — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Water on the altar
- 배경: bg-04
- 등장: elijah pour [0.4, 0.75]; altar stones [0.58, 0.7]; water-jars poured [0.48, 0.6]; crowd watch [0.82, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose elijah pour
  - c2: emphasise water-jars poured
  - c3: idle crowd watch
- 문장 (Int1):
  1. "Elijah repaired the Lord's altar with twelve stones." — c1, k1
  2. "He dug a trench around it carefully." — c2
  3. "Then water was poured over the wood three times." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Fire falls from heaven
- 배경: bg-04
- 등장: elijah pray [0.35, 0.75]; altar burning [0.58, 0.65]; crowd cheer [0.82, 0.8]
- 카메라: k1 zoom-in altar 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose elijah pray
  - c2: emphasise altar burning
  - c3: react crowd cheer
- 문장 (Int1):
  1. "Elijah prayed, 'Lord, let them know you are God.'" — c1
  2. "Suddenly the fire of the Lord fell down." — c2
  3. "It burned the wood, stones and water." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — Rain at last
- 배경: bg-04
- 등장: elijah smile [0.4, 0.75]; cloud growing [0.65, 0.3]; rain falling [0.6, 0.5]; crowd cheer [0.82, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter cloud from right
  - c2: enter rain from top
  - c3: pose elijah smile
- 문장 (Int1):
  1. "Elijah prayed again for rain to come." — c1
  2. "A small cloud rose up from the sea." — c2, k1
  3. "Soon the sky grew black and rain poured." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Elijah.' · 대상: elijah · 반응: idle react
- i2: predict, after s3 — 'Whose altar will burn?' · 선택지: Baal's altar / God's altar · 정답: God's altar · 힌트: Baal did not answer.
- i3: tap, after s5 — 'Tap the altar.' · 대상: altar · 반응: burning react
- i4: quiz, after s6 — 'Who is the true God?' · 선택지: the Lord / Baal · 정답: the Lord · 힌트: Fire fell from heaven.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 외치는 소리, s6 빗소리

## 일러스트 명세
- 배경 (3장): bg-01 뜨거운 해 아래 마른 언덕; bg-02 두 제단이 있는 갈멜산; bg-04 갈멜산, 엘리야의 제단과 도랑
- 인물 포즈: elijah idle, pray, pour, smile; ahab idle, worried; prophets idle, shout, tired; crowd idle, watch, cheer
- 핵심 사물: altar stones; altar burning; water-jars full; water-jars poured; cloud small; cloud growing; rain falling
- 총 파일 수: 22개 (상한 24개)
