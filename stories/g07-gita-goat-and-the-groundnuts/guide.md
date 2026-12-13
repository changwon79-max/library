# gita-goat-and-the-groundnuts — Gita Goat and the Groundnuts — 연출 가이드

*교훈: When you do something wrong, say sorry and make it right. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Gita Goat gobbles!"이 나올 때마다 Gita가 입을 크게 벌리고 우걱우걱 먹는 포즈(eat)로 통통, 글자 배지 fx "G g — goat!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). G로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- gita — 외형: 회색 염소, 금빛 눈, 작은 뿔 · 포즈: idle, eat, full, sorry, dig, cheer
- granny — 외형: 나이 든 가젤 할머니 (Granny Gazelle), 머릿수건 · 포즈: cry, happy, cheer

## 사물 시트
- groundnuts — 땅콩 밭/땅콩 · 상태: plants, gone, gift
- gate — 찾기 장면 그림: gate · 상태: shown
- goose — 찾기 장면 그림: goose · 상태: shown
- guitar — 찾기 장면 그림: guitar · 상태: shown
- gorilla — 찾기 장면 그림: gorilla · 상태: shown

## s1 — Gita the goat
- 배경: bg-01
- 등장: gita idle [0.45, 0.76]
- 카메라: k1 zoom-in gita 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter gita from left, pose idle
  - c2: react gita eat
- 문장 (Int1):
  1. "Gita is a grey goat who lives on a green hill." — c1
  2. "She is always hungry for something good." — c2, k1
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — A garden of groundnuts
- 배경: bg-02
- 등장: gita idle [0.22, 0.78]; groundnuts plants [0.62, 0.82]
- 카메라: k1 zoom-in groundnuts 1.0x → 1.3x 1500ms
- 연출:
  - c1: move gita to [0.42, 0.78]
  - c2: emphasise groundnuts plants
  - c3: react gita eat
  - c4: fx G g — goat!
- 문장 (Int1):
  1. "Gita goes through a gate into Granny Gazelle's garden." — c1
  2. "It is full of good groundnuts!" — c2, k1
  3. "Gita Goat gobbles!" — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s3 — All gone
- 배경: bg-02
- 등장: gita full [0.42, 0.78]; groundnuts gone [0.62, 0.84]
- 카메라: k1 zoom-out gita 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose groundnuts gone
  - c2: pose gita full
  - c3: react gita eat
  - c4: fx G g — goat!
- 문장 (Int1):
  1. "Gita Goat gobbles!" — c3, c4
  2. "She eats and eats until the groundnuts are gone." — c1, c2, k1
  3. "Not one plant is left." — c1
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c3, c4 · 2→c1, k1
- Int2 연결: 1→c3, c4 · 2→c1, c2, k1 · 3→c1

## s4 — Sorry, Granny
- 배경: bg-02
- 등장: gita sorry [0.34, 0.78]; groundnuts gone [0.52, 0.84]; granny cry [0.7, 0.78]
- 카메라: k1 zoom-in granny 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter granny from right, pose cry
  - c2: pose gita sorry
  - c3: pose gita dig
- 문장 (Int1):
  1. "Granny Gazelle comes to her garden and starts to cry." — c1, k1
  2. "Gita feels guilty." — c2
  3. "'I am so sorry, Granny Gazelle,' she says." — c2
- Starter 연결: 1→c1, c2 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c2 · 3→c2, k1
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s5 — A new garden
- 배경: bg-02
- 등장: gita dig [0.34, 0.78]; groundnuts gone [0.52, 0.84]; granny happy [0.7, 0.78]
- 카메라: k1 zoom-in groundnuts 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose gita dig
  - c2: pose groundnuts plants
  - c3: pose granny happy
  - c4: pose groundnuts gift
  - c5: react gita eat
  - c6: fx G g — goat!
- 문장 (Int1):
  1. "Gita helps Granny dig, plant and water every day." — c1
  2. "Soon the garden grows green again, and Granny gives Gita a gift of groundnuts." — c2, c3, c4
  3. "Gita Goat gobbles!" — c5, c6, k1
- Starter 연결: 1→c3, c4 · 2→c5, c6, k1
- Easy 연결: 1→c1 · 2→c3, c4, k1 · 3→c5, c6
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1 · 4→c5, c6

## s6 — Find the g things
- 배경: bg-03
- 등장: gate shown [0.18, 0.82]; goose shown [0.36, 0.62]; guitar shown [0.55, 0.82]; gorilla shown [0.72, 0.62]; gita idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise gate shown
  - c2: emphasise goose shown
  - c3: emphasise guitar shown
  - c4: emphasise gorilla shown
  - c5: react gita idle
  - c6: fx Find the g things!
- 문장 (Int1):
  1. "Look around and find things that begin with g." — c5, c6
  2. "There is a gate, a goose, a guitar and a gorilla." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c5, c6 · 2→c1, c2, k1

## s7 — Gg Cheer
- 배경: bg-02
- 등장: gita cheer [0.4, 0.78]; granny cheer [0.7, 0.78]; groundnuts plants [0.55, 0.84]; gate shown [0.12, 0.2]; goose shown [0.5, 0.2]; guitar shown [0.88, 0.2]
- 카메라: k1 zoom-out gita 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx G g!
  - c2: pose gita cheer
  - c3: emphasise gate shown
  - c4: emphasise goose shown
  - c5: emphasise guitar shown
  - c6: react granny cheer
- 문장 (Int1):
  1. "G is for Gita, the grey goat." — c1, c2
  2. "G is for garden and groundnuts." — c1
  3. "G is for gift and good." — c1
  4. "Clap for G and g!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the groundnuts.' · 대상: groundnuts · 반응: plants react
- i2: predict, after s3 — 'What should Gita do?' · 선택지: Say sorry and help / Run away · 정답: Say sorry and help · 힌트: The garden is gone.
- i3: tap, after s6 — 'Tap the gate.' · 대상: gate · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with g?' · 선택지: sun / pen / goat · 정답: goat · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Gita Goat gobbles!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- G로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2·s3 우걱우걱, s4 훌쩍, s5 삽질 소리, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (3장): bg-01 문(gate)이 있는 초록 언덕; bg-02 Granny Gazelle의 밭; bg-03 g로 시작하는 물건이 가득한 언덕
- 인물 포즈: gita idle, eat, full, sorry, dig, cheer; granny cry, happy, cheer
- 핵심 사물: groundnuts plants, gone, gift; gate shown; goose shown; guitar shown; gorilla shown
- s6 찾기 장면: gate, goose, guitar, gorilla — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 19개 (상한 24개)
