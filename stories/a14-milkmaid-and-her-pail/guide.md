# milkmaid-and-her-pail — The Milkmaid and Her Pail — 연출 가이드

*교훈: Do not count your chickens before they hatch. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- milkmaid — 외형: 우유 통을 든 젊은 여성 · 포즈: idle, walk, carry-full, carry-empty, hum, dream, jump, startled, sad, weep

## 사물 시트
- pail — 상태: full → empty
- milk — 상태: in-pail → spilled → gone

## s1 — The farm path
- 배경: bg-01
- 등장: milkmaid carry-full [0.5, 0.7]
- 카메라: k1 zoom-in milk 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter milkmaid from left, pose carry-full
  - c2: pose milkmaid carry-full
  - c3: emphasise milk in-pail
- 문장 (Int1):
  1. "The milkmaid walked along the farm path." — c1
  2. "Her pail was full of cold fresh milk." — c2, k1
  3. "'I must not spill this milk,' she said." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2

## s2 — The market road
- 배경: bg-02
- 등장: milkmaid walk [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move milkmaid to [0.7, 0.7], pose walk
  - c2: pose milkmaid hum
  - c3: emphasise milk in-pail
- 문장 (Int1):
  1. "As she walked to market, she dreamed about the money." — c1
  2. "She would sell every drop of milk." — c1, c3
  3. "'I will sell every drop,' she said." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2

## s3 — The hen plan
- 배경: bg-03
- 등장: milkmaid dream [0.5, 0.6]
- 연출:
  - c1: pose milkmaid dream
  - c2: emphasise milk in-pail
  - c3: fx gentle humming
- 문장 (Int1):
  1. "She planned to buy two hens." — c1
  2. "She also planned to buy grain." — c1
  3. "'My hens will be happy,' she said." — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c3

## s4 — The chick dream
- 배경: bg-03
- 등장: milkmaid dream [0.5, 0.6]
- 연출:
  - c1: pose milkmaid dream
  - c2: emphasise milk in-pail
  - c3: fx soft peep sound
- 문장 (Int1):
  1. "She imagined the hens laying eggs." — c1
  2. "Then she imagined small chicks hatching." — c1
  3. "'I will hear them peep,' she said." — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c3

## s5 — The spill
- 배경: bg-02
- 등장: milkmaid jump [0.5, 0.6]; milk spilled [0.5, 0.8]; pail empty [0.5, 0.8]
- 카메라: k1 zoom-in milk 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose milkmaid jump
  - c2: pose milkmaid startled
  - c3: fx splash sound
  - c4: pose milk spilled
  - c5: pose pail empty
- 문장 (Int1):
  1. "She jumped with excitement." — c1
  2. "The pail fell to the ground and milk ran over the stones." — c2, c3, c4
  3. "'Oh no!' she cried." — c2, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, c4 · 3→c2, c5

## s6 — The empty return
- 배경: bg-01
- 등장: milkmaid carry-empty [0.5, 0.7]; pail empty [0.5, 0.8]; milk gone [0.5, 0.8]
- 연출:
  - c1: pose milkmaid sad
  - c2: move milkmaid to [0.5, 0.7], pose carry-empty
  - c3: pose milkmaid weep
  - c4: pose pail empty
  - c5: pose milk gone
- 문장 (Int1):
  1. "The milk was gone." — c1, c5
  2. "She walked home with the empty pail." — c2, c4
  3. "'Next time I will not count my chickens before they hatch,' she said." — c3
- Starter 연결: 1→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c5 · 2→c2, c4 · 3→c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the milkmaid to see her walk.' · 대상: milkmaid · 반응: walk react
- i2: predict, after s3 — 'Will the milkmaid buy the hens?' · 선택지: Yes, No · 정답: No · 힌트: She has not sold the milk yet.
- i3: quiz, after s5 — 'What happened to the milk?' · 선택지: It spilled, She sold it, She drank it · 정답: It spilled · 힌트: The pail fell on the stones.
- i4: tap, after s6 — 'Tap the empty pail.' · 대상: pail · 반응: empty react

## 오디오
- 내레이션: 영국식 영어, 부드럽고 차분한 목소리
- 효과음: s5 물 튀는 소리, s6 조용한 발소리

## 일러스트 명세
- 배경 (3장): bg-01 farm path; bg-02 market road; bg-03 market gates
- 인물 포즈: milkmaid idle, walk, carry-full, carry-empty, hum, dream, jump, startled, sad, weep
- 핵심 사물: pail full; pail empty; milk in-pail; milk spilled; milk gone
- 총 파일 수: 18개 (상한 24개)
