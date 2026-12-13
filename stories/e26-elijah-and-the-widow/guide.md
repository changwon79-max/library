# elijah-and-the-widow — Elijah and the Widow — 연출 가이드

*교훈: God provides, even from almost nothing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- elijah — 외형: 긴 겉옷의 선지자 엘리야 · 포즈: idle, walk, pray, smile
- widow — 외형: 단순한 옷의 과부 · 포즈: idle, gather, sad, smile
- son — 외형: 어린 아들 · 포즈: idle, sleep, smile

## 사물 시트
- flour-jar — 상태: almost-empty → full
- oil-jug — 상태: almost-empty → full
- bread — 상태: baked

## s1 — No rain in the land
- 배경: bg-01
- 등장: elijah walk [0.35, 0.75]; widow idle [0.88, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter elijah from left, pose walk
  - c2: idle elijah walk
  - c3: fx dry wind blowing
  - c4: enter widow from right, pose idle
- 문장 (Int1):
  1. "For a long time, no rain fell on the land." — c1
  2. "The ground was dry, and food was scarce." — c2
  3. "God sent Elijah to a widow in Zarephath." — c3, k1, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s2 — The widow gathers sticks
- 배경: bg-02
- 등장: widow gather [0.5, 0.75]; elijah idle [0.3, 0.75]; bread baked [0.88, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose widow gather
  - c2: enter elijah from left, pose idle
  - c3: fx sticks clicking softly
  - c4: enter bread from fade
- 문장 (Int1):
  1. "At the town gate, a widow was gathering sticks." — c1
  2. "Elijah asked her for water and bread." — c2, c4, k1
  3. "'I have almost nothing left,' she said sadly." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c3

## s3 — A promise from God
- 배경: bg-02
- 등장: elijah idle [0.35, 0.75]; widow sad [0.6, 0.75]; bread baked [0.5, 0.65]; flour-jar almost-empty [0.88, 0.8]; oil-jug almost-empty [0.12, 0.8]
- 카메라: k1 zoom-out elijah 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose elijah idle
  - c2: pose widow sad
  - c3: enter bread from fade
  - c4: enter flour-jar from fade
  - c5: enter oil-jug from fade
- 문장 (Int1):
  1. "'Do not be afraid,' Elijah said gently to her." — c1
  2. "'Make a small loaf for me first.'" — c2
  3. "'God promises your flour and oil will last.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, c5, k1

## s4 — The jar never empties
- 배경: bg-04
- 등장: widow smile [0.45, 0.75]; flour-jar full [0.62, 0.65]; oil-jug full [0.72, 0.65]; bread baked [0.35, 0.65]; elijah idle [0.12, 0.75]
- 카메라: k1 zoom-in flour-jar 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose widow smile
  - c2: emphasise flour-jar full
  - c3: emphasise oil-jug full
  - c4: enter elijah from left, pose idle
- 문장 (Int1):
  1. "The widow did as Elijah had said." — c1, c4
  2. "Every day there was flour in the jar." — c2
  3. "The oil jug never ran dry, just as God promised." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3

## s5 — Her son is very ill
- 배경: bg-04
- 등장: son sleep [0.55, 0.7]; widow sad [0.35, 0.75]; elijah idle [0.75, 0.75]
- 카메라: k1 zoom-in son 1.0x → 1.3x 1800ms
- 연출:
  - c1: idle son sleep
  - c2: pose widow sad
  - c3: enter elijah from right, pose idle
- 문장 (Int1):
  1. "Later, the widow's son became very ill." — c1, k1
  2. "He lay still and did not wake up." — c2
  3. "His mother cried, 'Why has this happened?'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — The boy lives again
- 배경: bg-04
- 등장: elijah pray [0.35, 0.75]; son smile [0.55, 0.7]; widow smile [0.72, 0.75]
- 카메라: k1 zoom-in son 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose elijah pray
  - c2: pose son smile
  - c3: pose widow smile
- 문장 (Int1):
  1. "Elijah carried the boy upstairs and prayed." — c1
  2. "'Lord, let this child live again,' he cried." — c2
  3. "God heard, and the boy opened his eyes." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the widow.' · 대상: widow · 반응: gather react
- i2: predict, after s3 — 'Will the flour run out?' · 선택지: yes, tomorrow / no, God promised · 정답: no, God promised · 힌트: Remember Elijah's words.
- i3: tap, after s4 — 'Tap the flour jar.' · 대상: flour-jar · 반응: full react
- i4: quiz, after s6 — 'What never ran out?' · 선택지: flour and oil / rain and snow · 정답: flour and oil · 힌트: Think about the kitchen.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 마른 바람 소리, s6 기쁜 웃음소리

## 일러스트 명세
- 배경 (3장): bg-01 마른 언덕과 작은 마을; bg-02 작은 집 밖 마당; bg-04 과부의 부엌 안
- 인물 포즈: elijah idle, walk, pray, smile; widow idle, gather, sad, smile; son idle, sleep, smile
- 핵심 사물: flour-jar almost-empty; flour-jar full; oil-jug almost-empty; oil-jug full; bread baked
- 총 파일 수: 19개 (상한 24개)
