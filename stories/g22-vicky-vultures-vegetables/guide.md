# vicky-vultures-vegetables — Vicky Vulture's Vegetables — 연출 가이드

*교훈: Do not judge someone before you know them. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Vicky's vegetables are very good!"이 나올 때마다 채소 바구니가 콩닥 커졌다 작아짐(emphasise), s4에서는 채소를 실은 승합차가 콩닥, 글자 배지 fx "V v — vegetables!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). V로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- vicky — 외형: 다정한 얼굴의 독수리(vulture), 밀짚모자, 장화 · 포즈: idle, water, happy, cheer
- villagers — 외형: 마을 동물들 무리 · 포즈: hungry, afraid, eat, happy

## 사물 시트
- vegetables — 콩·양배추·당근·고추가 담긴 바구니 · 상태: basket
- van — 채소를 가득 싣고 Vicky가 운전하는 작은 승합차 · 상태: full
- vase — 찾기 장면 그림: vase · 상태: shown
- vest — 찾기 장면 그림: vest · 상태: shown
- violin — 찾기 장면 그림: violin · 상태: shown
- vet — 찾기 장면 그림: vet · 상태: shown

## s1 — Vicky the vulture
- 배경: bg-01
- 등장: vicky idle [0.4, 0.76]
- 카메라: k1 zoom-in vicky 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter vicky from top, pose idle
  - c2: react vicky idle
- 문장 (Int1):
  1. "Vicky is a vulture who lives in a green valley." — c1, k1
  2. "The animals in the village are afraid of vultures." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1, c2, k1 · 2→c2

## s2 — A vegetable garden
- 배경: bg-01
- 등장: vicky water [0.34, 0.76]; vegetables basket [0.62, 0.84]
- 카메라: k1 zoom-in vegetables 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose vicky water
  - c2: emphasise vegetables basket
  - c3: emphasise vegetables basket
  - c4: fx V v — vegetables!
- 문장 (Int1):
  1. "Vicky grows vegetables in her valley garden." — c1, c2, k1
  2. "She grows beans, cabbages and carrots." — c1, c2
  3. "Vicky's vegetables are very good!" — c3, c4
- Starter 연결: 1→c1, c2, k1 · 2→c3, c4
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3, c4

## s3 — A hungry village
- 배경: bg-02
- 등장: villagers hungry [0.5, 0.78]
- 카메라: k1 pan right 0.25
- 연출:
  - c1: pose villagers hungry
  - c2: fx Grumble, grumble!
- 문장 (Int1):
  1. "One dry year, the village has very few vegetables." — c1
  2. "The animals are hungry and worried." — c1, c2, k1
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c1, c2, k1
- Int2 연결: 1→c1, k1 · 2→c1, c2

## s4 — A van of vegetables
- 배경: bg-03
- 등장: van full [0.22, 0.8]; villagers afraid [0.76, 0.78]
- 카메라: k1 zoom-in villagers 1.0x → 1.3x 1500ms
- 연출:
  - c1: move van to [0.46, 0.8]
  - c2: pose villagers afraid
  - c3: pose villagers eat
  - c4: emphasise van full
  - c5: fx V v — vegetables!
- 문장 (Int1):
  1. "Vicky drives a van full of vegetables to the village." — c1
  2. "At first, the animals hide, but then they taste them." — c2, c3, k1
  3. "Vicky's vegetables are very good!" — c4, c5
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c1 · 3→c4, c5, k1
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5

## s5 — Visitors in the valley
- 배경: bg-01
- 등장: vicky happy [0.34, 0.76]; vegetables basket [0.5, 0.84]; villagers happy [0.7, 0.78]
- 카메라: k1 zoom-out vicky 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter villagers from right, pose happy
  - c2: react vicky happy
  - c3: emphasise vegetables basket
  - c4: fx V v — vegetables!
- 문장 (Int1):
  1. "Vicky's vegetables are very good!" — c3, c4
  2. "Now the village animals visit Vicky every week." — c1
  3. "They know vultures can be very kind." — c2, k1
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3, c4
- Int2 연결: 1→c3, c4 · 2→c1 · 3→c2 · 4→c2, k1

## s6 — Find the v things
- 배경: bg-04
- 등장: vase shown [0.18, 0.82]; vest shown [0.36, 0.62]; violin shown [0.55, 0.82]; vet shown [0.72, 0.62]; vicky idle [0.08, 0.8]; van full [0.88, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise vase shown
  - c2: emphasise vest shown
  - c3: emphasise violin shown
  - c4: emphasise vet shown
  - c5: emphasise van full
  - c6: react vicky idle
  - c7: fx Find the v things!
- 문장 (Int1):
  1. "Look around and find things that begin with v." — c6, c7
  2. "There is a van, a vase, a vest and a violin." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Vv Cheer
- 배경: bg-01
- 등장: vicky cheer [0.4, 0.78]; villagers happy [0.7, 0.78]; vegetables basket [0.55, 0.84]; van full [0.12, 0.2]; vase shown [0.5, 0.2]; violin shown [0.88, 0.2]
- 카메라: k1 zoom-out vicky 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx V v!
  - c2: pose vicky cheer
  - c3: emphasise van full
  - c4: emphasise vase shown
  - c5: emphasise violin shown
  - c6: react villagers happy
- 문장 (Int1):
  1. "V is for Vicky, the vulture." — c1, c2
  2. "V is for vegetable and valley." — c1
  3. "V is for village and visit." — c1
  4. "Clap for V and v!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the vegetables.' · 대상: vegetables · 반응: basket react
- i2: predict, after s3 — 'What will Vicky do?' · 선택지: Share her vegetables / Hide in the valley · 정답: Share her vegetables · 힌트: The village is hungry.
- i3: tap, after s6 — 'Tap the vase.' · 대상: vase · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with v?' · 선택지: cup / sun / van · 정답: van · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Vicky's vegetables are very good!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- V로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 졸졸 물 주는 소리, s3 꼬르륵, s4 부릉부릉, s5 웃음, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (4장): bg-01 초록 골짜기의 Vicky 채소밭; bg-02 텅 빈 마을 시장 가판대; bg-03 마을 길; bg-04 v로 시작하는 물건이 가득한 마을
- 인물 포즈: vicky idle, water, happy, cheer; villagers hungry, afraid, eat, happy
- 핵심 사물: vegetables basket; van full; vase shown; vest shown; violin shown; vet shown
- s6 찾기 장면: vase, vest, violin, vet — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 18개 (상한 24개)
