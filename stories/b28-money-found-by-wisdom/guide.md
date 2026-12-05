# money-found-by-wisdom — The Money Found by Wisdom — 연출 가이드

*교훈: Wisdom finds what others cannot. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 길을 걷는 평범한 남자 · 포즈: idle, walk, carry-bag, sit, search, worried, ask, think, run, happy
- wise man — 외형: 나무 아래 앉은 지혜로운 노인 · 포즈: idle, sit, listen, speak

## 사물 시트
- bag — 상태: carried → placed → forgotten → found

## s1 — The journey begins
- 배경: bg-01
- 등장: man carry-bag [0.3, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose carry-bag
  - c2: pose man carry-bag
  - c3: fx footsteps sound
- 문장 (Int1):
  1. "One sunny day, a man walked along a dusty road." — c1, k1
  2. "He carried a heavy bag full of money." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1, c3

## s2 — Rest by the stone
- 배경: bg-02
- 등장: man sit [0.4, 0.7]; bag placed [0.5, 0.75]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move man to [0.4, 0.7], pose sit
  - c2: pose bag placed
- 문장 (Int1):
  1. "Soon he felt tired, so he sat beside a big stone." — c1, k1
  2. "He put his bag down next to him." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s3 — Forgotten bag
- 배경: bg-01
- 등장: man walk [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move man to [0.8, 0.7], pose walk
  - c2: fx quiet rustle
- 문장 (Int1):
  1. "After a rest, he walked on and forgot his bag." — c1, k1
  2. "The bag stayed quietly by the stone." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s4 — Searching
- 배경: bg-01
- 등장: man search [0.5, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose man search
  - c2: pose man worried
  - c3: fx worried sigh
- 문장 (Int1):
  1. "Later, the man reached for his money, but the bag was gone." — c1, k1
  2. "He searched everywhere along the road with a worried heart." — c1, c2
  3. "'Where is my money?' he cried." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c1, c2
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c2, c3 · 4→c1, k1

## s5 — Wise man
- 배경: bg-03
- 등장: man ask [0.3, 0.7]; wise man sit [0.7, 0.7]
- 카메라: k1 focus wise man 1.2x 1200ms
- 연출:
  - c1: enter wise man from right, pose sit
  - c2: pose man ask
  - c3: pose wise man listen
  - c4: pose wise man speak
- 문장 (Int1):
  1. "So he asked a wise man for help." — c1, c2
  2. "The wise man smiled and said, 'Think about the road. Where did you stop?'" — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4, k1
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c3, c4, k1
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c3, c4, k1

## s6 — Found
- 배경: bg-02
- 등장: man run [0.3, 0.7]; bag found [0.5, 0.75]; man happy [0.4, 0.7]
- 카메라: k1 zoom-out bag 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose man think
  - c2: move man to [0.5, 0.7], pose run
  - c3: pose bag found
  - c4: pose man happy
  - c5: fx joyful shout
- 문장 (Int1):
  1. "The man closed his eyes and thought hard." — c1
  2. "Then he remembered the big stone and ran back." — c2
  3. "He found his bag by the stone and shouted with joy." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4 · 4→c3, c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the man find his bag?' · 선택지: Yes, No · 정답: Yes · 힌트: A wise man will help him think.
- i2: quiz, after s5 — 'What did the wise man tell the man to do?' · 선택지: 'Think about the road.', 'Run back fast.', 'Ask the stone.' · 정답: 'Think about the road.' · 힌트: The wise man spoke in the last scene.
- i3: tap, after s2 — 'Tap the man to see him sit.' · 대상: man · 반응: sit react
- i4: tap, after s4 — 'Tap the man to see him search.' · 대상: man · 반응: search react
- i5: tap, after s6 — 'Tap the man to cheer.' · 대상: man · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, calm and thoughtful voice
- 효과음: s3 quiet rustle, s4 worried sigh, s6 joyful shout

## 일러스트 명세
- 배경 (3장): bg-01 dusty road; bg-02 big stone by the road; bg-03 wise man under a tree
- 인물 포즈: man idle, walk, carry-bag, sit, search, worried, ask, think, run, happy; wise man idle, sit, listen, speak
- 핵심 사물: bag carried; bag placed; bag forgotten; bag found
- 총 파일 수: 21개 (상한 24개)
