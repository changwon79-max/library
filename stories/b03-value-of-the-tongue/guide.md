# value-of-the-tongue — The Value of the Tongue — 연출 가이드

*교훈: Words have great power, so choose them with care. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- king — 외형: 지혜로운 왕, 화려한 의복을 입은 남성 · 포즈: idle, surprised, listen, pleased, understand, smile
- servant — 외형: 충실하고 영리한 하인, 단정한 복장 · 포즈: idle, bow, cook, serve, explain, smile

## 사물 시트
- dish — 상태: empty → best-tongues → worst-tongues
- silver-lid — 상태: on → lifted → on
- tongues — 상태: hidden → served-kind → served-cruel

## s1 — The palace life
- 배경: bg-01
- 등장: king idle [0.3, 0.6]; servant idle [0.7, 0.65]
- 카메라: k1 focus king 1.2x 1500ms
- 연출:
  - c1: enter king from left, pose idle
  - c2: enter servant from right, pose idle
  - c3: pose servant cook
  - c4: pose king listen
- 문장 (Int1):
  1. "Long ago, a king lived in a grand palace." — c1, c2
  2. "His servant cooked every meal for him." — c3
  3. "The king trusted his clever servant." — c4, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c4, k1

## s2 — The king's request
- 배경: bg-01
- 등장: king listen [0.3, 0.6]; servant bow [0.7, 0.65]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose king listen
  - c2: pose servant bow
  - c3: exit servant to right
- 문장 (Int1):
  1. "One morning, the king wanted a special dish." — c1
  2. "'Cook a dish from the best part of an animal,' he said." — c1
  3. "The servant bowed and went to the kitchen." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c2, c3

## s3 — The tongue dish served
- 배경: bg-02
- 등장: servant serve [0.3, 0.65]; king idle [0.7, 0.6]
- 카메라: k1 zoom-in tongues 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter servant from left, pose serve
  - c2: pose king idle
  - c3: pose king surprised
  - c4: react silver-lid lifted
  - c5: emphasise tongues served-kind
- 문장 (Int1):
  1. "At dinner, the servant brought in a silver dish." — c1, c2
  2. "The king lifted the lid and saw tongues." — c3, c4, k1
  3. "He stared at the strange dish in surprise." — c3, c5
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c3, c5

## s4 — The explanation
- 배경: bg-02
- 등장: king listen [0.3, 0.6]; servant explain [0.7, 0.65]
- 카메라: k1 focus servant 1.2x 1500ms
- 연출:
  - c1: pose king listen
  - c2: pose servant explain
  - c3: pose servant smile
  - c4: pose king pleased
- 문장 (Int1):
  1. "'Why tongues?' asked the king." — c1
  2. "'The tongue is the best part,' said the servant." — c2, k1
  3. "'It speaks kind words, and kind words make people happy.'" — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — The second request
- 배경: bg-01
- 등장: king idle [0.3, 0.6]; servant bow [0.7, 0.65]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose king idle
  - c2: pose king listen
  - c3: pose servant bow
  - c4: exit servant to right
- 문장 (Int1):
  1. "The next day, the king asked for another dish." — c1
  2. "'This time, cook the worst part of an animal,' he said." — c2
  3. "He waited to see what the servant would bring." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c3, c4

## s6 — The revelation
- 배경: bg-02
- 등장: servant serve [0.3, 0.65]; king surprised [0.7, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter servant from left, pose serve
  - c2: pose king surprised
  - c3: emphasise tongues served-cruel
  - c4: pose servant explain
  - c5: pose king understand
  - c6: pose king smile
- 문장 (Int1):
  1. "Again, the servant brought in tongues." — c1, c2, c3
  2. "'Bad words hurt people,' said the servant." — c4
  3. "The king smiled, because now he understood." — c5, c6, k1
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4 · 3→c5, c6
- Int2 연결: 1→c1, c2 · 2→c4 · 3→c5 · 4→c6, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the servant to see him cook.' · 대상: servant · 반응: cook react
- i2: predict, after s2 — 'What will the servant cook as the best part?' · 선택지: Tongues, Meat, Vegetables · 정답: Tongues · 힌트: The servant is clever.
- i3: tap, after s3 — 'Tap the dish to see the tongues.' · 대상: tongues · 반응: served-kind react
- i4: quiz, after s4 — 'Why is the tongue the best part?' · 선택지: It tastes good, It speaks kind words, It is rare · 정답: It speaks kind words · 힌트: The servant explained it.
- i5: tap, after s6 — 'Tap the king to see him understand.' · 대상: king · 반응: understand react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지혜로운 목소리
- 효과음: s3 접시 소리, s6 깨달음 종소리

## 일러스트 명세
- 배경 (2장): bg-01 grand palace throne room; bg-02 palace dining hall
- 인물 포즈: king idle, surprised, listen, pleased, understand, smile; servant idle, bow, cook, serve, explain, smile
- 핵심 사물: dish empty; dish best-tongues; dish worst-tongues; silver-lid on; silver-lid lifted; tongues hidden; tongues served-kind; tongues served-cruel
- 총 파일 수: 22개 (상한 24개)
