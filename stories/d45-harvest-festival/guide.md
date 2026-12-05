# harvest-festival — The Harvest Festival — 연출 가이드

*교훈: Thank God for the harvest. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: wake, happy, walk, dance, pray
- Opolot — 외형: 소년 · 포즈: run, dance
- Auma — 외형: 소녀 · 포즈: run, dance
- Etop — 외형: 소년 · 포즈: throw
- Nono — 외형: 염소 · 포즈: nibble
- Madam Rose — 외형: 여성 · 포즈: show, speak
- Okello — 외형: 소년 · 포즈: carry, pray
- Apio — 외형: 여성 · 포즈: pack, pray
- Jajja — 외형: 할머니 · 포즈: braid, serve, tell-story
- crowd — 외형: 마을 사람들 · 포즈: clap
## 사물 시트
- hair — 상태: loose → braided
- basket — 상태: packed → carried
- pumpkin — 상태: whole → carried
- stick — 상태: in-hand → thrown → on-ground
- mango-leaves — 상태: on-tree → nibbled
- food-table — 상태: piled → shown

## s1 — Morning at home
- 배경: bg-01
- 등장: Akello wake [0.5, 0.7]; Jajja braid [0.4, 0.6]; Apio pack [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from bottom, pose wake
  - c2: pose Jajja braid
  - c3: pose Apio pack
  - c5: pose Akello happy
- 문장 (Int1):
  1. "Akello woke up early on the morning of the harvest festival." — c1
  2. "She got ready for the festival." — c2, c3
  3. "'Today we will dance and give thanks,' she said." — c5, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c5

## s2 — Walk to festival
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Okello carry [0.3, 0.7]; Etop throw [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move Akello to [0.4, 0.7], pose walk
  - c2: move Okello to [0.5, 0.7], pose carry
  - c3: pose Etop throw
- 문장 (Int1):
  1. "The family walked from home to the festival with baskets of food." — c1, c2, k1
  2. "They passed the borehole and the market on the way." — c1, c2, k1
  3. "Etop played with Simba the dog." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c2, k1 · 2→c1, c2 · 3→c3 · 4→c3

## s3 — Festival ground
- 배경: bg-03
- 등장: Akello happy [0.5, 0.7]; Opolot run [0.2, 0.7]; Auma run [0.8, 0.7]; Madam Rose show [0.5, 0.5]; Nono nibble [0.75, 0.7]
- 카메라: k1 focus Akello 1.2x 1200ms; k2 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Opolot from left, pose run
  - c2: enter Auma from right, pose run
  - c3: pose Madam Rose show
  - c4: react Nono nibble
- 문장 (Int1):
  1. "At the festival ground, Akello saw her friends Opolot and Auma." — c1, c2, k1
  2. "Madam Rose showed the food on a long table." — c3, k2
  3. "Akello saw Nono the goat nibbling fresh mango leaves." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3, k2 · 3→c4
- Int2 연결: 1→c3, k2 · 2→c3 · 3→c3 · 4→c1, c2

## s4 — Dancing under the mango tree
- 배경: bg-03
- 등장: Akello dance [0.5, 0.7]; Opolot dance [0.3, 0.7]; Auma dance [0.7, 0.7]; crowd clap [0.5, 0.4]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Akello dance
  - c2: pose Opolot dance
  - c3: pose Auma dance
  - c4: react crowd clap
  - c6: fx drum music starts
- 문장 (Int1):
  1. "Then the drums began to play a happy song." — c6, c1
  2. "Akello danced with Opolot and Auma under the mango tree." — c1, c2, c3
  3. "Everybody clapped and sang with them." — c4
- Starter 연결: 1→c6 · 2→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c4, c6
- Int2 연결: 1→c6 · 2→c1, c2, c4 · 3→c2, c3 · 4→c4

## s5 — Prayer of thanks
- 배경: bg-03
- 등장: Madam Rose speak [0.5, 0.6]; Akello pray [0.4, 0.7]; Okello pray [0.6, 0.7]; Apio pray [0.3, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Madam Rose speak
  - c2: pose Akello pray
  - c3: pose Okello pray
  - c4: pose Apio pray
  - c5: emphasise Akello pray
  - c6: fx quiet hush
- 문장 (Int1):
  1. "Madam Rose asked the children to give thanks for the harvest." — c1, c6
  2. "Akello closed her eyes and prayed with Okello and Apio." — c2, c3, c4
  3. "'Thank God for the harvest,' she said softly." — c5, k1
- Starter 연결: 1→c2 · 2→c5
- Easy 연결: 1→c1 · 2→c2 · 3→c5, k1
- Int2 연결: 1→c1, c6 · 2→c2, c3, c4 · 3→c5 · 4→c5

## s6 — Evening at home
- 배경: bg-01
- 등장: Akello happy [0.3, 0.7]; Jajja serve [0.5, 0.6]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello happy
  - c2: pose Jajja serve
  - c4: pose Jajja tell-story
  - c6: fx evening crickets
- 문장 (Int1):
  1. "In the evening, the family ate posho under the mango tree." — c1, c2
  2. "Jajja told a story about the first harvest long ago." — c4, k1
  3. "Akello smiled at Jajja and fell asleep." — c1, c6
- Starter 연결: 1→c1, c2 · 2→c4, k1
- Easy 연결: 1→c1, c2 · 2→c4, k1 · 3→c1
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c4, k1 · 4→c1, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello dance at the festival?' · 선택지: Yes, No · 정답: Yes · 힌트: She loves to dance with her friends.
- i2: tap, after s4 — 'Tap Akello to see her dance.' · 대상: Akello · 반응: dance react
- i3: quiz, after s5 — 'What did Akello say in her prayer?' · 선택지: 'Thank God for the harvest.', 'Please give me more food.', 'Help me dance better.' · 정답: 'Thank God for the harvest.' · 힌트: She prayed with her family.
- i4: tap, after s6 — 'Tap Jajja to hear the story.' · 대상: Jajja · 반응: tell-story react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s4 드럼 소리, s6 저녁 귀뚜라미 소리

## 일러스트 명세
- 배경 (3장): bg-01 Akello's home with mango tree; bg-02 dusty village road; bg-03 festival ground with lanterns and a mango tree
- 인물 포즈: Akello wake, happy, walk, dance, pray; Opolot run, dance; Auma run, dance; Etop throw; Nono nibble; Madam Rose show, speak; Okello carry, pray; Apio pack, pray; Jajja braid, serve, tell-story; crowd clap
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)