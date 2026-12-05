# fox-and-goat — The Fox and the Goat — 연출 가이드

*교훈: Look before you leap. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: red fox with bushy tail · 포즈: idle, walk, look-down, fall, trick, climb, run
- goat — 외형: white goat with curved horns · 포즈: idle, walk, look-down, jump, trapped, regret

## 사물 시트
- 없음

## s1 — The fox finds the well
- 배경: bg-01
- 등장: fox idle [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter fox from left, pose idle
  - c2: pose fox walk
  - c3: move fox to [0.5, 0.6], pose look-down
  - c4: pose fox look-down
- 문장 (Int1):
  1. "A fox walked through the forest and found a deep well." — c1, c2
  2. "He felt thirsty and looked down into the dark water." — c3
  3. "He peered over the rim and wondered how deep it was." — c4, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, k1

## s2 — The fox falls in
- 배경: bg-02
- 등장: fox fall [0.5, 0.8]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fox from top, pose fall
  - c2: move fox to [0.5, 0.8], pose fall
  - c3: fx splash sound
- 문장 (Int1):
  1. "The fox slipped on the edge and fell into the well." — c1, c2, k1
  2. "He could not climb out and felt very sad." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s3 — The goat arrives
- 배경: bg-01
- 등장: goat idle [0.8, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter goat from right, pose idle
  - c2: pose goat walk
  - c3: move goat to [0.5, 0.6], pose look-down
  - c4: pose goat look-down
- 문장 (Int1):
  1. "A goat came near the well and heard a voice." — c1, c2
  2. "'Hello, Fox,' she said. 'What are you doing down there?'" — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c4

## s4 — The fox tricks the goat
- 배경: bg-01
- 등장: goat look-down [0.5, 0.6]; fox look-down [0.5, 0.4]
- 카메라: k1 focus fox 1.2x 1200ms; k2 focus goat 1.2x 1200ms
- 연출:
  - c1: pose fox trick
  - c2: emphasise fox trick
  - c3: react goat look-down
- 문장 (Int1):
  1. "'The water is sweet and cool,' said the fox with a smile." — c1, c2, k1
  2. "He used a trick to make the goat jump." — c3, k2
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, k2

## s5 — The goat jumps in
- 배경: bg-02
- 등장: fox idle [0.5, 0.8]; goat jump [0.5, 0.7]
- 카메라: k1 zoom-out goat 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter goat from top, pose jump
  - c2: move goat to [0.5, 0.7], pose jump
  - c3: fx soft thud sound
  - c4: pose fox climb
  - c5: move fox to [0.5, 0.3], pose climb
  - c6: exit fox to top
- 문장 (Int1):
  1. "The goat leapt into the well and landed beside the fox." — c1, c2, c3
  2. "The fox climbed onto the goat's back to escape." — c4, c5, c6
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5, c6

## s6 — The fox escapes
- 배경: bg-01
- 등장: fox run [0.3, 0.7]; goat trapped [0.5, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter fox from left, pose run
  - c2: move fox to [0.8, 0.7], pose run
  - c3: exit fox to right
  - c4: pose goat trapped
  - c5: emphasise goat regret
- 문장 (Int1):
  1. "The fox ran away and left the goat alone." — c1, c2, c3
  2. "The goat stayed in the well, feeling sad and full of regret." — c4, c5
- Starter 연결: 1→c1, c2, c3 · 2→c4, c5
- Easy 연결: 1→c1, c2, k1 · 2→c4, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the goat help the fox?' · 선택지: Yes, No · 정답: Yes · 힌트: The goat is thirsty too.
- i2: tap, after s3 — 'Tap the goat to see her look down.' · 대상: goat · 반응: look-down react
- i3: tap, after s5 — 'Tap the fox to see him climb.' · 대상: fox · 반응: climb react
- i4: quiz, after s6 — 'What lesson did the goat learn?' · 선택지: Look before you leap, Run fast, Drink water · 정답: Look before you leap · 힌트: The moral of the story.

## 오디오
- 내레이션: 영국식 영어, clear and steady voice
- 효과음: s2 splash sound, s5 soft thud sound

## 일러스트 명세
- 배경 (2장): bg-01 woods with well exterior; bg-02 inside well
- 인물 포즈: fox idle, walk, look-down, fall, trick, climb, run; goat idle, walk, look-down, jump, trapped, regret
- 핵심 사물: 없음
- 총 파일 수: 15개 (상한 24개)
