# etyang-elephant-and-the-egg — Etyang Elephant and the Egg — 연출 가이드

*교훈: Take care of small things. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Egg, egg, Etyang's egg!"이 나올 때마다 Etyang이 귀를 펄럭이며 기쁘게 통통 뜀(happy), 글자 배지 fx "E e — egg!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). E로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- etyang — 외형: 어린 회색 코끼리, 아주 큰 귀, 긴 코 · 포즈: idle, carry, stretch, happy, cheer
- bird — 외형: 작은 엄마 새 (갈색·노랑) · 포즈: sad, happy
- chick — 외형: 막 깨어난 아기 새, 알 껍데기 조각 · 포즈: peep

## 사물 시트
- egg — 작은 얼룩무늬 알 · 상태: speckled
- nest — 나뭇가지 끝의 빈 둥지 · 상태: empty
- egg-basket — 찾기 장면 그림: 알이 가득 든 바구니 · 상태: shown
- envelope — 찾기 장면 그림: envelope · 상태: shown
- engine — 찾기 장면 그림: engine · 상태: shown

## s1 — Etyang the elephant
- 배경: bg-01
- 등장: etyang idle [0.42, 0.76]
- 카메라: k1 pan right 0.25
- 연출:
  - c1: enter etyang from left, pose idle
  - c2: react etyang happy
- 문장 (Int1):
  1. "Etyang is a young elephant with big ears." — c1, c2
  2. "Every evening, he walks along the red path." — c1, k1
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, c2 · 2→c1, k1
- Int2 연결: 1→c1, c2 · 2→c1, k1

## s2 — An egg!
- 배경: bg-02
- 등장: etyang idle [0.34, 0.76]; egg speckled [0.68, 0.86]
- 카메라: k1 zoom-in egg 1.0x → 1.4x 1500ms
- 연출:
  - c1: emphasise egg speckled
  - c2: react etyang idle
  - c3: react etyang happy
  - c4: fx E e — egg!
- 문장 (Int1):
  1. "At the edge of the path, Etyang spots a small egg." — c1, k1
  2. "'Whose egg is this?' he asks." — c1, c2
  3. "Egg, egg, Etyang's egg!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3, c4

## s3 — Step by step
- 배경: bg-01
- 등장: etyang carry [0.3, 0.76]
- 카메라: k1 zoom-in etyang 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose etyang carry
  - c2: move etyang to [0.7, 0.76], pose carry
  - c3: react etyang happy
  - c4: fx E e — egg!
- 문장 (Int1):
  1. "Etyang lifts the egg gently with the end of his trunk." — c1, k1
  2. "He steps slowly and carefully, so the egg will not crack." — c2
  3. "Egg, egg, Etyang's egg!" — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s4 — An empty nest
- 배경: bg-03
- 등장: etyang carry [0.25, 0.76]; nest empty [0.7, 0.36]; bird sad [0.8, 0.3]
- 카메라: k1 zoom-in nest 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise nest empty
  - c2: pose bird sad
  - c3: fx Cheep, cheep!
  - c4: react etyang happy
  - c5: fx E e — egg!
- 문장 (Int1):
  1. "Etyang finds a tall tree with an empty nest." — c1, k1
  2. "A mother bird sits on a branch, crying." — c2, c3
  3. "'My egg fell out!' she says." — c2
- Starter 연결: 1→c1, c2, k1 · 2→c4, c5
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2

## s5 — A chick!
- 배경: bg-03
- 등장: etyang stretch [0.52, 0.72]; nest empty [0.7, 0.36]; bird sad [0.8, 0.3]; chick peep [0.7, 0.33]
- 카메라: k1 zoom-in chick 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose etyang stretch
  - c2: enter chick from fade, pose peep
  - c3: fx Crack!
  - c4: pose bird happy
  - c5: react etyang happy
  - c6: fx E e — egg!
- 문장 (Int1):
  1. "Etyang stretches up and puts the egg back in the nest." — c1
  2. "Then the egg cracks, and a tiny chick pops out!" — c2, c3, k1
  3. "Egg, egg, Etyang's egg!" — c5, c6
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1 · 3→c5, c6
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4 · 4→c5, c6

## s6 — Find the e things
- 배경: bg-04
- 등장: egg-basket shown [0.18, 0.82]; envelope shown [0.36, 0.62]; engine shown [0.55, 0.82]; etyang idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise egg-basket shown
  - c2: emphasise envelope shown
  - c3: emphasise engine shown
  - c4: react etyang idle
  - c5: fx Find the e things!
- 문장 (Int1):
  1. "Look around and find things that begin with e." — c4, c5
  2. "There are eggs, elephants, an envelope and an engine." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c4, c5 · 2→c1, c2, k1

## s7 — Ee Cheer
- 배경: bg-03
- 등장: etyang cheer [0.4, 0.78]; bird happy [0.72, 0.5]; chick peep [0.82, 0.55]; egg speckled [0.12, 0.2]; envelope shown [0.5, 0.2]; engine shown [0.88, 0.2]
- 카메라: k1 zoom-out etyang 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx E e!
  - c2: pose etyang cheer
  - c3: emphasise egg speckled
  - c4: emphasise envelope shown
  - c5: emphasise engine shown
  - c6: react bird happy
- 문장 (Int1):
  1. "E is for Etyang and his egg." — c1, c2, c3
  2. "E is for elephant and edge." — c1
  3. "E is for envelope and engine." — c1, c4, c5
  4. "Clap for E and e!" — c6, k1
- Starter 연결: 1→c1, c2, c3 · 2→c6, k1
- Easy 연결: 1→c1, c2, c3 · 2→c1, c4 · 3→c6, k1
- Int2 연결: 1→c1, c2, c3 · 2→c1 · 3→c1 · 4→c1, c4, c5 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the egg.' · 대상: egg · 반응: speckled react
- i2: predict, after s3 — 'Where does the egg belong?' · 선택지: In a nest / In the river · 정답: In a nest · 힌트: Birds lay eggs.
- i3: tap, after s6 — 'Tap the egg basket.' · 대상: egg-basket · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with e?' · 선택지: sun / egg / cup · 정답: egg · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Egg, egg, Etyang's egg!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- E로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 쿵 쿵 조심스러운 발소리, s4 짹짹, s5 톡(알 깨지는 소리), s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (4장): bg-01 키 큰 풀 사이 붉은 흙길; bg-02 길 가장자리 풀숲; bg-03 둥지가 달린 큰 나무; bg-04 e로 시작하는 물건이 가득한 초원
- 인물 포즈: etyang idle, carry, stretch, happy, cheer; bird sad, happy; chick peep
- 핵심 사물: egg speckled; nest empty; egg-basket shown; envelope shown; engine shown
- s6 찾기 장면: egg-basket, envelope, engine — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 17개 (상한 24개)
