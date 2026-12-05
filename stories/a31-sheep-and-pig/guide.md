# sheep-and-pig — The Sheep and the Pig — 연출 가이드

*교훈: We judge others' troubles lightly when they are not our own. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- sheep — 외형: 흰 양, 부드러운 털 · 포즈: idle, show-wool, puzzled, sad, smile
- pig — 외형: 분홍 돼지, 진흙 묻은 피부 · 포즈: idle, roll-mud, cry, squeal, sad, explain
- farmer — 외형: 밭일하는 농부, 밧줄 든 손 · 포즈: idle, hold-rope, walk, lead

## 사물 시트
- rope — 상태: coiled → held → tied
- mud — 상태: clean → muddy

## s1 — Friends on the farm
- 배경: bg-01
- 등장: sheep idle [0.3, 0.7]; pig idle [0.7, 0.7]
- 카메라: k1 zoom-in sheep 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter sheep from left, pose idle
  - c2: enter pig from right, pose idle
  - c3: move sheep to [0.4, 0.7], pose idle
  - c4: move pig to [0.6, 0.7], pose idle
- 문장 (Int1):
  1. "A sheep and a pig lived together on a sunny farm." — c1, c2, k1
  2. "They were good friends and shared the grass every day." — c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s2 — Wool and mud
- 배경: bg-01
- 등장: sheep show-wool [0.3, 0.7]; pig roll-mud [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose sheep show-wool
  - c2: pose pig roll-mud
  - c3: react pig idle
- 문장 (Int1):
  1. "The sheep showed her soft white wool in the sun." — c1
  2. "The pig rolled happily in the cool brown mud." — c2, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Farmer arrives
- 배경: bg-01
- 등장: farmer hold-rope [0.5, 0.5]; sheep idle [0.3, 0.7]; pig idle [0.7, 0.7]
- 카메라: k1 zoom-in farmer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter farmer from left, pose hold-rope
  - c2: pose farmer walk
  - c3: move farmer to [0.6, 0.6], pose hold-rope
  - c4: react sheep puzzled
  - c5: react pig idle
- 문장 (Int1):
  1. "One morning the farmer came to the pen with a rope." — c1, k1
  2. "He looked at the animals and then walked towards the pig." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## s4 — Pig cries
- 배경: bg-02
- 등장: pig cry [0.4, 0.7]; farmer lead [0.6, 0.7]
- 카메라: k1 zoom-in pig 1.0x → 1.4x 1500ms
- 연출:
  - c1: move pig to [0.5, 0.7], pose cry
  - c2: move farmer to [0.5, 0.7], pose lead
  - c3: react pig squeal
  - c4: fx bird flutter sound
- 문장 (Int1):
  1. "The pig cried loudly as the farmer led him away." — c1, c2
  2. "'Please, please, not me!' he squealed in fear." — c3, c4
- Starter 연결: 1→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3

## s5 — Sheep asks
- 배경: bg-01
- 등장: sheep puzzled [0.3, 0.7]; pig cry [0.7, 0.7]
- 카메라: k1 focus sheep 1.2x 1200ms
- 연출:
  - c1: pose sheep puzzled
  - c2: pose sheep smile
  - c3: react pig cry
- 문장 (Int1):
  1. "The sheep asked the pig why he was crying so much." — c1
  2. "She thought of her own wool, cut each spring." — c1
  3. "'You are only going for a walk,' she said with a smile." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1

## s6 — Pig explains
- 배경: bg-02
- 등장: pig sad [0.4, 0.7]; farmer lead [0.6, 0.7]
- 카메라: k1 zoom-out pig 1.4x → 1.0x 2000ms
- 연출:
  - c1: pose pig sad
  - c2: pose pig explain
  - c3: react farmer lead
- 문장 (Int1):
  1. "'I am not going for a walk,' the pig answered sadly." — c1
  2. "'The farmer wants me for his dinner tonight!'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s7 — Sheep understands
- 배경: bg-01
- 등장: sheep sad [0.5, 0.7]
- 카메라: k1 zoom-in sheep 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sheep sad
  - c2: pose sheep idle
  - c3: fx soft wind sound
- 문장 (Int1):
  1. "The sheep felt sorry, for the pig's trouble was not her own." — c1
  2. "'I did not understand your fear,' she said softly." — c1
  3. "She never judged her friend's tears again." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will happen to the pig?' · 선택지: A walk, Dinner, A bath · 정답: Dinner · 힌트: The farmer has a rope.
- i2: tap, after s2 — 'Tap the pig to see him roll in mud.' · 대상: pig · 반응: roll-mud react
- i3: tap, after s4 — 'Tap the pig to hear him cry.' · 대상: pig · 반응: squeal react
- i4: quiz, after s6 — 'Why does the pig cry?' · 선택지: He is lost, He is hungry, He is for dinner · 정답: He is for dinner · 힌트: The pig says the farmer wants him for dinner.

## 오디오
- 내레이션: 영국식 영어, 부드럽고 차분한 목소리
- 효과음: s3 밧줄 소리, s4 새 날아가는 소리, s7 부드러운 바람 소리

## 일러스트 명세
- 배경 (2장): bg-01 sunny farm pen; bg-02 farm path with gate
- 인물 포즈: sheep idle, show-wool, puzzled, sad, smile; pig idle, roll-mud, cry, squeal, sad, explain; farmer idle, hold-rope, walk, lead
- 핵심 사물: rope coiled; rope held; rope tied; mud clean; mud muddy
- 총 파일 수: 22개 (상한 24개)
