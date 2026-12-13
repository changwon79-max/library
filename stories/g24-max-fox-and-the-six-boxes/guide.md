# max-fox-and-the-six-boxes — Max Fox and the Six Boxes — 연출 가이드

*교훈: Take good care of other people's things. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Six boxes for Max Fox!"이 나올 때마다 Max가 상자를 들고 통통 뜀 (지금 포즈 그대로), 글자 배지 fx "x — box, fox, six!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). X로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- max — 외형: 빠르고 날렵한 붉은 여우, 우체부 모자와 가방 · 포즈: idle, push, peek, stop, happy, cheer
- ox — 외형: 황소 · 포즈: thank
- driver — 외형: 택시 운전사 (동물) · 포즈: thank
- friends — 외형: 마을 친구들 · 포즈: clap

## 사물 시트
- boxes — 수레 위에 쌓인 상자 여섯 개 · 상태: six
- parcel — 덜그럭거리는 상자 하나 · 상태: rattle
- gift — 커다란 리본이 달린 마지막 상자 · 상태: bow
- box — 찾기 장면 그림: box · 상태: shown
- taxi — 찾기 장면 그림: taxi · 상태: shown
- axe — 찾기 장면 그림: axe · 상태: shown
- foxes — 찾기 장면 그림: 여우 여섯 마리 · 상태: shown

## s1 — Max the fox
- 배경: bg-01
- 등장: max idle [0.4, 0.8]
- 카메라: k1 zoom-in max 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter max from left, pose idle
  - c2: emphasise max idle
- 문장 (Int1):
  1. "Max is a fox who works at the post office." — c1, k1
  2. "Every day, he takes boxes to his friends." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — Six boxes
- 배경: bg-01
- 등장: max push [0.34, 0.8]; boxes six [0.56, 0.8]
- 카메라: k1 zoom-in boxes 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise boxes six
  - c2: fx One, two, three, four, five, six!
  - c3: react max
  - c4: fx x — box, fox, six!
- 문장 (Int1):
  1. "Today, there are six boxes on Max's cart." — c1
  2. "Six boxes for Max Fox!" — c3, c4
  3. "He counts them: six!" — c1, c2, k1
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c3, c4, k1
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c1, c2

## s3 — A rattling box
- 배경: bg-02
- 등장: max peek [0.4, 0.8]; parcel rattle [0.56, 0.78]
- 카메라: k1 zoom-in parcel 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise parcel rattle
  - c2: fx Rattle, rattle!
  - c3: pose max peek
  - c4: pose max stop
- 문장 (Int1):
  1. "One box rattles and shakes." — c1, c2, k1
  2. "Max wants to look inside." — c3
  3. "But he stops, because the box is not his." — c4
- Starter 연결: 1→c3 · 2→c4, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c4

## s4 — Boxes for friends
- 배경: bg-03
- 등장: max push [0.2, 0.8]; ox thank [0.55, 0.78]; driver thank [0.84, 0.76]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose ox thank
  - c2: move max to [0.66, 0.8], pose push
  - c3: pose driver thank
  - c4: react max
  - c5: fx x — box, fox, six!
- 문장 (Int1):
  1. "Max takes a box to Ox and the next to the taxi driver." — c1, c2, c3
  2. "Soon only one box is left." — c1
  3. "Six boxes for Max Fox!" — c4, c5, k1
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5, k1
- Int2 연결: 1→c1, c2, c3 · 2→c1 · 3→c4, c5, k1

## s5 — A gift for Max
- 배경: bg-04
- 등장: max happy [0.4, 0.8]; gift bow [0.56, 0.84]; friends clap [0.76, 0.8]
- 카메라: k1 zoom-in gift 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise gift bow
  - c2: enter friends from right, pose clap
  - c3: react max happy
  - c4: react max
  - c5: fx x — box, fox, six!
- 문장 (Int1):
  1. "The last box has Max's name on it!" — c1, k1
  2. "His friends say thank you for taking such good care of their boxes." — c2
  3. "Six boxes for Max Fox!" — c4, c5
- Starter 연결: 1→c2, c1, c3 · 2→c4, c5, k1
- Easy 연결: 1→c2, c1, k1 · 2→c1, c3 · 3→c4, c5
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3 · 4→c4, c5

## s6 — Find the x things
- 배경: bg-05
- 등장: box shown [0.18, 0.82]; taxi shown [0.36, 0.62]; axe shown [0.55, 0.82]; foxes shown [0.72, 0.62]; max idle [0.08, 0.8]; ox thank [0.88, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise box shown
  - c2: emphasise taxi shown
  - c3: emphasise axe shown
  - c4: emphasise foxes shown
  - c5: emphasise ox thank
  - c6: react max idle
  - c7: fx Find the x things!
- 문장 (Int1):
  1. "Look around and find things with x in them." — c6, c7
  2. "There is a box, an ox, a taxi and an axe." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Xx Cheer
- 배경: bg-04
- 등장: max cheer [0.4, 0.78]; friends clap [0.7, 0.8]; ox thank [0.86, 0.78]; box shown [0.12, 0.2]; taxi shown [0.5, 0.2]; axe shown [0.88, 0.2]
- 카메라: k1 zoom-out max 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx X x!
  - c2: pose max cheer
  - c3: emphasise box shown
  - c4: emphasise taxi shown
  - c5: emphasise axe shown
  - c6: react friends clap
- 문장 (Int1):
  1. "X is in Max, the fox." — c1, c2
  2. "X is in box and six." — c1, c3
  3. "X is in ox and taxi." — c1, c4
  4. "Clap for X and x!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1, c4, c5 · 4→c1 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the boxes.' · 대상: boxes · 반응: six react
- i2: predict, after s3 — 'Will Max open the box?' · 선택지: No, it is not his / Yes, he will peek · 정답: No, it is not his · 힌트: Max takes care of things.
- i3: tap, after s6 — 'Tap the box.' · 대상: box · 반응: shown react
- i4: quiz, after s7 — 'Which word has x at the end?' · 선택지: fox / cat / sun · 정답: fox · 힌트: Listen for the last sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Six boxes for Max Fox!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- X로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 수레 덜컹, s3 덜그럭덜그럭, s5 박수, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 마을 우체국; bg-02 마을 길; bg-03 황소 밭과 택시가 있는 마을; bg-04 친구들이 모인 우체국 앞; bg-05 x가 들어간 물건이 가득한 마을
- 인물 포즈: max idle, push, peek, stop, happy, cheer; ox thank; driver thank; friends clap
- 핵심 사물: boxes six; parcel rattle; gift bow; box shown; taxi shown; axe shown; foxes shown
- s6 찾기 장면: box, taxi, axe, foxes — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 21개 (상한 24개)
