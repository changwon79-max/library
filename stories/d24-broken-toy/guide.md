# broken-toy — The Broken Toy — 연출 가이드

*교훈: Sorry fixes more than glue. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: play, sad, smile, hold-wheel, tie-string, happy
- Opolot — 외형: 어린 소년 · 포즈: idle, run, jump-back, sorry, nod, hold-wheel, smile
- Simba — 외형: 개 · 포즈: idle, jump, bark

## 사물 시트
- toy-car — 상태: whole → broken → mended
- wheel — 상태: attached → broken-off → fixed
- stick — 상태: found → used
- string — 상태: in-bag → used

## s1 — Playing under the mango tree
- 배경: bg-01
- 등장: Akello play [0.4, 0.7]; Simba idle [0.7, 0.75]
- 카메라: k1 zoom-in toy-car 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose play
  - c2: enter Simba from right, pose idle
  - c3: pose Akello play
  - c4: emphasise toy-car whole
- 문장 (Int1):
  1. "One sunny afternoon, Akello played with her wire toy car under the mango tree." — c1, c2
  2. "The little car had four wheels made from bottle tops." — c4, k1
  3. "'Vroom, vroom!' said Akello with a smile." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c4 · 3→c3, k1 · 4→c3

## s2 — Opolot arrives and the car is stepped on
- 배경: bg-01
- 등장: Opolot run [0.2, 0.7]; Simba jump [0.5, 0.6]; Akello play [0.4, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Opolot from left, pose run
  - c2: pose Simba jump
  - c3: pose Opolot jump-back
  - c4: react toy-car broken
- 문장 (Int1):
  1. "Soon Opolot came over to play with Akello." — c1, k1
  2. "Simba the dog jumped up to greet Opolot." — c2
  3. "Opolot stepped back, and one foot hit the little car." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4

## s3 — The wheel breaks and Opolot says sorry
- 배경: bg-01
- 등장: Akello hold-wheel [0.4, 0.7]; Opolot sorry [0.6, 0.7]; wheel broken-off [0.5, 0.75]
- 연출:
  - c1: pose Akello hold-wheel
  - c2: pose Opolot sorry
  - c3: emphasise wheel broken-off
  - c4: fx sad sigh
- 문장 (Int1):
  1. "A wheel broke off the toy car." — c3
  2. "Akello felt sad and held the broken wheel." — c1, c4
  3. "'I am so sorry, Akello,' said Opolot quietly." — c2
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3 · 2→c1, c2
- Int2 연결: 1→c3 · 2→c1, c4 · 3→c2 · 4→c2

## s4 — Deciding to mend the toy together
- 배경: bg-01
- 등장: Akello smile [0.4, 0.7]; Opolot nod [0.6, 0.7]; wheel broken-off [0.5, 0.75]
- 카메라: k1 zoom-in wheel 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello sad
  - c2: pose Akello smile
  - c3: pose Opolot nod
  - c4: emphasise wheel broken-off
- 문장 (Int1):
  1. "Akello felt sad, but she did not shout at Opolot." — c1
  2. "She took a deep breath and looked at the broken wheel." — c2, c4, k1
  3. "'We can fix it,' she said with a small smile." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c2, c3

## s5 — Mending the wheel with stick and string
- 배경: bg-01
- 등장: Akello tie-string [0.4, 0.7]; Opolot hold-wheel [0.6, 0.7]; stick used [0.35, 0.75]; string used [0.65, 0.75]
- 연출:
  - c1: pose Opolot hold-wheel
  - c2: pose Akello tie-string
  - c3: emphasise stick used
  - c4: emphasise string used
  - c5: react toy-car mended
- 문장 (Int1):
  1. "'Let us mend it together,' said Opolot." — c1
  2. "Akello found a small stick and some strong string." — c3, c4
  3. "Opolot held the wheel, and Akello tied the string." — c1, c2, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c5
- Int2 연결: 1→c1 · 2→c1 · 3→c3, c4 · 4→c1, c2, c5

## s6 — The car rolls again and friends are happy
- 배경: bg-01
- 등장: Akello happy [0.4, 0.7]; Opolot smile [0.6, 0.7]; toy-car mended [0.5, 0.75]; Simba idle [0.7, 0.7]
- 카메라: k1 zoom-out toy-car 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello happy
  - c2: pose Opolot smile
  - c3: move toy-car to [0.8, 0.75], pose mended
  - c4: fx happy laughter
- 문장 (Int1):
  1. "The car rolled fast across the dry ground." — c3, k1
  2. "'You are a good friend, Opolot,' said Akello with a happy smile." — c1
  3. "The two friends played happily until the sun went down." — c1, c2, c4
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3, k1 · 2→c1 · 3→c2, c4
- Int2 연결: 1→c3, k1 · 2→c1 · 3→c1 · 4→c1, c2, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello forgive Opolot?' · 선택지: Yes, No · 정답: Yes · 힌트: She wants to fix the car together.
- i2: tap, after s2 — 'Tap Simba to see him jump.' · 대상: Simba · 반응: jump react
- i3: tap, after s5 — 'Tap the mended car to see it roll.' · 대상: toy-car · 반응: mended react
- i4: quiz, after s6 — 'What did Akello use to mend the wheel?' · 선택지: A stick and string, Glue, Tape · 정답: A stick and string · 힌트: They tied the wheel on carefully.

## 오디오
- 내레이션: 영국식 영어, warm and soft voice
- 효과음: s3 sad sigh sound, s6 happy laughter sound

## 일러스트 명세
- 배경 (1장): bg-01 mango tree garden with red earth
- 인물 포즈: Akello play, sad, smile, hold-wheel, tie-string, happy; Opolot idle, run, jump-back, sorry, nod, hold-wheel, smile; Simba idle, jump, bark
- 핵심 사물: toy-car whole; toy-car broken; toy-car mended; wheel broken-off; wheel fixed; stick used; string used
- 총 파일 수: 24개 (상한 24개)
