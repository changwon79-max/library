# lost-pencil — The Lost Pencil — 연출 가이드

*교훈: Honest hands find friends. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 교실 책상에 앉은 소녀 · 포즈: idle, write, gasp, search, smile, tuck-bag
- Opolot — 외형: Akello의 친구 소년 · 포즈: idle, watch, spot, pick-up, walk, give, smile, write
- Madam Rose — 외형: 교실 앞의 선생님 · 포즈: idle, ask

## 사물 시트
- pencil — 상태: in-hand → on-floor → in-bag

## s1 — Writing time
- 배경: bg-01
- 등장: Akello write [0.3, 0.7]; Madam Rose ask [0.7, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose write
  - c2: enter Madam Rose from right, pose ask
  - c3: pose Akello write
  - c4: pose Madam Rose ask
- 문장 (Int1):
  1. "Akello sits at her desk in the classroom." — c1
  2. "She writes her letters neatly with her pencil." — c3, k1
  3. "Madam Rose asks the children to write a story." — c2, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2, c4

## s2 — Pencil falls
- 배경: bg-01
- 등장: Akello gasp [0.3, 0.7]; pencil on-floor [0.4, 0.8]
- 카메라: k1 pan down 0.3
- 연출:
  - c1: pose Akello gasp
  - c2: move pencil to [0.4, 0.85], pose on-floor
  - c3: move pencil to [0.45, 0.9], pose on-floor
- 문장 (Int1):
  1. "Her pencil slips from the desk onto the floor." — c2
  2. "Akello gasps and looks down quickly." — c1, k1
  3. "It rolls under the wooden bench." — c3
- Starter 연결: 1→c2
- Easy 연결: 1→c2 · 2→c1
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c3

## s3 — Searching
- 배경: bg-01
- 등장: Akello search [0.3, 0.7]; Opolot watch [0.7, 0.6]
- 연출:
  - c1: enter Opolot from right, pose watch
  - c2: pose Akello search
  - c3: pose Opolot watch
  - c4: emphasise Akello smile
- 문장 (Int1):
  1. "She searches under the desk and around her chair." — c2
  2. "Her friend Opolot watches her worried face." — c1, c3
  3. "She feels hopeful despite the missing pencil." — c4
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c2 · 2→c3
- Int2 연결: 1→c2 · 2→c3 · 3→c4

## s4 — Found it
- 배경: bg-01
- 등장: Opolot spot [0.5, 0.7]; pencil on-floor [0.6, 0.8]
- 카메라: k1 zoom-in pencil 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose Opolot spot
  - c2: pose Opolot pick-up
  - c3: move pencil to [0.5, 0.7], pose in-hand
  - c4: emphasise Opolot smile
- 문장 (Int1):
  1. "Opolot spots the pencil lying near the door." — c1, k1
  2. "He picks it up with a gentle hand." — c2, c3
  3. "His eyes shine with kindness and care." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s5 — Returned
- 배경: bg-01
- 등장: Opolot give [0.4, 0.7]; Akello smile [0.6, 0.7]; Madam Rose idle [0.5, 0.5]
- 연출:
  - c1: move Opolot to [0.55, 0.7], pose give
  - c2: pose Akello smile
  - c3: move pencil to [0.6, 0.7], pose in-hand
  - c4: pose Akello tuck-bag
  - c5: move pencil to [0.6, 0.75], pose in-bag
  - c6: react Madam Rose idle
- 문장 (Int1):
  1. "Opolot walks to Akello and gives her the pencil." — c1, c3
  2. "Akello smiles and says thank you." — c2
  3. "Akello tucks the pencil safely into her bag." — c4, c5, c6
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c4, c5, c6

## s6 — Friends write
- 배경: bg-01
- 등장: Akello write [0.3, 0.7]; Opolot write [0.7, 0.7]
- 연출:
  - c1: pose Akello write
  - c2: pose Opolot write
  - c3: fx quiet laugh sound
- 문장 (Int1):
  1. "Both friends smile and return to their writing." — c1, c2
  2. "The classroom feels warm and happy again." — c1, c2
  3. "They share a quiet laugh before continuing." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Akello find her pencil?' · 선택지: Yes, No · 정답: Yes · 힌트: Opolot is watching and wants to help.
- i2: tap, after s3 — 'Tap Opolot to see him help.' · 대상: Opolot · 반응: spot react
- i3: quiz, after s5 — 'Who returned the pencil to Akello?' · 선택지: Opolot, Madam Rose · 정답: Opolot · 힌트: He walked to her and gave it back.
- i4: tap, after s6 — 'Tap the friends to hear them laugh.' · 대상: Akello · 반응: write react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 연필 떨어지는 소리, s6 조용한 웃음 소리

## 일러스트 명세
- 배경 (1장): bg-01 classroom
- 인물 포즈: Akello idle, write, gasp, search, smile, tuck-bag; Opolot idle, watch, spot, pick-up, walk, give, smile, write; Madam Rose idle, ask
- 핵심 사물: pencil in-hand; pencil on-floor; pencil in-bag
- 총 파일 수: 20개 (상한 24개)