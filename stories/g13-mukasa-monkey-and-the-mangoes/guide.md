# mukasa-monkey-and-the-mangoes — Mukasa Monkey and the Mangoes — 연출 가이드

*교훈: Check your things carefully. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Mukasa counts his mangoes."이 나올 때마다 Mukasa가 손가락으로 망고를 세며 통통 뜀 (지금 포즈 그대로), 글자 배지 fx "M m — mango!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). M로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- mukasa — 외형: 갈색 원숭이, 긴 꼬리, 어깨에 메는 가방 · 포즈: idle, pick, walk, sad, happy, cheer
- mama — 외형: Mama Monkey, 머릿수건 · 포즈: mend, cheer
- mouse — 외형: 작은 회색 생쥐 · 포즈: munch

## 사물 시트
- bag — 망고 가방 · 상태: full, hole
- mango — 노랗게 익은 망고 한 개 · 상태: dropped
- mat — 찾기 장면 그림: mat · 상태: shown
- mug — 찾기 장면 그림: mug · 상태: shown
- map — 찾기 장면 그림: map · 상태: shown
- milk — 찾기 장면 그림: milk · 상태: shown
- moon — 찾기 장면 그림: moon · 상태: shown

## s1 — Five mangoes
- 배경: bg-01
- 등장: mukasa pick [0.45, 0.6]; bag full [0.62, 0.82]
- 카메라: k1 zoom-in mukasa 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mukasa from top, pose pick
  - c2: emphasise bag full
- 문장 (Int1):
  1. "Mukasa Monkey lives in a mango tree." — c1
  2. "One morning, he picks five big mangoes for the market." — c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — To the market
- 배경: bg-02
- 등장: mukasa walk [0.25, 0.78]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move mukasa to [0.6, 0.78], pose walk
  - c2: fx One, two, three, four, five!
  - c3: react mukasa
  - c4: fx M m — mango!
- 문장 (Int1):
  1. "Mukasa walks along the path to the market." — c1, k1
  2. "Mukasa counts his mangoes." — c3, c4
  3. "'Five mangoes!' he says." — c2
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c2

## s3 — A mouse munches
- 배경: bg-02
- 등장: mukasa walk [0.62, 0.78]; mango dropped [0.36, 0.86]; mouse munch [0.24, 0.86]
- 카메라: k1 zoom-in mouse 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter mango from top
  - c2: enter mouse from left, pose munch
  - c3: fx Four?
  - c4: react mukasa
  - c5: fx M m — mango!
- 문장 (Int1):
  1. "A mango drops out of the bag." — c1
  2. "A mouse munches it up." — c2, k1
  3. "Mukasa counts his mangoes." — c4, c5
- Starter 연결: 1→c1, c2, k1 · 2→c4, c5
- Easy 연결: 1→c1, c2, k1 · 2→c4, c5 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c4, c5 · 4→c3

## s4 — Only one mango
- 배경: bg-03
- 등장: mukasa sad [0.4, 0.78]; bag hole [0.6, 0.82]
- 카메라: k1 zoom-in bag 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose mukasa sad
  - c2: emphasise bag hole
- 문장 (Int1):
  1. "More mangoes drop out as Mukasa walks." — c1
  2. "At the market, there is only one mango left!" — c1
  3. "Then he sees a hole in his bag." — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1

## s5 — Mama mends the bag
- 배경: bg-04
- 등장: mukasa idle [0.34, 0.78]; bag hole [0.5, 0.82]; mama mend [0.66, 0.78]
- 카메라: k1 zoom-out mukasa 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose mama mend
  - c2: pose bag full
  - c3: react mukasa happy
  - c4: react mukasa
  - c5: fx M m — mango!
- 문장 (Int1):
  1. "At home, Mama Monkey mends the bag." — c1
  2. "The next morning, Mukasa checks it carefully." — c2, k1
  3. "Mukasa counts his mangoes." — c4, c5
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c4, c5 · 4→c3

## s6 — Find the m things
- 배경: bg-05
- 등장: mat shown [0.18, 0.82]; mug shown [0.36, 0.62]; map shown [0.55, 0.82]; milk shown [0.72, 0.62]; moon shown [0.88, 0.82]; mukasa idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise mat shown
  - c2: emphasise mug shown
  - c3: emphasise map shown
  - c4: emphasise milk shown
  - c5: emphasise moon shown
  - c6: react mukasa idle
  - c7: fx Find the m things!
- 문장 (Int1):
  1. "Look around and find things that begin with m." — c6, c7
  2. "There is a mat, a mug, a map and some milk." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Mm Cheer
- 배경: bg-04
- 등장: mukasa cheer [0.4, 0.78]; mama cheer [0.7, 0.78]; mango dropped [0.12, 0.2]; mat shown [0.37, 0.2]; mug shown [0.63, 0.2]; map shown [0.88, 0.2]
- 카메라: k1 zoom-out mukasa 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx M m!
  - c2: pose mukasa cheer
  - c3: emphasise mango dropped
  - c4: emphasise mat shown
  - c5: emphasise mug shown
  - c6: emphasise map shown
  - c7: react mama cheer
- 문장 (Int1):
  1. "M is for Mukasa, the monkey." — c1, c2
  2. "M is for mango and market." — c1, c3
  3. "M is for mouse and Mama." — c1
  4. "Clap for M and m!" — c7, k1
- Starter 연결: 1→c1, c2, c3 · 2→c7, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c7, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1 · 4→c1, c4, c5 · 5→c7, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will happen to the mangoes?' · 선택지: They drop out / They grow bigger · 정답: They drop out · 힌트: Look at the bag.
- i2: tap, after s3 — 'Tap the mouse.' · 대상: mouse · 반응: munch react
- i3: tap, after s6 — 'Tap the mat.' · 대상: mat · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with m?' · 선택지: dog / cup / mango · 정답: mango · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Mukasa counts his mangoes."은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- M로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 툭(망고 떨어짐)·오물오물, s5 바느질, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 큰 망고나무; bg-02 시장 가는 흙길; bg-03 시장; bg-04 Mukasa의 집; bg-05 m으로 시작하는 물건이 가득한 시장
- 인물 포즈: mukasa idle, pick, walk, sad, happy, cheer; mama mend, cheer; mouse munch
- 핵심 사물: bag full, hole; mango dropped; mat shown; mug shown; map shown; milk shown; moon shown
- s6 찾기 장면: mat, mug, map, milk, moon — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 22개 (상한 24개)
