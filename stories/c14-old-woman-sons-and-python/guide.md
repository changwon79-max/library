# old-woman-sons-and-python — The Old Woman, Her Sons and the Python — 연출 가이드

*교훈: When a family works together, even a fearsome foe can be driven away. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- old woman — 외형: 주름진 얼굴과 숄을 두른 노인 · 포즈: idle, point, whisper, cheer, play
- sons — 외형: 세 명의 건장한 젊은이들이 함께 움직임 · 포즈: idle, gather, play, cheer, march
- python — 외형: 비늘이 반짝이는 거대한 비단뱀 · 포즈: coiled, slither, retreat, swim
- villagers — 외형: 초가집 문가에 모인 마을 사람들 · 포즈: watch, cheer
- rooster — 외형: 마을의 수탉 한 마리 · 포즈: idle
- birds — 외형: 나무 위의 작은 새들 · 포즈: idle

## 사물 시트

## s1 — Python appears
- 배경: bg-01
- 등장: python slither [0.2, 0.6]; villagers watch [0.7, 0.5]; rooster idle [0.5, 0.4]
- 카메라: k1 zoom-in python 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter python from left, pose slither
  - c2: enter villagers from right, pose watch
  - c3: enter rooster from top, pose idle
  - c4: pose python coiled
- 문장 (Int1):
  1. "A huge python slithered into the quiet village at dawn." — c1
  2. "The people watched in fear from their huts." — c2
  3. "Morning light revealed its shining scales." — c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c4, k1

## s2 — Old woman sees python
- 배경: bg-02
- 등장: old woman idle [0.3, 0.6]; python coiled [0.7, 0.6]; sons idle [0.5, 0.7]
- 카메라: k1 focus old woman 1.2x 1200ms
- 연출:
  - c1: enter old woman from left, pose idle
  - c2: pose old woman point
  - c3: pose python coiled
  - c4: pose old woman whisper
  - c5: pose old woman cheer
- 문장 (Int1):
  1. "The old woman spotted the snake near the fire." — c1, c2, c3
  2. "She whispered a plan to her sons." — c4
  3. "She felt brave despite the danger." — c5, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c3 · 2→c4 · 3→c5, k1

## s3 — Sons gather to help
- 배경: bg-03
- 등장: sons gather [0.5, 0.6]; old woman idle [0.3, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter sons from left, pose gather
  - c2: pose sons play
  - c3: fx drum beats
  - c4: pose sons march
- 문장 (Int1):
  1. "Her three sons gathered sticks and drums quickly." — c1
  2. "They promised to drive the python away." — c2
  3. "Their hearts beat fast with hope." — c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c4, k1

## s4 — Family makes loud noise
- 배경: bg-01
- 등장: old woman play [0.3, 0.6]; sons play [0.5, 0.6]; python retreat [0.7, 0.6]; villagers cheer [0.5, 0.4]; birds idle [0.8, 0.3]
- 카메라: k1 zoom-out python 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose old woman play
  - c2: pose sons play
  - c3: pose python retreat
  - c4: react villagers cheer
  - c5: pose birds idle
  - c6: fx loud noise
- 문장 (Int1):
  1. "Together they beat drums and shouted loudly." — c1, c2, c6
  2. "The noise echoed across the whole village." — c3, k1
  3. "Even the birds fell silent listening." — c5
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, c6 · 2→c3 · 3→c3, k1
- Int2 연결: 1→c1, c2, c6 · 2→c3, k1 · 3→c5

## s5 — Python goes to river
- 배경: bg-04
- 등장: python slither [0.2, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter python from left, pose slither
  - c2: move python to [0.5, 0.5], pose swim
  - c3: exit python to bottom
  - c4: fx water splash
- 문장 (Int1):
  1. "The python fled toward the wide river bank." — c1, k1
  2. "It slipped into the water and vanished." — c2
  3. "The current carried it far downstream." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4

## s6 — Village celebrates safety
- 배경: bg-01
- 등장: villagers cheer [0.5, 0.5]; old woman cheer [0.3, 0.6]; sons cheer [0.7, 0.6]
- 카메라: k1 focus old woman 1.2x 1500ms
- 연출:
  - c1: enter villagers from left, pose cheer
  - c2: enter old woman from right, pose cheer
  - c3: enter sons from right, pose cheer
  - c4: fx cheering sound
- 문장 (Int1):
  1. "The villagers cheered and shared sweet biscuits." — c1
  2. "Peace returned to the homes at sunset." — c2, k1
  3. "Everyone sang songs of thanks together." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the old woman's plan work?' · 선택지: Yes, No · 정답: Yes · 힌트: She reminds her sons that unity overcomes any beast.
- i2: tap, after s3 — 'Tap the sons to hear the drums.' · 대상: sons · 반응: play react
- i3: tap, after s4 — 'Tap the python to see it retreat.' · 대상: python · 반응: retreat react
- i4: quiz, after s5 — 'Where did the python go?' · 선택지: The river, The forest, The mountain · 정답: The river · 힌트: It plunged into the cool water.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 단호한 목소리
- 효과음: s1 비단뱀 미끄러지는 소리, s3 북소리, s4 큰 소음, s5 물보라 소리, s6 환호 소리

## 일러스트 명세
- 배경 (4장): bg-01 village square; bg-02 communal fire area; bg-03 village path; bg-04 river bank
- 인물 포즈: old woman idle, point, whisper, cheer, play; sons idle, gather, play, cheer, march; python coiled, slither, retreat, swim; villagers watch, cheer; rooster idle; birds idle
- 핵심 사물: 없음
- 총 파일 수: 22개 (상한 24개)
