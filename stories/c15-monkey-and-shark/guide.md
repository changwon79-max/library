# monkey-and-shark — The Monkey and the Shark — 연출 가이드

*교훈: Choose your friends with care. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- monkey — 외형: 갈색 털을 가진 작은 원숭이 · 포즈: idle, walk, think, point, climb, wave, run
- shark — 외형: 회색 지느러미를 가진 날렵한 상어 · 포즈: idle, swim, watch, demand, approach, circle, sad

## 사물 시트
- 없음

## s1 — First meeting
- 배경: bg-01
- 등장: monkey walk [0.3, 0.7]; shark swim [0.7, 0.6]
- 카메라: k1 zoom-in monkey 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter monkey from left, pose walk
  - c2: enter shark from right, pose swim
  - c3: pose monkey think
  - c4: pose shark watch
  - c5: emphasise monkey idle
- 문장 (Int1):
  1. "The monkey walked along the sandy beach." — c1
  2. "A shark swam close to the shore." — c2, c4
  3. "They looked at each other curiously." — c3, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, c5

## s2 — Playing together
- 배경: bg-01
- 등장: monkey idle [0.4, 0.6]; shark idle [0.6, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose monkey idle
  - c2: pose shark idle
  - c3: fx splash sound
  - c4: react monkey idle
  - c5: react shark idle
- 문장 (Int1):
  1. "The monkey and the shark played together daily." — c1, c2
  2. "They splashed water and shared ripe fruit." — c3, c4, c5
  3. "Laughter echoed across the warm sea." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c4, c5

## s3 — Shark demands treasure
- 배경: bg-01
- 등장: monkey think [0.3, 0.7]; shark demand [0.7, 0.6]
- 카메라: k1 zoom-in shark 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose shark demand
  - c2: pose monkey think
  - c3: emphasise monkey think
- 문장 (Int1):
  1. "One day the shark asked for the monkey's treasure." — c1
  2. "The monkey felt worried but stayed calm." — c2
  3. "He thought of a clever plan quickly." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Monkey points to baobab
- 배경: bg-02
- 등장: monkey point [0.3, 0.5]; shark watch [0.7, 0.6]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose monkey point
  - c2: pose shark watch
  - c3: move shark to [0.5, 0.6], pose approach
- 문장 (Int1):
  1. "The monkey said the treasure sat high in a tree." — c1
  2. "He pointed to a tall baobab nearby." — c1, c2
  3. "The shark nodded and swam closer to watch." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, c3

## s5 — Monkey climbs and escapes
- 배경: bg-02
- 등장: monkey climb [0.3, 0.3]; shark circle [0.7, 0.7]
- 카메라: k1 zoom-out monkey 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose monkey climb
  - c2: pose monkey wave
  - c3: pose shark circle
  - c4: fx splash sound
- 문장 (Int1):
  1. "The monkey climbed the tree fast and safely." — c1
  2. "He reached the top and waved goodbye." — c2
  3. "The shark could not follow him up." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s6 — Monkey returns home
- 배경: bg-01
- 등장: monkey run [0.3, 0.7]; shark sad [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose monkey run
  - c2: pose shark sad
  - c3: pose monkey idle
  - c4: fx quiet relief sound
- 문장 (Int1):
  1. "The monkey ran home across the soft sand." — c1
  2. "He felt happy and safe at last." — c3
  3. "He learned to choose friends with care." — c3, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c3, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the shark stay a true friend?' · 선택지: Yes, No · 정답: No · 힌트: The shark asks for treasure later.
- i2: quiz, after s4 — 'Where did the monkey say his treasure was?' · 선택지: In a cave, High in a baobab tree, Under the sand · 정답: High in a baobab tree · 힌트: The monkey pointed to the massive trunk.
- i3: tap, after s5 — 'Tap the monkey to see him wave.' · 대상: monkey · 반응: wave react
- i4: tap, after s6 — 'Tap the shark to see him swim away.' · 대상: shark · 반응: sad react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s2 물 튀는 소리, s5 물 튀는 소리, s6 조용한 안도 소리

## 일러스트 명세
- 배경 (2장): bg-01 sandy beach at morning; bg-02 towering baobab tree by the sea
- 인물 포즈: monkey idle, walk, think, point, climb, wave, run; shark idle, swim, watch, demand, approach, circle, sad
- 핵심 사물: 없음
- 총 파일 수: 16개 (상한 24개)
