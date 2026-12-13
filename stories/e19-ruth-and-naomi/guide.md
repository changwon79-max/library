# ruth-and-naomi — Ruth and Naomi — 연출 가이드

*교훈: Love stays loyal in hard times. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- ruth — 외형: 머리 수건을 쓴 젊은 여자 · 포즈: idle, walk, gather, smile
- naomi — 외형: 흰 머리의 나이 든 여자 · 포즈: idle, sad, smile
- boaz — 외형: 수염 있는 밭 주인 남자 · 포즈: idle, speak, smile
- baby — 외형: 포대기에 싸인 아기 · 포즈: sleep

## 사물 시트
- grain — 상태: standing → gathered
- basket — 상태: empty → full

## s1 — Naomi is sad
- 배경: bg-01
- 등장: naomi sad [0.45, 0.75]; ruth idle [0.65, 0.75]
- 카메라: k1 zoom-in naomi 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose naomi sad
  - c2: idle ruth idle
  - c3: fx quiet wind
- 문장 (Int1):
  1. "Naomi lived in the land of Moab." — c1, c3, k1
  2. "Her husband and both her sons had died." — c1
  3. "She decided to return home to Bethlehem." — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c3, k1 · 2→c1 · 3→c2

## s2 — Ruth will not leave
- 배경: bg-02
- 등장: ruth walk [0.4, 0.75]; naomi sad [0.6, 0.75]
- 카메라: k1 zoom-in ruth 1.0x → 1.3x 1500ms
- 연출:
  - c1: move ruth to [0.5, 0.75], pose walk
  - c2: react naomi idle
- 문장 (Int1):
  1. "Ruth held Naomi and said, 'I will not leave you.'" — c1, k1
  2. "'Where you go, I will go with you.'" — c1
  3. "'Your people will be my people, and your God mine.'" — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s3 — Gathering grain
- 배경: bg-03
- 등장: ruth gather [0.45, 0.78]; grain standing [0.7, 0.8]; basket empty [0.58, 0.88]; naomi idle [0.12, 0.78]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose ruth gather
  - c2: idle grain standing
  - c3: emphasise basket empty
  - c4: enter naomi from left, pose idle
- 문장 (Int1):
  1. "Naomi and Ruth arrived in Bethlehem at harvest time." — c1, k1, c4
  2. "Ruth went to the fields to gather leftover grain." — c1, c2
  3. "She worked hard all day behind the harvest workers." — c1, c3
- Starter 연결: 1→c1, k1 · 2→c1, c2
- Easy 연결: 1→c1, k1, c4 · 2→c1, c2
- Int2 연결: 1→c1, k1, c4 · 2→c1, c2 · 3→c1, c3

## s4 — Boaz is kind
- 배경: bg-03
- 등장: boaz speak [0.6, 0.75]; ruth idle [0.4, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter boaz from right, pose idle
  - c2: pose boaz speak
  - c3: react ruth smile
- 문장 (Int1):
  1. "Boaz owned the field and noticed Ruth working." — c1, k1
  2. "'Stay in my field,' he told her kindly." — c2
  3. "'Drink our water and eat with my workers.'" — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s5 — Plenty of grain
- 배경: bg-04
- 등장: ruth gather [0.35, 0.75]; basket full [0.5, 0.85]; naomi smile [0.65, 0.75]; boaz smile [0.85, 0.75]; grain standing [0.12, 0.8]
- 카메라: k1 zoom-in ruth 1.0x → 1.3x 1800ms
- 연출:
  - c1: emphasise basket full
  - c2: pose naomi smile
  - c3: react boaz smile
  - c4: pose ruth gather
  - c5: enter grain from fade
- 문장 (Int1):
  1. "Boaz made sure Ruth took home plenty of grain." — c1, c4, c5, k1
  2. "Naomi thanked God for his kindness to them." — c2
  3. "Later, Boaz married Ruth, just as Naomi had hoped." — c3
- Starter 연결: 1→c1, c5, k1 · 2→c3
- Easy 연결: 1→c1, c5, k1 · 2→c2, c3
- Int2 연결: 1→c4, c5, k1 · 2→c1 · 3→c3

## s6 — Baby Obed
- 배경: bg-04
- 등장: ruth smile [0.35, 0.75]; boaz idle [0.2, 0.75]; naomi smile [0.6, 0.75]; baby sleep [0.68, 0.68]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter baby from fade, pose sleep
  - c2: pose naomi smile
  - c3: react ruth smile
  - c4: fx soft happy voices
- 문장 (Int1):
  1. "God gave Ruth and Boaz a baby boy." — c1
  2. "They named the baby Obed, and Naomi rejoiced." — c2, c4, k1
  3. "Naomi held him close and thanked God happily." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c4, k1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Who will be kind to Ruth?' · 선택지: Boaz, the field owner / Nobody at all · 정답: Boaz, the field owner · 힌트: Ruth is working in his field.
- i2: tap, after s5 — 'Tap the full basket.' · 대상: basket · 반응: full react
- i3: tap, after s6 — 'Tap baby Obed.' · 대상: baby · 반응: sleep react
- i4: quiz, after s6 — 'What was the baby called?' · 선택지: Obed / David · 정답: Obed · 힌트: Naomi held him happily.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 보리밭 바람 소리, s6 부드러운 기쁜 목소리

## 일러스트 명세
- 배경 (4장): bg-01 낯선 땅의 작은 집 밖; bg-02 마른 언덕을 지나는 길; bg-03 추수철 황금 보리밭; bg-04 작고 따뜻한 집 안
- 인물 포즈: ruth idle, walk, gather, smile; naomi idle, sad, smile; boaz idle, speak, smile; baby sleep
- 핵심 사물: grain standing; grain gathered; basket empty; basket full
- 총 파일 수: 19개 (상한 24개)
