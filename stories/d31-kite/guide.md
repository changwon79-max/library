# kite — The Kite — 연출 가이드

*교훈: If it breaks, build it better. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, sit, look-up, fold-paper, hold-string, run, shout-happy
- Opolot — 외형: 어린 소년 · 포즈: idle, sit, look-up, tie-sticks, hold-string, run
- Jajja — 외형: 할머니 · 포즈: idle
- Auma — 외형: 소녀 · 포즈: idle, clap, cheer
- Etop — 외형: 소년 · 포즈: idle, clap, cheer

## 사물 시트
- kite — 상태: absent → frame → covered → tailed → flying
- string — 상태: whole → snapped
- sticks — 상태: separate → frame
- paper — 상태: flat → folded → covering
- tail — 상태: absent → made

## s1 — The kite idea
- 배경: bg-01
- 등장: Akello sit [0.3, 0.7]; Opolot sit [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose sit
  - c2: enter Opolot from right, pose sit
  - c3: pose Akello look-up
  - c4: pose Opolot look-up
  - c5: pose Akello idle
  - c6: fx wind rustling leaves
- 문장 (Int1):
  1. "One windy afternoon, Akello and Opolot sat under the big mango tree." — c1, c2
  2. "'The wind is strong today,' said Opolot." — c4, c6
  3. "'Let us make a kite!' said Akello." — c3, c5
- Starter 연결: 1→c1 · 2→c6
- Easy 연결: 1→c1, c2 · 2→c6
- Int2 연결: 1→c1, c2 · 2→c3, c6 · 3→c4 · 4→c5

## s2 — Building the kite
- 배경: bg-01
- 등장: Akello fold-paper [0.4, 0.6]; Opolot tie-sticks [0.6, 0.6]; kite frame [0.5, 0.5]
- 카메라: k1 zoom-in kite 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello fold-paper
  - c2: pose Opolot tie-sticks
  - c3: enter kite from fade, pose frame
  - c4: pose kite covered
  - c5: pose Akello hold-string
  - c6: pose tail made
  - c7: fx paper rustling
- 문장 (Int1):
  1. "The friends gathered thin sticks, brown paper and long string." — c1, c2, c3
  2. "Akello folded the paper while Opolot tied the sticks." — c1, c2, c4
  3. "'Now we need a tail,' said Akello, laughing." — c5, c6
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c2
- Int2 연결: 1→c1, c2, c3 · 2→c2, c1, c4 · 3→c5, c6

## s3 — The kite flies
- 배경: bg-02
- 등장: Akello run [0.3, 0.7]; Opolot run [0.5, 0.7]; kite flying [0.5, 0.3]
- 카메라: k1 pan right 0.3; k2 zoom-in kite 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Akello to [0.4, 0.7], pose run
  - c2: move Opolot to [0.6, 0.7], pose run
  - c3: move kite to [0.5, 0.2], pose flying
  - c4: pose Akello shout-happy
  - c5: pose Opolot hold-string
  - c6: fx wind whoosh
- 문장 (Int1):
  1. "They ran through the garden of cassava and groundnuts." — c1, c2, k1
  2. "The kite rose up over the green crops." — c3, k2
  3. "'Watch it fly!' shouted Akello happily." — c4, c5
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, k2 · 3→c4, c5

## s4 — The kite flies away
- 배경: bg-02
- 등장: Akello hold-string [0.3, 0.7]; Opolot hold-string [0.5, 0.7]; kite flying [0.7, 0.3]
- 카메라: k1 zoom-in kite 1.0x → 1.3x 1500ms
- 연출:
  - c1: fx wind howl
  - c2: pose string snapped
  - c3: move kite to [0.9, 0.1], pose flying
  - c4: pose Akello look-up
  - c5: pose Opolot look-up
- 문장 (Int1):
  1. "Suddenly a strong wind snapped the thin string." — c1, c2
  2. "The kite sailed away over the tall trees." — c3, k1
  3. "'Oh no, our kite is gone!' cried Akello." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c2, c3
- Easy 연결: 1→c1, c2 · 2→c2, c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4 · 4→c4, c5

## s5 — Building again
- 배경: bg-01
- 등장: Akello sit [0.3, 0.7]; Opolot sit [0.6, 0.7]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: pose Akello sit
  - c2: pose Opolot sit
  - c3: pose Opolot idle
  - c4: pose Akello look-up
  - c5: pose Opolot look-up
- 문장 (Int1):
  1. "Akello sat down and felt very sad." — c1, k1
  2. "'Do not cry,' said Opolot kindly." — c2, c3
  3. "'We can build a better one.'" — c4, c5
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c4, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5

## s6 — The better kite flies
- 배경: bg-01
- 등장: Akello fold-paper [0.3, 0.6]; Opolot tie-sticks [0.5, 0.6]; Auma idle [0.7, 0.5]; Etop idle [0.2, 0.5]
- 카메라: k1 zoom-in kite 1.0x → 1.3x 1500ms; k2 pan up 0.3
- 연출:
  - c1: emphasise Akello fold-paper
  - c2: emphasise Opolot tie-sticks
  - c3: pose Akello hold-string
  - c4: pose Opolot hold-string
  - c5: pose Akello shout-happy
  - c6: react Auma cheer
  - c7: react Etop cheer
  - c8: fx cheering sound
- 문장 (Int1):
  1. "The friends built a new kite with strong string and a longer tail." — c1, c2
  2. "It flew high and steady in the blue sky." — c3, c4, k1
  3. "'If it breaks, build it better,' said Akello, smiling." — c5, k2
- Starter 연결: 1→c1, c2 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5, k2 · 4→c6, c7, c8

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'Will Akello and Opolot build a new kite?' · 선택지: Yes, No · 정답: Yes · 힌트: Opolot says they can build it better.
- i2: tap, after s3 — 'Tap Akello to hear her cheer.' · 대상: Akello · 반응: shout-happy react
- i3: tap, after s6 — 'Tap Auma to see her cheer.' · 대상: Auma · 반응: cheer react
- i4: quiz, after s6 — 'What is the moral of the story?' · 선택지: If it breaks, build it better, Never give up, Fly high · 정답: If it breaks, build it better · 힌트: Akello says it when the kite flies.

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s4 string snap sound, s6 cheering sound

## 일러스트 명세
- 배경 (2장): bg-01 yard with mango tree; bg-02 garden with cassava and groundnuts
- 인물 포즈: Akello idle, sit, look-up, fold-paper, hold-string, run, shout-happy; Opolot idle, sit, look-up, tie-sticks, hold-string, run; Jajja idle; Auma idle, clap, cheer; Etop idle, clap, cheer
- 핵심 사물: kite flying; string snapped
- 총 파일 수: 24개 (상한 24개)
