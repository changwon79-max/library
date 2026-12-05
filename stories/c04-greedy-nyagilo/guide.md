# greedy-nyagilo — Greedy Nyagilo — 연출 가이드

*교훈: Greed makes you lose what is yours. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Nyagilo — 외형: 탐욕스러운 남자 · 포즈: idle, proud, eat, greedy, sad, walk
- villagers — 외형: 마을 사람들 · 포즈: idle, cook, set-table, shock, whisper
- elder — 외형: 마을 노인 · 포즈: mutter
- child — 외형: 아이 · 포즈: cry

## 사물 시트
- food — 상태: abundant → eaten → gone
- dishes — 상태: full → empty
- plate — 상태: empty → full → empty

## s1 — The drum announces the feast
- 배경: bg-01
- 등장: Nyagilo idle [0.3, 0.7]; villagers idle [0.7, 0.5]
- 카메라: k1 zoom-in Nyagilo 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Nyagilo from left, pose idle
  - c2: enter villagers from right, pose idle
  - c3: pose Nyagilo proud
  - c4: emphasise Nyagilo greedy
- 문장 (Int1):
  1. "Nyagilo heard about a big village feast." — c1, c2
  2. "He wanted all the food for himself alone." — c3
  3. "He dreamed of eating everything all alone tonight." — c4, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, k1 · 4→c4, k1

## s2 — The villagers prepare the feast
- 배경: bg-01
- 등장: villagers cook [0.4, 0.6]; villagers set-table [0.6, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose villagers cook
  - c2: pose villagers set-table
  - c3: fx aroma drifting
- 문장 (Int1):
  1. "The villagers cooked meat and millet together." — c1
  2. "They set the long table with wooden bowls." — c2, k1
  3. "The smell of stew filled the whole air." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3 · 4→c3

## s3 — Nyagilo claims the best seat
- 배경: bg-02
- 등장: Nyagilo proud [0.3, 0.7]; villagers idle [0.7, 0.5]
- 카메라: k1 zoom-in Nyagilo 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Nyagilo from left, pose proud
  - c2: pose Nyagilo proud
  - c3: react villagers idle
- 문장 (Int1):
  1. "Nyagilo arrived before anyone else could sit." — c1
  2. "He sat at the head of the table proudly." — c2, k1
  3. "He felt proud to be first among all." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2, c3 · 4→c3

## s4 — Nyagilo eats everything
- 배경: bg-02
- 등장: Nyagilo eat [0.4, 0.7]; villagers idle [0.6, 0.5]
- 카메라: k1 focus Nyagilo 1.2x 1200ms
- 연출:
  - c1: pose Nyagilo eat
  - c2: emphasise Nyagilo greedy
  - c3: react villagers idle
  - c4: pose Nyagilo greedy
- 문장 (Int1):
  1. "He ate quickly and took large greedy bites." — c1, c2, k1
  2. "No one else could reach the dishes at all." — c3
  3. "His belly grew round with each huge mouthful." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4 · 4→c4

## s5 — The food disappears
- 배경: bg-02
- 등장: villagers shock [0.5, 0.6]; villagers whisper [0.5, 0.6]
- 카메라: k1 zoom-out dishes 1.3x → 1.0x 2000ms
- 연출:
  - c1: react villagers shock
  - c2: pose villagers whisper
  - c3: fx silence
- 문장 (Int1):
  1. "The food disappeared before the others arrived hungry." — c1, k1
  2. "The villagers looked at empty bowls in shock." — c1
  3. "The villagers whispered about his selfishness and greed." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3 · 4→c2, c3

## s6 — Nyagilo walks home empty
- 배경: bg-03
- 등장: Nyagilo sad [0.5, 0.7]; Nyagilo walk [0.5, 0.7]
- 카메라: k1 focus Nyagilo 1.2x 1200ms
- 연출:
  - c1: pose Nyagilo sad
  - c2: pose Nyagilo walk
  - c3: fx night wind
- 문장 (Int1):
  1. "Nyagilo stared at his empty plate sadly." — c1, k1
  2. "He lost the feast because of his greed." — c1
  3. "He walked home hungry and ashamed tonight." — c2, c3
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3 · 4→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Nyagilo share the food?' · 선택지: Yes, No · 정답: No · 힌트: He wants it all for himself.
- i2: tap, after s3 — 'Tap Nyagilo to see him sit proudly.' · 대상: Nyagilo · 반응: proud react
- i3: tap, after s4 — 'Tap the villagers to see them wait hungrily.' · 대상: villagers · 반응: idle react
- i4: quiz, after s6 — 'What did Nyagilo lose because of his greed?' · 선택지: The feast, His friends, His home · 정답: The feast · 힌트: He walked home hungry.

## 오디오
- 내레이션: 영국식 영어, 따뜻하지만 교훈적인 목소리
- 효과음: s1 북소리, s2 요리 소리, s3 발소리, s4 먹는 소리, s5 정적, s6 밤바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 village square; bg-02 feast table; bg-03 village path at night
- 인물 포즈: Nyagilo idle, proud, eat, greedy, sad, walk; villagers idle, cook, set-table, shock, whisper; elder mutter; child cry
- 핵심 사물: food abundant; food eaten; food gone; dishes full; dishes empty; plate empty; plate full
- 총 파일 수: 23개 (상한 24개)
