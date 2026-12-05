# why-learning-matters — Why Learning Matters — 연출 가이드

*교훈: Learning is the greatest treasure of all. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- father — 외형: 아버지 · 포즈: idle, walk, ask, smile, teach
- son — 외형: 아들 · 포즈: idle, walk, think, answer, understand, nod, happy

## 사물 시트
- 없음

## s1 — Morning walk
- 배경: bg-01
- 등장: father walk [0.3, 0.7]; son walk [0.5, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter father from left, pose walk
  - c2: enter son from left, pose walk
  - c3: fx morning breeze
  - c4: fx birds singing
- 문장 (Int1):
  1. "Father and son walk together along a dusty road." — c1, c2
  2. "The morning air feels fresh and cool today." — c3
  3. "Birds sing softly above them in the sky." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3 · 4→c1, c2

## s2 — The question
- 배경: bg-01
- 등장: father ask [0.3, 0.7]; son think [0.6, 0.7]
- 카메라: k1 zoom-in father 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose father ask
  - c2: pose father smile
  - c3: pose son think
  - c4: fx silence
- 문장 (Int1):
  1. "Father asks what is the greatest treasure." — c1
  2. "He looks at his son kindly and smiles." — c2
  3. "The question hangs in the air silently." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c3 · 4→c3, c4

## s3 — The answer
- 배경: bg-01
- 등장: son answer [0.5, 0.7]; father idle [0.3, 0.7]
- 카메라: k1 zoom-in son 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose son answer
  - c2: emphasise son answer
  - c3: fx sparkle
  - c4: pose son happy
- 문장 (Int1):
  1. "Son answers gold with bright confidence." — c1
  2. "His eyes sparkle like stars at night." — c2, c3
  3. "He believes gold brings happiness forever." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c1 · 3→c2 · 4→c4

## s4 — The lesson
- 배경: bg-01
- 등장: father teach [0.3, 0.7]; son think [0.6, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose father teach
  - c2: emphasise father teach
  - c3: pose father smile
  - c4: pose son understand
- 문장 (Int1):
  1. "Father teaches that learning is greater than gold." — c1
  2. "Knowledge grows and never disappears over time." — c2
  3. "A wise mind is a true treasure always." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3, c4

## s5 — Understanding
- 배경: bg-01
- 등장: son understand [0.5, 0.7]; father smile [0.3, 0.7]
- 카메라: k1 zoom-in son 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose son understand
  - c2: pose son nod
  - c3: pose father smile
  - c4: fx warm glow
- 문장 (Int1):
  1. "Son understands the lesson deeply and nods slowly." — c1, c2
  2. "He feels proud of his new wisdom today." — c3
  3. "His heart feels light and warm inside." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4 · 4→c1, c3

## s6 — Homeward
- 배경: bg-02
- 등장: father walk [0.3, 0.7]; son walk [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move father to [0.4, 0.7], pose walk
  - c2: move son to [0.6, 0.7], pose walk
  - c3: fx sunset
  - c4: fx stars appear
  - c5: fx peaceful ambience
- 문장 (Int1):
  1. "They continue walking happily toward home together." — c1, c2
  2. "The sun sets behind the hills gently." — c3
  3. "Peace fills the quiet evening completely." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c5
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the son say is the greatest treasure?' · 선택지: Gold, Learning, Toys · 정답: Gold · 힌트: He thinks gold can buy everything.
- i2: quiz, after s4 — 'What does Father teach is greater than gold?' · 선택지: Learning, Money, Friends · 정답: Learning · 힌트: Father says knowledge grows and never disappears.
- i3: tap, after s3 — 'Tap the son to see his confident smile.' · 대상: son · 반응: answer react
- i4: tap, after s5 — 'Tap the father to see his proud smile.' · 대상: father · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 새소리, s3 반짝임 소리, s4 부드러운 종소리, s5 따뜻한 울림, s6 저녁 새소리

## 일러스트 명세
- 배경 (2장): bg-01 country road morning; bg-02 country road evening
- 인물 포즈: father idle, walk, ask, smile, teach; son idle, walk, think, answer, understand, nod, happy
- 핵심 사물: 없음
- 총 파일 수: 14개 (상한 24개)
