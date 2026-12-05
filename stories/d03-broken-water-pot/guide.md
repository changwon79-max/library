# broken-water-pot — The Broken Water Pot — 연출 가이드

*교훈: A mistake is smaller when you say sorry. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, carry-pot, trip-fall, hide-pieces, walk-empty, look-down, confess-truth, happy-smile
- Apio — 외형: 어머니 · 포즈: idle, warm-smile, hand-pot, look-worried, ask-question, hug-daughter, happy-smile

## 사물 시트
- clay-pot — 상태: whole → broken → gathered
- mango — 상태: whole → shared

## s1 — Apio asks for water
- 배경: bg-01
- 등장: Apio idle [0.3, 0.6]; Akello idle [0.7, 0.6]
- 카메라: k1 zoom-in clay-pot 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Apio from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: pose Apio warm-smile
  - c4: enter clay-pot from top, pose whole
  - c5: move clay-pot to [0.5, 0.6], pose whole
  - c6: pose Akello carry-pot
- 문장 (Int1):
  1. "One sunny morning, Apio asked Akello to fetch water from the borehole." — c1, c2, c3
  2. "Akello picked up the big clay pot." — c4, c5, c6
  3. "'Please be careful,' Apio said with a smile." — c3
- Starter 연결: 1→c1, c2 · 2→c4, c5, c6
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c3, c4, c5 · 3→c3, k1 · 4→c6

## s2 — Pot breaks on path
- 배경: bg-02
- 등장: Akello carry-pot [0.2, 0.6]; clay-pot whole [0.2, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose carry-pot
  - c2: move Akello to [0.5, 0.6], pose carry-pot
  - c3: pose Akello trip-fall
  - c4: move clay-pot to [0.5, 0.7], pose broken
  - c5: fx crash sound
  - c6: pose Akello look-down
- 문장 (Int1):
  1. "On the way home, Akello tripped on a stone." — c1, c2, c3
  2. "The clay pot fell and broke into many pieces." — c4, c5
  3. "'Oh no!' cried Akello." — c6
- Starter 연결: 1→c1, c3 · 2→c4, c6
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5 · 4→c6

## s3 — Hiding the pieces
- 배경: bg-03
- 등장: Akello hide-pieces [0.7, 0.6]; clay-pot broken [0.7, 0.6]
- 카메라: k1 zoom-in clay-pot 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from right, pose hide-pieces
  - c2: enter clay-pot from top, pose broken
  - c3: move clay-pot to [0.3, 0.6], pose broken
  - c4: pose Akello hide-pieces
  - c5: pose Akello walk-empty
  - c6: move Akello to [0.8, 0.6], pose walk-empty
- 문장 (Int1):
  1. "Akello was scared, so she hid the pieces behind the mango tree." — c1, c3, k1
  2. "'Maybe Apio will not see it,' she whispered." — c4
  3. "Then she walked home with empty hands." — c5, c6
- Starter 연결: 1→c1, c4
- Easy 연결: 1→c1, c3, k1 · 2→c4 · 3→c5, c6
- Int2 연결: 1→c1, c3, c4 · 2→c4 · 3→c5, c6

## s4 — Apio searches for pot
- 배경: bg-01
- 등장: Apio look-worried [0.3, 0.6]; Akello look-down [0.7, 0.6]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: enter Apio from left, pose look-worried
  - c2: enter Akello from right, pose look-down
  - c3: pose Apio ask-question
  - c4: fx soft footsteps
- 문장 (Int1):
  1. "In the yard, Apio looked for her clay water pot." — c1, k1
  2. "'Akello, where is my pot?' she asked." — c3
  3. "Akello looked down and said nothing." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2 · 4→c4

## s5 — Akello tells the truth
- 배경: bg-01
- 등장: Akello confess-truth [0.4, 0.6]; Apio idle [0.6, 0.6]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: pose Akello confess-truth
  - c2: pose Apio idle
  - c3: pose Apio warm-smile
- 문장 (Int1):
  1. "Akello's heart beat fast, but she told the truth." — c1
  2. "'Apio, I broke your pot and hid the pieces,' she said." — c1
  3. "'I am very sorry.'" — c1, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c3

## s6 — Forgiveness and mango
- 배경: bg-01
- 등장: Apio hug-daughter [0.4, 0.6]; Akello happy-smile [0.6, 0.6]; mango whole [0.5, 0.5]
- 카메라: k1 zoom-out mango 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Apio hug-daughter
  - c2: pose Akello happy-smile
  - c3: enter mango from top, pose whole
  - c4: move mango to [0.5, 0.5], pose shared
  - c5: fx happy chime
- 문장 (Int1):
  1. "'Thank you for telling the truth,' Apio said, hugging her." — c1, c2
  2. "They shared a sweet mango together, and Akello felt happy again." — c3, c4, c5
  3. "A mistake is smaller when you say sorry." — c2, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4, c5 · 3→c2, k1
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c2, c5 · 4→c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Akello do with the broken pot?' · 선택지: Hide the pieces, Tell her mother, Leave them on the path · 정답: Hide the pieces · 힌트: She is scared.
- i2: quiz, after s4 — 'How did Akello answer when Apio asked about the pot?' · 선택지: She told the truth, She said nothing, She ran away · 정답: She said nothing · 힌트: Look at the last sentence of the scene.
- i3: tap, after s1 — 'Tap Akello to see her carry the pot.' · 대상: Akello · 반응: carry-pot react
- i4: tap, after s6 — 'Tap the mango to share it.' · 대상: mango · 반응: shared react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s2 pot crash sound, s3 whisper wind, s6 happy chime

## 일러스트 명세
- 배경 (3장): bg-01 village home yard; bg-02 dusty path; bg-03 mango tree
- 인물 포즈: Akello idle, carry-pot, trip-fall, hide-pieces, walk-empty, look-down, confess-truth, happy-smile; Apio idle, warm-smile, hand-pot, look-worried, ask-question, hug-daughter, happy-smile
- 핵심 사물: clay-pot whole; clay-pot broken; clay-pot gathered; mango whole; mango shared
- 총 파일 수: 23개 (상한 24개)
