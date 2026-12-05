# wild-boar-and-fox — The Wild Boar and the Fox — 연출 가이드

*교훈: Prepare for danger before it comes. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wild boar — 외형: large boar with prominent tusks · 포즈: idle, sharpen, look-up, ignore
- fox — 외형: red fox with bushy tail · 포즈: idle, approach, ask, laugh, grin, leave

## 사물 시트
- tusks — 상태: dull → sharp → gleaming

## s1 — The boar sharpens
- 배경: bg-01
- 등장: wild boar idle [0.5, 0.7]
- 카메라: k1 zoom-in wild boar 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wild boar from left, pose idle
  - c2: pose wild boar sharpen
  - c3: fx birdsong
- 문장 (Int1):
  1. "The wild boar sharpened his tusks in the forest clearing." — c1, c2
  2. "He worked quietly while the sun rose." — c2
  3. "Birds sang softly above the trees." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3

## s2 — Fox approaches
- 배경: bg-01
- 등장: wild boar sharpen [0.3, 0.7]; fox approach [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter fox from right, pose approach
  - c2: pose fox ask
  - c3: pose wild boar look-up
  - c4: fx wind whisper
- 문장 (Int1):
  1. "A curious fox approached the boar and asked why." — c1, c2
  2. "The boar looked up and answered calmly." — c3
  3. "The wind whispered through the leaves." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s3 — Boar explains
- 배경: bg-01
- 등장: wild boar look-up [0.3, 0.7]; fox idle [0.7, 0.7]
- 카메라: k1 focus wild boar 1.2x 1200ms
- 연출:
  - c1: pose wild boar idle
  - c2: emphasise wild boar idle
  - c3: fx wind sound
- 문장 (Int1):
  1. "The boar explained he prepared for possible danger." — c1, c2
  2. "He said preparation keeps him safe." — c1
  3. "He felt ready for any trouble." — c2, c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c2, c3

## s4 — Fox laughs
- 배경: bg-01
- 등장: fox laugh [0.7, 0.7]; wild boar ignore [0.3, 0.7]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose fox laugh
  - c2: pose fox grin
  - c3: pose wild boar ignore
- 문장 (Int1):
  1. "The fox laughed and said there was no danger now." — c1
  2. "He teased the boar with a grin." — c2
  3. "The boar ignored the mocking tone." — c3
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Boar replies
- 배경: bg-01
- 등장: wild boar sharpen [0.3, 0.7]; fox idle [0.7, 0.7]
- 카메라: k1 focus tusks 1.3x 1500ms
- 연출:
  - c1: pose wild boar sharpen
  - c2: emphasise tusks gleaming
  - c3: fx sunlight glint
- 문장 (Int1):
  1. "The boar replied that preparation is wise." — c1
  2. "He continued sharpening his strong tusks." — c1, c2
  3. "His tusks shone bright in sunlight." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, c3

## s6 — Fox leaves
- 배경: bg-01
- 등장: wild boar sharpen [0.5, 0.7]; fox leave [0.8, 0.7]
- 카메라: k1 pan left 0.3; k2 zoom-out wild boar 1.3x → 1.0x 2000ms
- 연출:
  - c1: exit fox to right
  - c2: pose wild boar sharpen
  - c3: fx evening ambience
- 문장 (Int1):
  1. "The fox left while the boar kept sharpening." — c1, c2
  2. "The forest stayed quiet and calm." — c2, c3
  3. "Evening fell and stars appeared." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the fox understand the boar's warning?' · 선택지: Yes, No · 정답: No · 힌트: The fox laughs at the boar.
- i2: tap, after s1 — 'Tap the boar to see him sharpen.' · 대상: wild boar · 반응: sharpen react
- i3: tap, after s5 — 'Tap the tusks to see them gleam.' · 대상: tusks · 반응: gleaming react
- i4: quiz, after s6 — 'Why does the boar sharpen his tusks?' · 선택지: For danger, For fun, For show · 정답: For danger · 힌트: He prepares before trouble comes.

## 오디오
- 내레이션: 영국식 영어, calm and steady voice
- 효과음: s1 birdsong, s3 wind, s5 sunlight glint, s6 evening ambience

## 일러스트 명세
- 배경 (1장): bg-01 forest clearing
- 인물 포즈: wild boar idle, sharpen, look-up, ignore; fox idle, approach, ask, laugh, grin, leave
- 핵심 사물: tusks dull; tusks sharp; tusks gleaming
- 총 파일 수: 14개 (상한 24개)
