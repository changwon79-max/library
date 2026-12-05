# mango-tree — The Mango Tree — 연출 가이드

*교훈: Good things take time. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: young girl in simple dress · 포즈: idle, hold-seed, dig, water, clap, measure, pick-fruit, eat, smile
- Jajja — 외형: elderly woman in traditional wrap · 포즈: idle, smile, hold-seed, dig, pick-fruit, eat
- Family — 외형: children and adults of the household · 포즈: watch, eat

## 사물 시트
- mango-seed — 상태: found → planted → sprouting → sapling → fruiting
- soil — 상태: covering

## s1 — The seed discovered
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Jajja idle [0.7, 0.7]
- 카메라: k1 zoom-in mango-seed 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose idle
  - c3: pose Akello hold-seed
  - c4: pose Jajja hold-seed
  - c5: pose Jajja smile
  - c6: emphasise mango-seed found
- 문장 (Int1):
  1. "Akello and Jajja find a mango seed in the yard." — c1, c2
  2. "They smile and hold the small brown seed." — c3, c4, c5
  3. "The seed feels warm in their palms." — c6, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, c5 · 3→c6, k1

## s2 — Planting the seed
- 배경: bg-01
- 등장: Akello dig [0.3, 0.7]; Jajja dig [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move Akello to [0.3, 0.7], pose dig
  - c2: move Jajja to [0.7, 0.7], pose dig
  - c3: pose Jajja hold-seed
  - c4: emphasise mango-seed planted
  - c5: emphasise soil covering
  - c6: pose Akello smile
  - c7: pose Jajja smile
- 문장 (Int1):
  1. "They plant the seed near the big mango tree." — c1, c2, c3
  2. "The soil is soft after the rainy season." — c4, c5, k1
  3. "They cover it gently with loose soil." — c5, c6, c7
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, k1 · 3→c5, c6, c7

## s3 — Watering and waiting
- 배경: bg-01
- 등장: Akello water [0.4, 0.7]; Jajja smile [0.6, 0.7]; Family watch [0.5, 0.5]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Akello to [0.4, 0.7], pose water
  - c2: pose Jajja smile
  - c3: react Family watch
  - c4: emphasise mango-seed planted
  - c5: fx water pouring sound
  - c6: pose Akello idle
- 문장 (Int1):
  1. "Akello waters the seed each morning before school." — c1, c5, k1
  2. "She uses a tin cup from the borehole." — c1, c5
  3. "But no shoot comes yet, and she waits." — c4, c6
- Starter 연결: 1→c1, c5 · 2→c4, c6
- Easy 연결: 1→c1, c5, k1 · 2→c1, c5 · 3→c4, c6
- Int2 연결: 1→c1, c5, k1 · 2→c1, c2, c5 · 3→c3, c4 · 4→c4, c6

## s4 — Shoot appears
- 배경: bg-01
- 등장: Akello clap [0.4, 0.7]; Jajja smile [0.6, 0.7]
- 카메라: k1 focus mango-seed 1.2x 1200ms
- 연출:
  - c1: emphasise mango-seed sprouting
  - c2: pose Akello clap
  - c3: pose Jajja smile
  - c4: fx joyful sound
- 문장 (Int1):
  1. "A tiny green shoot pushes through the dark earth." — c1, k1
  2. "Akello claps her hands with joy." — c2, c4
  3. "'Jajja, my seed is growing!' Akello shouts." — c2, c3
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2, c4
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c2, c3 · 4→c1, c3

## s5 — Tree grows
- 배경: bg-01
- 등장: Akello measure [0.4, 0.7]; Jajja smile [0.6, 0.7]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: emphasise mango-seed sapling
  - c2: move Akello to [0.4, 0.7], pose measure
  - c3: pose Jajja smile
  - c4: fx birds singing
- 문장 (Int1):
  1. "The young tree grows taller through dry and rainy seasons." — c1, k1
  2. "Its leaves become wide and bright green." — c1
  3. "Birds sing near the growing trunk." — c1, c4
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c1, c3, c4

## s6 — Sharing mangoes
- 배경: bg-01
- 등장: Akello pick-fruit [0.3, 0.7]; Jajja pick-fruit [0.7, 0.7]; Family eat [0.5, 0.5]
- 카메라: k1 zoom-out mango-seed 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise mango-seed fruiting
  - c2: pose Akello pick-fruit
  - c3: pose Jajja pick-fruit
  - c4: react Family eat
  - c5: pose Akello eat
  - c6: pose Jajja eat
  - c7: fx laughing sound
- 문장 (Int1):
  1. "Ripe mangoes hang heavy on the branches now." — c1, k1
  2. "Akello and Jajja share the sweet fruit together." — c2, c3, c5
  3. "Everyone laughs while eating the juicy mangoes." — c4, c5, c7
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2, c3, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3, c5 · 3→c4, c5, c7

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the seed sprout soon?' · 선택지: Yes, No · 정답: Yes · 힌트: Jajja says the seed sleeps before it wakes.
- i2: tap, after s4 — 'Tap the shoot to see it grow.' · 대상: mango-seed · 반응: sprouting react
- i3: quiz, after s5 — 'What does Jajja say about waiting?' · 선택지: Good things take time, Seeds grow fast, Water makes it instant · 정답: Good things take time · 힌트: Remember the moral of the story.
- i4: tap, after s6 — 'Tap a mango to share.' · 대상: mango-seed · 반응: fruiting react

## 오디오
- 내레이션: 영국식 영어, warm and patient voice
- 효과음: s3 water pouring sound, s4 joyful sound, s5 birds singing, s6 laughing sound

## 일러스트 명세
- 배경 (1장): bg-01 yard with big mango tree
- 인물 포즈: Akello idle, hold-seed, dig, water, clap, measure, pick-fruit, eat, smile; Jajja idle, smile, hold-seed, dig, pick-fruit, eat; Family watch, eat
- 핵심 사물: mango-seed found; mango-seed planted; mango-seed sprouting; mango-seed sapling; mango-seed fruiting; soil covering
- 총 파일 수: 24개 (상한 24개)
