# eagle-and-jackdaw — The Eagle and the Jackdaw — 연출 가이드

*교훈: Do not copy those stronger than you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- eagle — 외형: 금빛 깃털을 가진 큰 독수리 · 포즈: soar, swoop, carry, proud
- jackdaw — 외형: 작은 회색 갈까마귀 · 포즈: watch, fluff, swoop, tangled, sad, happy
- lamb — 외형: 작고 하얀 어린 양 · 포즈: idle, carried
- ram — 외형: 두껍고 곱슬곱슬한 털을 가진 큰 숫양 · 포즈: idle, stare
- shepherd — 외형: 친절한 목동 · 포즈: find, laugh, carry
- children — 외형: 목동의 아이들 · 포즈: play

## 사물 시트
- wool — 상태: clean → tangled → free

## s1 — The eagle soars
- 배경: bg-01
- 등장: eagle soar [0.5, 0.3]
- 카메라: k1 zoom-in eagle 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter eagle from top, pose soar
  - c2: pose eagle soar
- 문장 (Int1):
  1. "One bright morning a big eagle flew over a green meadow." — c1, k1
  2. "His wide wings were strong and the sun shone on them." — c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — The eagle catches a lamb
- 배경: bg-01
- 등장: eagle swoop [0.5, 0.5]; lamb idle [0.5, 0.7]
- 카메라: k1 pan down 0.4
- 연출:
  - c1: pose eagle swoop
  - c2: move eagle to [0.5, 0.7], pose carry
  - c3: pose lamb carried
  - c4: pose eagle proud
- 문장 (Int1):
  1. "The eagle swooped down and caught a little lamb." — c1, c2, k1
  2. "'I am the strongest bird in the sky,' he said." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s3 — The jackdaw watches
- 배경: bg-02
- 등장: jackdaw watch [0.3, 0.4]; eagle soar [0.7, 0.3]
- 카메라: k1 focus jackdaw 1.2x 1200ms
- 연출:
  - c1: enter jackdaw from left, pose watch
  - c2: pose jackdaw fluff
  - c3: enter eagle from top, pose soar
- 문장 (Int1):
  1. "A small jackdaw watched from a tree." — c1, k1
  2. "'I want to copy the eagle,' he said." — c1, c2
  3. "He fluffed up his little grey feathers." — c2
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c2

## s4 — The jackdaw gets tangled
- 배경: bg-01
- 등장: jackdaw swoop [0.5, 0.5]; ram idle [0.5, 0.7]; wool clean [0.5, 0.7]
- 카메라: k1 zoom-in jackdaw 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose jackdaw swoop
  - c2: move jackdaw to [0.5, 0.7], pose tangled
  - c3: pose wool tangled
  - c4: pose ram stare
  - c5: fx flapping wings sound
- 문장 (Int1):
  1. "The jackdaw flew down and attacked a big ram." — c1, k1
  2. "His claws got tangled in the thick wool." — c2, c3, c5
  3. "'Let me go!' he cried." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c2, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3, c5 · 3→c2, c4

## s5 — The shepherd rescues
- 배경: bg-01
- 등장: shepherd find [0.5, 0.5]; jackdaw tangled [0.5, 0.6]; wool tangled [0.5, 0.6]; ram idle [0.6, 0.7]
- 카메라: k1 focus shepherd 1.2x 1200ms
- 연출:
  - c1: enter shepherd from left, pose find
  - c2: pose shepherd laugh
  - c3: pose wool free
  - c4: pose jackdaw sad
  - c5: move shepherd to [0.3, 0.5], pose carry
  - c6: move jackdaw to [0.3, 0.5], pose sad
- 문장 (Int1):
  1. "The kind shepherd found the trapped jackdaw." — c1, k1
  2. "He took the little bird away in his strong hands." — c2, c3, c4
  3. "'You are not an eagle,' he said." — c5, c6
- Starter 연결: 1→c1 · 2→c5, c6
- Easy 연결: 1→c1 · 2→c5, c6
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4 · 3→c5, c6

## s6 — The jackdaw learns
- 배경: bg-03
- 등장: jackdaw sad [0.4, 0.6]; children play [0.6, 0.6]; shepherd carry [0.5, 0.5]
- 연출:
  - c1: pose jackdaw sad
  - c2: react children play
  - c3: pose jackdaw happy
- 문장 (Int1):
  1. "The shepherd's children played happily with the sad little jackdaw all afternoon." — c1, c2
  2. "'I was silly to copy the eagle,' he said sadly." — c1, c3
  3. "'I must be myself.'" — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c2 · 2→c1 · 3→c1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the jackdaw catch a lamb like the eagle?' · 선택지: Yes, No · 정답: No · 힌트: The jackdaw is much smaller than the eagle.
- i2: quiz, after s2 — 'What did the eagle catch?' · 선택지: A lamb, A rabbit, A fish · 정답: A lamb · 힌트: The eagle swooped down to the flock.
- i3: tap, after s4 — 'Tap the jackdaw to see him struggle.' · 대상: jackdaw · 반응: tangled react
- i4: tap, after s6 — 'Tap the jackdaw to hear his lesson.' · 대상: jackdaw · 반응: sad react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 독수리 급강하 소리, s4 날갯짓 소리, s5 털 푸는 소리, s6 아이들 웃음소리

## 일러스트 명세
- 배경 (3장): bg-01 green meadow; bg-02 old oak tree branch; bg-03 shepherd's garden
- 인물 포즈: eagle soar, swoop, carry, proud; jackdaw watch, fluff, swoop, tangled, sad, happy; lamb idle, carried; ram idle, stare; shepherd find, laugh, carry; children play
- 핵심 사물: wool clean; wool tangled; wool free
- 총 파일 수: 24개 (상한 24개)
