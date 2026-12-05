# three-wise-deeds — Three Wise Deeds — 연출 가이드

*교훈: Choose wisely, and you will live well. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷을 입은 남자 · 포즈: idle, walk, bow, think, share, speak-kind, happy, nod
- wise man — 외형: 긴 수염과 지팡이를 가진 노인 · 포즈: idle, smile, speak, nod

## 사물 시트
- bread — 상태: whole → shared

## s1 — The journey
- 배경: bg-01
- 등장: man walk [0.2, 0.7]; wise man idle [0.8, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter man from left, pose walk
  - c2: move man to [0.6, 0.7], pose walk
  - c3: pose man think
  - c4: pose man bow
  - c5: pose man idle
- 문장 (Int1):
  1. "Long ago, a man set out to find a wise man." — c1, c2, k1
  2. "He wanted to learn how to live well." — c3
  3. "'Please teach me how to live well,' he said." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s2 — First deed
- 배경: bg-02
- 등장: wise man smile [0.5, 0.7]; man idle [0.3, 0.7]
- 카메라: k1 zoom-in wise man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wise man smile
  - c2: pose wise man speak
  - c3: pose man nod
  - c4: emphasise wise man speak
- 문장 (Int1):
  1. "The wise man smiled." — c1
  2. "'Think before you choose,' he said." — c2
  3. "'A good choice keeps you safe from trouble.'" — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c4

## s3 — Second deed
- 배경: bg-02
- 등장: wise man speak [0.5, 0.7]; man idle [0.3, 0.7]
- 연출:
  - c1: pose wise man speak
  - c2: pose wise man speak
  - c3: pose man happy
  - c4: emphasise wise man speak
- 문장 (Int1):
  1. "The wise man spoke again." — c1
  2. "'Share what you have with others.'" — c2
  3. "'Then you will never be alone.'" — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2 · 3→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, c4

## s4 — Third deed
- 배경: bg-02
- 등장: wise man speak [0.5, 0.7]; man idle [0.3, 0.7]
- 연출:
  - c1: pose wise man speak
  - c2: pose wise man speak
  - c3: pose man bow
  - c4: exit man to right
- 문장 (Int1):
  1. "'One more thing,' said the wise man." — c1
  2. "'Say kind words every day.'" — c2
  3. "'Kind words are like sunshine.'" — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, c4

## s5 — Practice
- 배경: bg-03
- 등장: man think [0.3, 0.7]; bread whole [0.5, 0.7]
- 연출:
  - c1: enter man from left, pose think
  - c2: pose man think
  - c3: pose man share
  - c4: react bread shared
  - c5: pose man speak-kind
- 문장 (Int1):
  1. "The man went home and practised the three deeds." — c1
  2. "He thought carefully before he chose." — c2
  3. "He shared his bread and said kind words." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, c4, c5

## s6 — Happy life
- 배경: bg-03
- 등장: man happy [0.5, 0.7]
- 연출:
  - c1: pose man happy
  - c2: fx cheering sound
- 문장 (Int1):
  1. "Soon the man's life was full of joy." — c1
  2. "He lived well and was happy." — c1, c2
  3. "He never forgot the wise man's words." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the second wise deed be?' · 선택지: Share what you have, Say kind words, Think again · 정답: Share what you have · 힌트: The wise man speaks again.
- i2: quiz, after s5 — 'How many wise deeds did the man learn?' · 선택지: Two, Three, Four · 정답: Three · 힌트: He practised three deeds.
- i3: tap, after s3 — 'Tap the man to see him smile.' · 대상: man · 반응: happy react
- i4: tap, after s6 — 'Tap the man to see him happy.' · 대상: man · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s5 빵 나누는 소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 dusty road to wise man's dwelling; bg-02 wise man's dwelling interior; bg-03 village square
- 인물 포즈: man idle, walk, bow, think, share, speak-kind, happy, nod; wise man idle, smile, speak, nod
- 핵심 사물: bread whole; bread shared
- 총 파일 수: 17개 (상한 24개)
