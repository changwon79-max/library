# cato-crane-and-the-cassava-cake — Cato Crane and the Cassava Cake — 연출 가이드

*교훈: Keep trying, and you can do it. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Cato can! Cato can!"이 나올 때마다 Cato가 국자를 높이 들고 힘차게 통통 뜀(cook), 글자 배지 fx "C c — cake!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). C로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- cato — 외형: 관두루미(우간다 국조), 머리에 금빛 깃털 왕관, 앞치마 · 포즈: idle, cook, cross, carry, happy, cheer
- granny — 외형: 나이 든 관두루미 할머니, 안경, 숄 · 포즈: idle, clap, cheer

## 사물 시트
- cake — 둥근 카사바 케이크 · 상태: burnt, cracked, perfect
- cassava — 카사바 뿌리 한 무더기 · 상태: pile
- cup — 찾기 장면 그림: cup · 상태: shown
- cat — 찾기 장면 그림: cat · 상태: shown
- cow — 찾기 장면 그림: cow · 상태: shown
- car — 찾기 장면 그림: car · 상태: shown
- carrot — 찾기 장면 그림: carrot · 상태: shown

## s1 — Cato the cook
- 배경: bg-01
- 등장: cato idle [0.45, 0.78]
- 카메라: k1 zoom-in cato 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter cato from right, pose idle
  - c2: react cato cook
- 문장 (Int1):
  1. "Cato is a crested crane with a crown of golden feathers." — c1, k1
  2. "He likes to cook in his little kitchen." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — A cake for Granny
- 배경: bg-02
- 등장: cato idle [0.36, 0.78]; cassava pile [0.66, 0.82]
- 카메라: k1 zoom-in cassava 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise cassava pile
  - c2: pose cato cook
  - c3: react cato cook
  - c4: fx C c — cake!
- 문장 (Int1):
  1. "It is Granny Crane's birthday today." — c2
  2. "Cato will cook her a cassava cake with candles." — c1, c2, k1
  3. "Cato can! Cato can!" — c3, c4
- Starter 연결: 1→c1, c2, k1 · 2→c3, c4
- Easy 연결: 1→c2 · 2→c1, c2, k1 · 3→c3, c4
- Int2 연결: 1→c2 · 2→c1, c2, k1 · 3→c3, c4

## s3 — Burnt!
- 배경: bg-03
- 등장: cato cook [0.34, 0.78]; cake burnt [0.62, 0.82]
- 카메라: k1 zoom-in cake 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise cake burnt
  - c2: fx Puff! Smoke!
  - c3: pose cato cross
  - c4: react cato cook
  - c5: fx C c — cake!
- 문장 (Int1):
  1. "Cato cooks the first cake, but the fire is too hot." — c2
  2. "The cake comes out black and crispy." — c1, k1
  3. "Cato can! Cato can!" — c4, c5
- Starter 연결: 1→c1, k1 · 2→c4, c5
- Easy 연결: 1→c1, c2 · 2→c1, k1 · 3→c4, c5
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c3 · 4→c4, c5

## s4 — A crack
- 배경: bg-02
- 등장: cato cross [0.36, 0.78]; cake cracked [0.62, 0.82]
- 카메라: k1 zoom-in cake 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise cake cracked
  - c2: pose cato cross
  - c3: react cato cook
  - c4: fx C c — cake!
- 문장 (Int1):
  1. "The second cake comes out with a big crack." — c1, k1
  2. "Cato is cross, but he does not give up." — c2
  3. "Cato can! Cato can!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s5 — The perfect cake
- 배경: bg-04
- 등장: cato carry [0.22, 0.78]; cake perfect [0.5, 0.82]; granny idle [0.74, 0.78]
- 카메라: k1 zoom-out granny 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise cake perfect
  - c2: move cato to [0.38, 0.78], pose carry
  - c3: pose granny clap
  - c4: fx Happy birthday, Granny!
- 문장 (Int1):
  1. "The third cake is soft, sweet and perfect." — c1
  2. "Cato carries it carefully to Granny Crane." — c2
  3. "She claps and cuts a piece for everyone." — c3, k1
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, k1

## s6 — Find the c things
- 배경: bg-05
- 등장: cup shown [0.18, 0.82]; cat shown [0.36, 0.62]; cow shown [0.55, 0.82]; car shown [0.72, 0.62]; carrot shown [0.88, 0.82]; cato idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise cup shown
  - c2: emphasise cat shown
  - c3: emphasise cow shown
  - c4: emphasise car shown
  - c5: emphasise carrot shown
  - c6: react cato idle
  - c7: fx Find the c things!
- 문장 (Int1):
  1. "Look around and find things that begin with c." — c6, c7
  2. "There is a cup, a cat, a cow and a car." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Cc Cheer
- 배경: bg-04
- 등장: cato cheer [0.4, 0.78]; granny cheer [0.7, 0.78]; cake perfect [0.12, 0.2]; cassava pile [0.31, 0.2]; cup shown [0.5, 0.2]; cat shown [0.69, 0.2]; cow shown [0.88, 0.2]
- 카메라: k1 zoom-out cato 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx C c!
  - c2: pose cato cheer
  - c3: emphasise cake perfect
  - c4: emphasise cassava pile
  - c5: emphasise cup shown
  - c6: emphasise cat shown
  - c7: emphasise cow shown
  - c8: react granny cheer
- 문장 (Int1):
  1. "C is for Cato and his crown." — c1, c2
  2. "C is for cake and cassava." — c1, c3, c4
  3. "C is for cup, cat and cow." — c1, c5, c6
  4. "Clap for C and c!" — c8, k1
- Starter 연결: 1→c1, c2, c3 · 2→c8, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3, c4 · 3→c8, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3, c4 · 3→c1, c5, c6 · 4→c1 · 5→c8, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the cassava.' · 대상: cassava · 반응: pile react
- i2: predict, after s3 — 'What will Cato do now?' · 선택지: Try again / Give up · 정답: Try again · 힌트: Cato can!
- i3: tap, after s6 — 'Tap the cup.' · 대상: cup · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with c?' · 선택지: cake / bag / ten · 정답: cake · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Cato can! Cato can!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- C로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 불 타닥타닥·연기, s4 쩍(금 가는 소리), s5 손뼉, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 작은 부엌 오두막 밖; bg-02 부엌 탁자 (컵·그릇); bg-03 장작불 화덕; bg-04 할머니 집 마당; bg-05 c로 시작하는 물건이 가득한 마을
- 인물 포즈: cato idle, cook, cross, carry, happy, cheer; granny idle, clap, cheer
- 핵심 사물: cake burnt, cracked, perfect; cassava pile; cup shown; cat shown; cow shown; car shown; carrot shown
- s6 찾기 장면: cup, cat, cow, car, carrot — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 23개 (상한 24개)
