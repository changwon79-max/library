# weak-and-strong — The Weak and the Strong — 연출 가이드

*교훈: Never scorn those who are weaker than you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- strong one — 외형: 큰 키와 근육질 팔을 가진 남자 · 포즈: idle, boast, laugh, walk, fall, shout-help, ashamed, sorry
- weak one — 외형: 작고 마른 체구의 남자 · 포즈: idle, carry-water, speak-quietly, climb-down, tie-rope, pull-up
- villagers — 외형: 여러 마을 사람 무리 · 포즈: idle, run-with-rope, pull-rope, cheer

## 사물 시트
- rope — 상태: coiled → lowered → tied-around-strong → pulled-up

## s1 — The boast
- 배경: bg-01
- 등장: strong one idle [0.5, 0.7]
- 카메라: k1 zoom-in strong one 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter strong one from left, pose idle
  - c2: pose strong one boast
- 문장 (Int1):
  1. "There was a strong man in a village." — c1
  2. "'I am the strongest man here!' he boasted every day." — c2, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s2 — The mockery
- 배경: bg-01
- 등장: strong one laugh [0.7, 0.7]; weak one carry-water [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter weak one from right, pose carry-water
  - c2: pose strong one laugh
  - c3: pose weak one idle
- 문장 (Int1):
  1. "One day he saw a small, weak man." — c1
  2. "He laughed at him." — c2
  3. "'You are so thin and weak!' he said." — c2, k1
- Starter 연결: 1→c2 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3

## s3 — The warning
- 배경: bg-01
- 등장: weak one speak-quietly [0.3, 0.7]; strong one laugh [0.7, 0.7]
- 카메라: k1 focus weak one 1.2x 1200ms
- 연출:
  - c1: pose weak one speak-quietly
  - c2: pose strong one laugh
  - c3: exit strong one to right
- 문장 (Int1):
  1. "The weak man looked at him calmly." — c1
  2. "'One day you may need my help,' he said." — c1, k1
  3. "The strong man only laughed again." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c2 · 2→c1 · 3→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s4 — The fall
- 배경: bg-02
- 등장: strong one walk [0.2, 0.7]
- 카메라: k1 zoom-in strong one 1.0x → 1.4x 2000ms
- 연출:
  - c1: enter strong one from left, pose walk
  - c2: move strong one to [0.5, 0.6], pose fall
  - c3: fx ground crumbling sound
  - c4: pose strong one shout-help
- 문장 (Int1):
  1. "The next day, the strong man walked alone in the hills." — c1
  2. "Suddenly the ground broke, and he fell into a deep pit." — c2, c3
  3. "'Help!' he shouted." — c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1

## s5 — The rescue begins
- 배경: bg-02
- 등장: villagers run-with-rope [0.3, 0.5]; weak one climb-down [0.5, 0.6]; strong one shout-help [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter villagers from left, pose run-with-rope
  - c2: pose rope lowered
  - c3: enter weak one from right, pose climb-down
  - c4: move weak one to [0.5, 0.7], pose tie-rope
- 문장 (Int1):
  1. "The villagers heard him and ran with a long rope." — c1
  2. "But the hole was very narrow." — k1
  3. "Only the thin, weak man could climb down." — c3, c4
- Starter 연결: 1→k1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→k1 · 3→c3, c4
- Int2 연결: 1→c1 · 2→k1 · 3→c3, c4

## s6 — The apology
- 배경: bg-02
- 등장: weak one pull-up [0.5, 0.6]; strong one ashamed [0.5, 0.7]; villagers pull-rope [0.3, 0.5]
- 카메라: k1 zoom-out strong one 1.4x → 1.0x 2000ms
- 연출:
  - c1: pose weak one pull-up
  - c2: move strong one to [0.5, 0.5], pose ashamed
  - c3: react villagers cheer
  - c4: pose strong one sorry
  - c5: fx cheering sound
- 문장 (Int1):
  1. "The weak man climbed down and pulled him up." — c1, c2
  2. "'I am sorry I laughed at you,' said the strong man." — c4
  3. "From that day, he was kind to everyone." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4 · 3→c4
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the strong man need the weak man's help?' · 선택지: Yes, No · 정답: Yes · 힌트: The weak man said even the strong may need the weak.
- i2: tap, after s4 — 'Tap the strong man to hear him shout.' · 대상: strong one · 반응: shout-help react
- i3: tap, after s5 — 'Tap the rope to see it lower.' · 대상: rope · 반응: lowered react
- i4: quiz, after s6 — 'Who climbed down the narrow pit to save the strong man?' · 선택지: The villagers, The weak man, The strong man · 정답: The weak man · 힌트: Only the thin, weak man could climb down.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s4 땅이 무너지는 소리, s6 환호 소리

## 일러스트 명세
- 배경 (2장): bg-01 village market square; bg-02 stony hills with pit
- 인물 포즈: strong one idle, boast, laugh, walk, fall, shout-help, ashamed, sorry; weak one idle, carry-water, speak-quietly, climb-down, tie-rope, pull-up; villagers idle, run-with-rope, pull-rope, cheer
- 핵심 사물: rope coiled; rope lowered; rope tied-around-strong; rope pulled-up
- 총 파일 수: 24개 (상한 24개)
