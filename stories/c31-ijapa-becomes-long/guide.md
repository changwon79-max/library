# ijapa-becomes-long — How Ijapa Became Long — 연출 가이드

*교훈: Do not covet what belongs to others. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Ijapa — 외형: 작은 거북 · 포즈: idle-short, watch-up, wish, feel-tingle, stretching, long-idle, reach-high, pluck, eat, boast, shrink, humble
- animals — 외형: 풀밭의 여러 동물들 · 포즈: listen, smile

## 사물 시트
- shell — 상태: normal → stretching → long
- mango — 상태: on-tree → plucked → eaten

## s1 — Ijapa is short
- 배경: bg-01
- 등장: Ijapa idle-short [0.5, 0.7]
- 카메라: k1 zoom-in Ijapa 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Ijapa from left, pose idle-short
  - c2: pose Ijapa watch-up
  - c3: pose Ijapa wish
- 문장 (Int1):
  1. "Ijapa the tortoise was very short." — c1
  2. "He watched the tall trees with envy." — c2, k1
  3. "He wished to be long like them." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Magic wind touches
- 배경: bg-01
- 등장: Ijapa feel-tingle [0.5, 0.7]
- 카메라: k1 zoom-in shell 1.0x → 1.4x 1500ms
- 연출:
  - c1: fx gentle magic wind
  - c2: pose Ijapa feel-tingle
  - c3: emphasise shell stretching
- 문장 (Int1):
  1. "A gentle wind blew across the plain." — c1
  2. "Magic touched Ijapa softly on his shell." — c2, k1
  3. "He felt a warm tingle spread slowly." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Ijapa grows longer
- 배경: bg-01
- 등장: Ijapa stretching [0.5, 0.7]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: pose Ijapa stretching
  - c2: pose shell long
  - c3: pose Ijapa long-idle
- 문장 (Int1):
  1. "Ijapa began to grow longer each moment." — c1
  2. "His body stretched like a soft ribbon." — c2
  3. "The change was smooth and painless." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Reaches high fruit
- 배경: bg-01
- 등장: Ijapa reach-high [0.5, 0.5]
- 카메라: k1 zoom-in mango 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Ijapa reach-high
  - c2: pose Ijapa pluck
  - c3: pose mango plucked
  - c4: pose Ijapa eat
  - c5: pose mango eaten
- 문장 (Int1):
  1. "Now Ijapa could reach the high fruit." — c1
  2. "He plucked a ripe mango with ease." — c2, c3, k1
  3. "The sweet taste made him very happy." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5

## s5 — Boasts loudly
- 배경: bg-01
- 등장: Ijapa boast [0.5, 0.6]; animals listen [0.3, 0.6]; animals smile [0.7, 0.6]
- 연출:
  - c1: pose Ijapa boast
  - c2: react animals listen
  - c3: react animals smile
- 문장 (Int1):
  1. "Ijapa boasted loudly to the other animals." — c1
  2. "He said he was the longest now." — c1
  3. "The birds listened but did not cheer." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## s6 — Magic fades
- 배경: bg-01
- 등장: Ijapa shrink [0.5, 0.7]; animals listen [0.3, 0.6]
- 카메라: k1 zoom-out Ijapa 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx magic wind fade
  - c2: pose Ijapa shrink
  - c3: pose shell normal
  - c4: pose Ijapa humble
- 문장 (Int1):
  1. "The magic wind faded away quietly." — c1
  2. "Ijapa shrank back to his short size." — c2, c3, k1
  3. "He learned not to covet what belongs to others." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the magic last forever?' · 선택지: Yes, No · 정답: No · 힌트: The wind is gentle and temporary.
- i2: quiz, after s5 — 'What did Ijapa wish for at the start?' · 선택지: To be short, To be long like trees, To fly · 정답: To be long like trees · 힌트: He watched the tall trees with envy.
- i3: tap, after s2 — 'Tap Ijapa to feel the magic.' · 대상: Ijapa · 반응: feel-tingle react
- i4: tap, after s6 — 'Tap Ijapa to see him humble.' · 대상: Ijapa · 반응: humble react

## 오디오
- 내레이션: 영국식 영어, gentle storytelling voice
- 효과음: s2 magic wind sound, s3 stretching sound, s6 magic fade sound

## 일러스트 명세
- 배경 (1장): bg-01 open plain with tall trees
- 인물 포즈: Ijapa idle-short, watch-up, wish, feel-tingle, stretching, long-idle, reach-high, pluck, eat, boast, shrink, humble; animals listen, smile
- 핵심 사물: shell normal, shell stretching, shell long; mango on-tree, mango plucked, mango eaten
- 총 파일 수: 17개 (상한 24개)
