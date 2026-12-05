# boda-boda-ride — The Boda Boda Ride — 연출 가이드

*교훈: Safety first, even when you are in a hurry. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀, 노란 꽃무늬 드레스 · 포즈: wake, wear-dress, idle, climb, hold-tight, happy, hug
- Okello — 외형: 아버지 · 포즈: call, give-helmet, drive, shout, idle
- Apio — 외형: 어머니, 시장 노점상 · 포즈: wave, smile, idle
- Nono — 외형: 염소 · 포즈: sleep
- Simba — 외형: 개 · 포즈: sleep

## 사물 시트
- helmet — 상태: in-hand → worn
- boda-boda — 상태: stopped → moving

## s1 — Morning wake-up
- 배경: bg-01
- 등장: Akello wake [0.3, 0.7]; Nono sleep [0.2, 0.8]; Simba sleep [0.6, 0.8]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from bottom, pose wake
  - c2: pose Akello wear-dress
  - c3: idle Nono sleep
  - c4: idle Simba sleep
- 문장 (Int1):
  1. "Akello woke up early in the mud-brick house under the mango tree." — c1
  2. "Her goat Nono and her dog Simba slept in the yard." — c3, c4
  3. "She wore her favourite yellow flower dress." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1

## s2 — Market day call
- 배경: bg-01
- 등장: Okello call [0.3, 0.6]; Akello idle [0.5, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Okello from left, pose call
  - c2: idle Akello idle
- 문장 (Int1):
  1. "'Wake up, Akello!' her father Okello called." — c1
  2. "'It is market day, and we must hurry to Soroti!'" — c1, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## s3 — Helmet safety
- 배경: bg-01
- 등장: Okello give-helmet [0.4, 0.6]; Akello idle [0.5, 0.7]; boda-boda stopped [0.7, 0.7]
- 카메라: k1 zoom-in helmet 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter boda-boda from right, pose stopped
  - c2: pose Okello give-helmet
  - c3: idle Akello idle
  - c4: pose helmet in-hand
  - c5: pose helmet worn
- 문장 (Int1):
  1. "A boda boda stopped at the gate." — c1
  2. "Okello gave Akello a big helmet." — c2, c4, c5
  3. "'Safety first,' he said with a smile." — c2, c5, k1
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1 · 2→c2, c5
- Int2 연결: 1→c1 · 2→c2, c4, c5 · 3→c2, k1

## s4 — Climbing on
- 배경: bg-01
- 등장: Akello climb [0.4, 0.7]; Okello drive [0.5, 0.6]; boda-boda stopped [0.5, 0.7]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 1500ms
- 연출:
  - c1: pose Akello climb
  - c2: pose Okello drive
  - c3: pose Okello shout
  - c4: pose Akello hold-tight
- 문장 (Int1):
  1. "Akello climbed on behind her father." — c1, c2
  2. "'Hold on tight!' Okello shouted." — c3, c4
  3. "She held his shirt with both hands." — c4
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2, c4 · 2→c3, c4

## s5 — Ride to market
- 배경: bg-02
- 등장: Akello hold-tight [0.4, 0.6]; Okello drive [0.5, 0.6]; boda-boda moving [0.5, 0.6]; Apio wave [0.7, 0.5]
- 카메라: k1 pan right 0.4; k2 zoom-in Apio 1.0x → 1.3x 1500ms
- 연출:
  - c1: move boda-boda to [0.8, 0.6], pose moving
  - c2: idle Akello hold-tight
  - c3: idle Okello drive
  - c4: enter Apio from right, pose wave
- 문장 (Int1):
  1. "The boda boda zoomed along the dusty road." — c1, k1
  2. "In Soroti, her mother Apio waved from the market." — c4, k2
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1, k1 · 2→c1, k1 · 3→c2 · 4→c4, k2

## s6 — Safe arrival
- 배경: bg-03
- 등장: Akello happy [0.4, 0.6]; Apio smile [0.6, 0.6]; boda-boda stopped [0.5, 0.7]; Okello idle [0.5, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: move boda-boda to [0.5, 0.7], pose stopped
  - c2: pose Akello happy
  - c3: pose Apio smile
  - c4: react Akello hug
  - c5: idle Okello idle
- 문장 (Int1):
  1. "Akello arrived safely and hugged Apio." — c1, c2, c4
  2. "'The helmet kept me safe,' she said happily." — c2, k1
  3. "'Safety first, even when you are in a hurry,' she remembered." — c2, c3
- Starter 연결: 1→c2 · 2→c2
- Easy 연결: 1→c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c2, c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello arrive safely in Soroti?' · 선택지: Yes, No · 정답: Yes · 힌트: She wears a helmet and holds on tight.
- i2: tap, after s3 — 'Tap the helmet to see it fastened.' · 대상: helmet · 반응: worn react
- i3: tap, after s5 — 'Tap Apio to see her smile.' · 대상: Apio · 반응: smile react
- i4: quiz, after s6 — 'What did Okello say when he gave Akello the helmet?' · 선택지: 'Safety first', 'Ride fast', 'Have fun' · 정답: 'Safety first' · 힌트: He said it with a smile in scene three.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s3 오토바이 엔진 소리, s5 바람 소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 mud-brick home yard with mango tree; bg-02 dusty road through cassava and groundnut gardens; bg-03 Soroti market stall area
- 인물 포즈: Akello wake, wear-dress, idle, climb, hold-tight, happy, hug; Okello call, give-helmet, drive, shout, idle; Apio wave, smile, idle; Nono sleep; Simba sleep
- 핵심 사물: helmet in-hand; helmet worn; boda-boda stopped; boda-boda moving
- 총 파일 수: 24개 (상한 24개)
