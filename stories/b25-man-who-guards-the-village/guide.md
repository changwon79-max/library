# man-who-guards-the-village — The Man Who Guards the Village — 연출 가이드

*교훈: Quiet, unseen work keeps us all safe. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- guard — 외형: 키가 크고 창을 든 남자 · 포즈: idle, watch, shout, smile, tired
- villagers — 외형: 밭일 옷을 입은 마을 사람들 무리 · 포즈: idle, work, shake-head, ask, run, thank, smile-warm
- thieves — 외형: 어두운 옷을 입은 도둑들 · 포즈: creep, flee

## 사물 시트
- lamps — 상태: unlit → lit

## s1 — The guard at the gate
- 배경: bg-01
- 등장: guard idle [0.3, 0.7]; villagers idle [0.7, 0.7]
- 카메라: k1 zoom-in guard 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter guard from left, pose idle
  - c2: enter villagers from right, pose idle
  - c3: pose guard watch
  - c4: pose villagers ask
- 문장 (Int1):
  1. "Long ago, a man stood at the village gate every day." — c1, c2
  2. "He watched the dusty road for danger." — c3, k1
  3. "'Why do you stand there?' the villagers asked." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c4

## s2 — Villagers working in the fields
- 배경: bg-02
- 등장: villagers work [0.3, 0.7]; guard watch [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter villagers from left, pose work
  - c2: enter guard from right, pose watch
  - c3: pose villagers shake-head
  - c4: pose villagers ask
- 문장 (Int1):
  1. "The villagers worked hard in the fields." — c1, k1
  2. "They looked at the man and shook their heads." — c2, c3
  3. "'He does no work at all,' they said." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s3 — The guard watches through the night
- 배경: bg-01
- 등장: guard tired [0.5, 0.65]
- 카메라: k1 focus guard 1.2x 1200ms
- 연출:
  - c1: pose guard watch
  - c2: fx soft rain and wind sound
  - c3: pose guard tired
- 문장 (Int1):
  1. "But the man kept his watch." — c1
  2. "He watched in the sun and in the rain." — c1, c2
  3. "At night, he watched the dark road too." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1
- Int2 연결: 1→c1 · 2→c3, k1

## s4 — Thieves creep towards the village
- 배경: bg-01
- 등장: thieves creep [0.2, 0.7]; guard watch [0.5, 0.65]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: enter thieves from right, pose creep
  - c2: pose guard watch
  - c3: move thieves to [0.5, 0.7], pose creep
- 문장 (Int1):
  1. "One dark night, thieves crept towards the sleeping village." — c1, c2, k1
  2. "Their feet made no sound on the road." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2 · 2→c3, k1

## s5 — The guard raises the alarm
- 배경: bg-01
- 등장: guard shout [0.4, 0.65]; thieves flee [0.6, 0.7]; villagers run [0.3, 0.75]; lamps unlit [0.5, 0.5]
- 카메라: k1 zoom-in guard 1.0x → 1.3x 1500ms; k2 zoom-out villagers 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose guard shout
  - c2: emphasise guard shout
  - c3: react thieves flee
  - c4: pose villagers run
  - c5: pose lamps lit
- 문장 (Int1):
  1. "The guard saw them first and gave a shout." — c1, k1
  2. "'Thieves! Wake up! Wake up!' he called out." — c2
  3. "The villagers lit their lamps and ran outside." — c4, c5, k2
- Starter 연결: 1→c1, c3 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4, c5, k2

## s6 — The villagers thank the guard
- 배경: bg-01
- 등장: guard smile [0.5, 0.65]; villagers thank [0.3, 0.7]; villagers smile-warm [0.7, 0.7]
- 카메라: k1 focus guard 1.1x 1500ms
- 연출:
  - c1: exit thieves to right
  - c2: pose villagers thank
  - c3: pose guard smile
  - c4: pose villagers smile-warm
- 문장 (Int1):
  1. "The thieves ran away into the night." — c1
  2. "The villagers thanked the quiet guard." — c2, c3
  3. "'Your watching kept us safe,' they said with warm smiles." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4 · 4→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will happen on the dark road tonight?' · 선택지: Thieves come, Nothing happens · 정답: Thieves come · 힌트: The guard watches the dark road at night.
- i2: quiz, after s5 — 'What did the guard shout to wake the villagers?' · 선택지: Thieves! Wake up!, Stop right there!, Help me! · 정답: Thieves! Wake up! · 힌트: The guard called out with all his strength.
- i3: tap, after s1 — 'Tap the guard to see him watch.' · 대상: guard · 반응: watch react
- i4: tap, after s6 — 'Tap the villagers to hear them thank the guard.' · 대상: villagers · 반응: thank react

## 오디오
- 내레이션: 영국식 영어, 차분하고 꾸준한 목소리
- 효과음: s3 부드러운 비와 바람 소리, s4 조용한 발소리, s5 외침 소리, s6 안도하는 한숨 소리

## 일러스트 명세
- 배경 (2장): bg-01 village gate; bg-02 wheat fields
- 인물 포즈: guard idle, watch, shout, smile, tired; villagers idle, work, shake-head, ask, run, thank, smile-warm; thieves creep, flee
- 핵심 사물: lamps unlit; lamps lit
- 총 파일 수: 18개 (상한 24개)
