# guest — The Guest — 연출 가이드

*교훈: Guests are a blessing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, smile, stir, run, wave
- Jajja — 외형: 연로한 여성 · 포즈: idle, speak, smile
- guest — 외형: 연로한 방문객 · 포즈: idle, smile, sit, wave
- driver — 외형: 보다 보다 운전자 · 포즈: idle, wave
- Nono — 외형: 염소 · 포즈: idle, graze
- Simba — 외형: 개 · 포즈: doze

## 사물 시트
- kettle — 상태: cold → boiling → tea
- biscuits — 상태: raw → on-tray → eaten
- boda-boda — 상태: absent → arrived → departed
- walking-stick — 상태: carried → leaned

## s1 — Jajja tells of a visit
- 배경: bg-01
- 등장: Jajja idle [0.3, 0.6]; Akello idle [0.7, 0.65]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Jajja from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: pose Jajja speak
  - c4: pose Akello smile
- 문장 (Int1):
  1. "Jajja told Akello an old friend would visit very soon today." — c1, c3
  2. "Akello smiled brightly and put on her favourite yellow flower dress." — c2, c4, k1
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1, c3 · 2→c2, c4
- Int2 연결: 1→c1, c3 · 2→c2, c4 · 3→c2, c4

## s2 — Akello prepares tea and biscuits
- 배경: bg-01
- 등장: Akello stir [0.5, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Akello stir
  - c2: pose kettle boiling
  - c3: pose Akello idle
  - c4: pose biscuits on-tray
- 문장 (Int1):
  1. "Akello boiled fresh water and added tea leaves with a spoon of sugar." — c1, c2, k1
  2. "She carefully placed groundnut biscuits on a clean wooden tray." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c4

## s3 — Boda boda brings the guest
- 배경: bg-02
- 등장: boda-boda arrived [0.3, 0.6]; driver idle [0.35, 0.55]; guest smile [0.4, 0.5]; Akello run [0.7, 0.65]
- 카메라: k1 pan right 0.3; k2 zoom-in guest 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter boda-boda from right, pose arrived
  - c2: pose driver wave
  - c3: pose guest smile
  - c4: move guest to [0.5, 0.6], pose smile
  - c5: pose walking-stick leaned
  - c6: move Akello to [0.55, 0.6], pose run
  - c7: pose Akello smile
- 문장 (Int1):
  1. "A noisy boda boda arrived and stopped right at the gate." — c1, c2, k1
  2. "The guest stepped down smiling warmly and Akello ran forward eagerly." — c4, c6, k2
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4, c6
- Int2 연결: 1→c1, c2 · 2→c3, c4, c5 · 3→c6, c7

## s4 — Warm welcome
- 배경: bg-03
- 등장: Akello smile [0.3, 0.6]; guest idle [0.7, 0.6]; Jajja idle [0.5, 0.5]
- 카메라: k1 focus guest 1.2x 1200ms
- 연출:
  - c1: pose Akello smile
  - c2: pose guest sit
  - c3: pose guest smile
  - c4: react Jajja smile
- 문장 (Int1):
  1. "Akello welcomed the guest kindly and offered a comfortable seat under the mango tree." — c1, c2
  2. "The guest thanked her sincerely for the warm welcome and kindness." — c3, c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — Tea under the mango tree
- 배경: bg-03
- 등장: Akello smile [0.3, 0.6]; guest sit [0.7, 0.6]; Nono idle [0.2, 0.7]; Simba doze [0.8, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Akello smile
  - c2: pose guest smile
  - c3: pose Nono idle
  - c4: pose Nono graze
  - c5: pose Simba doze
- 문장 (Int1):
  1. "They shared sweet tea and crunchy groundnut biscuits beneath the large mango tree." — c1, c2
  2. "Nono the goat watched quietly from the cool shade nearby." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c4, c5, k1

## s6 — Farewell
- 배경: bg-02
- 등장: guest wave [0.5, 0.6]; Akello wave [0.3, 0.6]; Jajja speak [0.4, 0.5]; driver idle [0.7, 0.6]
- 카메라: k1 zoom-out guest 1.2x → 1.0x 2000ms; k2 pan right 0.3
- 연출:
  - c1: pose guest smile
  - c2: pose Jajja speak
  - c3: move guest to [0.8, 0.6], pose wave
  - c4: exit guest to right
  - c5: exit driver to right
  - c6: pose Akello wave
  - c7: pose Jajja smile
- 문장 (Int1):
  1. "The guest thanked Akello and Jajja gratefully before climbing onto the boda boda." — c1, c3
  2. "Akello waved goodbye happily as the boda boda disappeared down the dusty road." — c4, c6, k1
  3. "Jajja smiled and said, 'Guests are a blessing.'" — c7, c2
- Starter 연결: 1→c1 · 2→c2, c7
- Easy 연결: 1→c1, c3 · 2→c6, k1 · 3→c2, c7
- Int2 연결: 1→c1 · 2→c3, c4, c5 · 3→c6, k1 · 4→c7, c2, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the guest arrive on a boda boda?' · 선택지: Yes, No · 정답: Yes · 힌트: The road is long and dusty.
- i2: tap, after s4 — 'Tap the guest to see him smile.' · 대상: guest · 반응: smile react
- i3: tap, after s5 — 'Tap Nono the goat to watch him graze.' · 대상: Nono · 반응: graze react
- i4: quiz, after s5 — 'What did Akello serve the guest?' · 선택지: Tea and groundnut biscuits, Milk and cake · 정답: Tea and groundnut biscuits · 힌트: She prepared them in the kitchen.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 보다 보다 엔진 소리, s6 보다 보다 떠나는 소리

## 일러스트 명세
- 배경 (3장): bg-01 house interior; bg-02 dusty path and gate; bg-03 yard with mango tree
- 인물 포즈: Akello idle, smile, stir, run, wave; Jajja idle, speak, smile; guest idle, smile, sit, wave; driver idle, wave; Nono idle, graze; Simba doze
- 핵심 사물: kettle boiling; biscuits on-tray; boda-boda arrived; walking-stick leaned
- 총 파일 수: 24개 (상한 24개)