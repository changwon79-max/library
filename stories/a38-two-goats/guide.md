# two-goats — The Two Goats — 연출 가이드

*교훈: Pride and stubbornness lead to ruin. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- goats — 외형: 흰 털의 염소와 갈색 털의 염소 · 포즈: idle, walk, proud, stare, push, fall, swim, shake, ashamed

## 사물 시트
- bridge — 상태: intact → cracking → broken

## s1 — The approach
- 배경: bg-01
- 등장: goats walk [0.1, 0.7]; goats walk [0.9, 0.7]
- 카메라: k1 zoom-in bridge 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter goats from left, pose walk
  - c2: enter goats from right, pose walk
  - c3: pose goats proud
- 문장 (Int1):
  1. "Two goats walked toward a narrow bridge from opposite sides." — c1, c2
  2. "They felt proud and stubborn about crossing first." — c3
  3. "The sun shone brightly above the river." — k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→k1

## s2 — The meeting
- 배경: bg-01
- 등장: goats stare [0.45, 0.5]; goats stare [0.55, 0.5]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: move goats to [0.45, 0.5], pose stare
  - c2: move goats to [0.55, 0.5], pose stare
  - c3: emphasise goats stare
- 문장 (Int1):
  1. "The goats met in the middle of the bridge." — c1, c2
  2. "Each one stared at the other with angry eyes." — c3
  3. "A gentle breeze whispered through the trees." — k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→k1

## s3 — The standoff
- 배경: bg-01
- 등장: goats stare [0.45, 0.5]; goats stare [0.55, 0.5]
- 연출:
  - c1: pose goats stare
  - c2: fx shout Move
  - c3: fx hooves click
- 문장 (Int1):
  1. "Each goat refused to give way to the other." — c1
  2. "They shouted 'Move' but neither listened." — c2
  3. "Their hooves clicked on the wooden planks." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — The push
- 배경: bg-01
- 등장: goats push [0.45, 0.5]; goats push [0.55, 0.5]; bridge cracking [0.5, 0.5]
- 연출:
  - c1: pose goats push
  - c2: pose bridge cracking
  - c3: fx creak
  - c4: fx dust rise
- 문장 (Int1):
  1. "The goats pushed against each other with strong heads." — c1
  2. "The bridge groaned under their weight." — c2, c3
  3. "Dust rose from the cracking boards." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2, c4

## s5 — The fall
- 배경: bg-02
- 등장: goats fall [0.4, 0.6]; goats fall [0.6, 0.6]; bridge broken [0.5, 0.5]
- 연출:
  - c1: pose bridge broken
  - c2: pose goats fall
  - c3: fx splash
- 문장 (Int1):
  1. "The bridge broke and the goats fell into the water." — c1, c2
  2. "Cold water splashed around their legs." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3

## s6 — The lesson
- 배경: bg-03
- 등장: goats swim [0.3, 0.7]; goats swim [0.7, 0.7]
- 연출:
  - c1: pose goats swim
  - c2: pose goats shake
  - c3: pose goats ashamed
- 문장 (Int1):
  1. "The goats swam to the shore and shook their coats." — c1, c2
  2. "They learned that pride and stubbornness lead to ruin." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap a goat to see it look proud.' · 대상: goats · 반응: proud react
- i2: predict, after s3 — 'Will the goats fall into the water?' · 선택지: Yes, No · 정답: Yes · 힌트: The bridge is cracking under their weight.
- i3: tap, after s4 — 'Tap the bridge to see it crack.' · 대상: bridge · 반응: cracking react
- i4: quiz, after s5 — 'Why did the bridge break?' · 선택지: The goats pushed too hard, The wind blew it down, The wood was old · 정답: The goats pushed too hard · 힌트: The goats pushed against each other with strong heads.

## 오디오
- 내레이션: 영국식 영어, 차분하고 명확한 목소리
- 효과음: s3 발굽 소리, s4 다리 삐걱 소리, s5 물보라 소리

## 일러스트 명세
- 배경 (3장): bg-01 narrow bridge over river; bg-02 broken bridge in river; bg-03 grassy river bank
- 인물 포즈: goats idle, walk, proud, stare, push, fall, swim, shake, ashamed
- 핵심 사물: bridge intact; bridge cracking; bridge broken
- 총 파일 수: 15개 (상한 24개)
