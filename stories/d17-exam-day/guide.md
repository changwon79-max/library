# exam-day — The Exam Day — 연출 가이드

*교훈: Your own work is your own pride. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: Ugandan schoolgirl in uniform · 포즈: idle, walk, think, smile
- Jajja — 외형: elderly Ugandan woman in gomesi · 포즈: cook, hug
- Apio — 외형: Ugandan woman in market clothes · 포즈: idle
- Opolot — 외형: Ugandan schoolboy in uniform · 포즈: idle, walk
- Auma — 외형: Ugandan schoolgirl in uniform · 포즈: idle, walk
- Madam Rose — 외형: Ugandan teacher in professional dress · 포즈: teach, mark
- Nono — 외형: small brown goat · 포즈: follow
- Simba — 외형: small brown dog · 포즈: bark

## 사물 시트
- porridge — 상태: cooked
- exam-papers — 상태: blank → answered → marked
- mango-drawing — 상태: empty → ten-mangoes

## s1 — Morning at home
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Jajja cook [0.7, 0.7]
- 카메라: k1 zoom-in porridge 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose cook
  - c3: pose Jajja cook
  - c4: pose Akello idle
- 문장 (Int1):
  1. "Akello wakes up early on exam day." — c1
  2. "Her mother Apio is at the market, so Jajja cooks warm porridge." — c2, k1
  3. "'Work hard today, my dear,' Jajja says with a smile." — c3, c4
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s2 — Walk to school
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot idle [0.4, 0.7]; Auma idle [0.6, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from right, pose idle
  - c3: enter Auma from right, pose idle
  - c4: move Akello to [0.5, 0.7], pose walk
  - c5: move Opolot to [0.4, 0.7], pose walk
  - c6: move Auma to [0.6, 0.7], pose walk
  - c7: enter Nono from left, pose follow
  - c8: enter Simba from right, pose bark
  - c9: exit Simba to right
  - c10: move Akello to [0.8, 0.7], pose walk
  - c11: move Opolot to [0.7, 0.7], pose walk
  - c12: move Auma to [0.9, 0.7], pose walk
  - c13: enter Madam Rose from top, pose teach
- 문장 (Int1):
  1. "Akello meets Opolot and Auma at the mango tree." — c1, c2, c3
  2. "They walk together past the borehole and the garden." — c4, c5, c6
  3. "Madam Rose says, 'Sit quietly and do your own work.'" — c13, k1
- Starter 연결: 1→c1, c4
- Easy 연결: 1→c1, c4 · 2→c4, c5, c6 · 3→c13
- Int2 연결: 1→c1, c2, c3 · 2→c4, c7, k1 · 3→c8, c9 · 4→c13

## s3 — Exam begins
- 배경: bg-03
- 등장: Madam Rose teach [0.2, 0.6]; Akello think [0.5, 0.7]; Opolot idle [0.3, 0.7]; Auma idle [0.7, 0.7]
- 카메라: k1 zoom-in exam-papers 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose teach
  - c2: enter Akello from right, pose think
  - c3: enter Opolot from right, pose idle
  - c4: enter Auma from right, pose idle
  - c5: pose Akello think
  - c6: pose Akello think
- 문장 (Int1):
  1. "The exam starts and the class is quiet." — c1
  2. "Akello knows many answers, but one question is hard." — c2, c5
  3. "She thinks and thinks, but she cannot remember." — c2, c6, k1
- Starter 연결: 1→c1 · 2→c2, c6
- Easy 연결: 1→c2 · 2→c2, c6 · 3→c2, c6
- Int2 연결: 1→c1, c2 · 2→c2, c5 · 3→c2, c6

## s4 — Temptation
- 배경: bg-03
- 등장: Opolot idle [0.4, 0.7]; Akello think [0.6, 0.7]
- 카메라: k1 zoom-in Opolot 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Opolot idle
  - c2: pose Akello think
  - c3: emphasise Akello think
- 문장 (Int1):
  1. "Opolot's paper lies open on the desk nearby." — c1, k1
  2. "Akello can see his answers easily." — c2
  3. "'Just one little peek,' a small voice says in her head." — c2, c3
- Starter 연결: 1→c2 · 2→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1, k1 · 3→c2

## s5 — Refusal
- 배경: bg-03
- 등장: Akello think [0.5, 0.7]
- 카메라: k1 zoom-in mango-drawing 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose Akello think
  - c2: pose Akello think
  - c3: pose Akello smile
- 문장 (Int1):
  1. "'No,' Akello tells herself. 'That would not be my work.'" — c1
  2. "She reads the question again and thinks slowly." — c1
  3. "Then she remembers Madam Rose's lesson and writes the answer." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c1 · 3→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## s6 — Pride
- 배경: bg-03
- 등장: Madam Rose mark [0.3, 0.6]; Akello smile [0.5, 0.7]; Jajja hug [0.7, 0.7]
- 카메라: k1 zoom-in exam-papers 1.0x → 1.3x 1500ms; k2 pan right 0.3
- 연출:
  - c1: enter Madam Rose from left, pose mark
  - c2: pose Madam Rose mark
  - c3: pose Akello smile
  - c4: exit Akello to right
  - c5: enter Jajja from left, pose hug
  - c6: pose Jajja hug
- 문장 (Int1):
  1. "Madam Rose marks the papers after school." — c1, c2, k1
  2. "'Well done, Akello,' she says. 'You worked hard by yourself.'" — c2, c3
  3. "Akello smiles. Her own work makes her proud." — c3, c4
- Starter 연결: 1→c3 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c6
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c3, c4 · 4→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello copy the answer?' · 선택지: Yes, No · 정답: No · 힌트: She remembers her teacher's words.
- i2: quiz, after s5 — 'What did Akello draw to solve the sum?' · 선택지: Ten mangoes, Five bananas, Two trees · 정답: Ten mangoes · 힌트: She counted in twos.
- i3: tap, after s2 — 'Tap Nono to see him follow.' · 대상: Nono · 반응: follow react
- i4: tap, after s6 — 'Tap Akello to see her smile.' · 대상: Akello · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 격려하는 목소리
- 효과음: s1 porridge bubbling, s2 goat bleat and dog bark, s3 paper rustle, s4 tense moment, s5 pencil writing, s6 cheerful chime

## 일러스트 명세
- 배경 (3장): bg-01 home kitchen; bg-02 dusty path with mango tree and borehole; bg-03 classroom with desks
- 인물 포즈: Akello idle, walk, think, smile; Jajja cook, hug; Apio idle; Opolot idle, walk; Auma idle, walk; Madam Rose teach, mark; Nono follow; Simba bark
- 핵심 사물: porridge cooked; exam-papers blank; exam-papers answered; exam-papers marked; mango-drawing empty; mango-drawing ten-mangoes
- 총 파일 수: 24개 (상한 24개)