# dish-of-tongue — The Dish of Tongue — 연출 가이드

*교훈: The tongue is the best of foods and the worst of foods. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- king — 외형: 왕관을 쓴 중년의 왕 · 포즈: idle, sit, eat, smile, frown, stare, speak, listen
- servant — 외형: 앞치마를 두른 충실한 하인 · 포즈: idle, cook, bow, listen, carry, serve, explain

## 사물 시트
- tongue-dish — 상태: fresh → cooked → served → eaten → served-again

## s1 — The king and servant
- 배경: bg-01
- 등장: king sit [0.3, 0.6]; servant idle [0.7, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter king from left, pose sit
  - c2: enter servant from right, pose idle
  - c3: pose servant cook
  - c4: pose king listen
- 문장 (Int1):
  1. "Long ago a kind king lived in a grand palace." — c1, k1
  2. "His faithful servant cooked all his meals." — c2, c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4

## s2 — The king asks for the best food
- 배경: bg-01
- 등장: king sit [0.3, 0.6]; servant bow [0.5, 0.6]
- 카메라: k1 focus king 1.2x 1200ms
- 연출:
  - c1: pose king sit
  - c2: move servant to [0.5, 0.6], pose bow
  - c3: pose king speak
  - c4: pose servant listen
- 문장 (Int1):
  1. "One day the king called his servant to the table." — c2
  2. "'Bring me the very best food you can find,' he said." — c3, k1
- Starter 연결: 1→c3
- Easy 연결: 1→c2 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s3 — The tongue dish is served
- 배경: bg-01
- 등장: king eat [0.3, 0.6]; servant serve [0.5, 0.5]
- 카메라: k1 zoom-in tongue-dish 1.0x → 1.3x 1500ms; k2 zoom-in king 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter servant from right, pose carry
  - c2: move servant to [0.5, 0.5], pose serve
  - c3: emphasise tongue-dish served
  - c4: pose king eat
  - c5: pose king smile
  - c6: pose king speak
- 문장 (Int1):
  1. "The servant brought a dish of tongue." — c1, c2, c3
  2. "The king tasted it and smiled." — c4, c5, k2
  3. "'This is the best food!' he said." — c6
- Starter 연결: 1→c1, c2 · 2→c6
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5, k2 · 4→c6

## s4 — The king asks for the worst food
- 배경: bg-01
- 등장: king sit [0.3, 0.6]; servant bow [0.5, 0.6]
- 카메라: k1 focus king 1.2x 1200ms
- 연출:
  - c1: pose king sit
  - c2: move servant to [0.5, 0.6], pose bow
  - c3: pose king speak
  - c4: pose servant listen
- 문장 (Int1):
  1. "Some days later the king called his servant again." — c2
  2. "'Bring me the very worst food you can find,' he said." — c3, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c2 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — The tongue dish returns
- 배경: bg-01
- 등장: king frown [0.3, 0.6]; servant serve [0.5, 0.5]
- 카메라: k1 zoom-in tongue-dish 1.0x → 1.3x 1500ms; k2 zoom-in king 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter servant from right, pose carry
  - c2: move servant to [0.5, 0.5], pose serve
  - c3: emphasise tongue-dish served-again
  - c4: pose king frown
  - c5: pose king stare
- 문장 (Int1):
  1. "The servant brought the same tongue dish again." — c1, c2, c3
  2. "The king frowned and stared at the dish." — c4, c5, k2
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5, k2

## s6 — The king questions the dish
- 배경: bg-01
- 등장: king speak [0.3, 0.6]; servant listen [0.5, 0.6]
- 카메라: k1 focus king 1.2x 1200ms; k2 focus servant 1.2x 1200ms
- 연출:
  - c1: pose king speak
  - c2: pose king speak
  - c3: pose servant listen
- 문장 (Int1):
  1. "'Why do you bring me the same dish?' asked the king." — c1, k1
  2. "'I asked for the worst food, yet here is the tongue again!'" — c2, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1 · 4→c2, k2

## s7 — The servant explains
- 배경: bg-01
- 등장: servant explain [0.5, 0.6]; king listen [0.3, 0.6]
- 카메라: k1 focus servant 1.2x 1500ms
- 연출:
  - c1: pose servant bow
  - c2: pose servant explain
  - c3: pose servant explain
  - c4: pose king listen
- 문장 (Int1):
  1. "The servant bowed low and explained his choice." — c1, c2, k1
  2. "'A tongue can speak kind words or cruel words,' he said." — c3
  3. "'That is why it is the best of foods and the worst of foods.'" — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3 · 4→c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the servant bring as the best food?' · 선택지: Tongue, Cake, Meat · 정답: Tongue · 힌트: The servant cooks all the meals.
- i2: tap, after s3 — 'Tap the king to see him smile.' · 대상: king · 반응: smile react
- i3: tap, after s5 — 'Tap the king to see him frown.' · 대상: king · 반응: frown react
- i4: quiz, after s7 — 'Why is the tongue both the best and worst food?' · 선택지: It tastes good and bad, Kind words make it best and cruel words make it worst, It is expensive and cheap · 정답: Kind words make it best and cruel words make it worst · 힌트: The servant explains at the end.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지혜로운 목소리
- 효과음: s3 먹는 소리, s5 접시 소리, s7 생각에 잠긴 멈춤

## 일러스트 명세
- 배경 (1장): bg-01 grand palace dining hall
- 인물 포즈: king idle, sit, eat, smile, frown, stare, speak, listen; servant idle, cook, bow, listen, carry, serve, explain
- 핵심 사물: tongue-dish fresh; tongue-dish cooked; tongue-dish served; tongue-dish eaten; tongue-dish served-again
- 총 파일 수: 21개 (상한 24개)
