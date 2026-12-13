# peter-and-john-heal-a-man — Peter and John Heal a Man — 연출 가이드

*교훈: Jesus' name brings healing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- peter — 외형: 갈색 수염의 남자, 단순한 갈색 옷 · 포즈: idle, walk, speak, smile
- john — 외형: 젊은 남자, 단순한 파란 옷 · 포즈: idle, walk, smile
- beggar — 외형: 낡은 옷을 입은 남자 · 포즈: sit, reach-out, stand, jump, praise
- crowd — 외형: 성전에 온 사람들 · 포즈: idle, amazed, smile

## 사물 시트
- gate — 상태: open

## s1 — Peter and John go to the temple
- 배경: bg-01
- 등장: peter walk [0.35, 0.75]; john walk [0.55, 0.75]; gate open [0.75, 0.6]
- 카메라: k1 zoom-in peter 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter peter from left, pose walk
  - c2: enter john from left, pose walk
  - c3: move peter to [0.45, 0.75], pose idle
  - c4: move john to [0.6, 0.75], pose idle
- 문장 (Int1):
  1. "One afternoon, Peter and John went to the temple." — c1, c2, k1
  2. "It was the time for prayer." — c3, c4
  3. "They walked together towards the temple gate." — c1, c2
- Starter 연결: 1→c1, c2, k1 · 2→c1
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c1

## s2 — A man at the gate
- 배경: bg-01
- 등장: beggar sit [0.5, 0.8]; gate open [0.75, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter beggar from fade, pose sit
  - c2: pose beggar reach-out
  - c3: fx busy sounds at the temple gate
- 문장 (Int1):
  1. "A beggar sat at the temple gate every day." — c1
  2. "He had never been able to walk." — c1, k1
  3. "People carried him there to ask for money." — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## s3 — The man asks for money
- 배경: bg-01
- 등장: beggar reach-out [0.45, 0.8]; peter idle [0.65, 0.75]; john idle [0.8, 0.75]
- 카메라: k1 focus beggar 1.2x 1200ms
- 연출:
  - c1: enter peter from right, pose idle
  - c2: enter john from right, pose idle
  - c3: pose beggar reach-out
  - c4: pose peter speak
- 문장 (Int1):
  1. "The beggar saw Peter and John coming." — c1, c2
  2. "'Please give me some money,' he asked." — c3
  3. "Peter said, 'Look at us.'" — c4, k1
- Starter 연결: 1→c3 · 2→c4
- Easy 연결: 1→c3 · 2→c4
- Int2 연결: 1→c3 · 2→c1, c2 · 3→c4

## s4 — In the name of Jesus
- 배경: bg-01
- 등장: peter speak [0.6, 0.75]; john idle [0.8, 0.75]; beggar sit [0.4, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose peter speak
  - c2: pose beggar reach-out
  - c3: pose john idle
- 문장 (Int1):
  1. "'I have no silver or gold,' said Peter." — c1, k1
  2. "'But I give you what I have.'" — c1
  3. "'In the name of Jesus, walk!'" — c1, c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c1, c2

## s5 — The man jumps up
- 배경: bg-01
- 등장: peter smile [0.55, 0.75]; john smile [0.8, 0.75]; beggar stand [0.4, 0.75]
- 카메라: k1 zoom-in beggar 1.0x → 1.3x 1500ms
- 연출:
  - c1: move peter to [0.5, 0.75], pose smile
  - c2: pose beggar stand
  - c3: pose beggar jump
  - c4: pose beggar praise
- 문장 (Int1):
  1. "Peter took him by the right hand." — c1
  2. "At once, the man's feet became strong." — c2, k1
  3. "He jumped up, walked and praised God." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s6 — Praising God in the temple
- 배경: bg-02
- 등장: beggar praise [0.4, 0.75]; crowd amazed [0.7, 0.75]; peter smile [0.2, 0.75]; john smile [0.85, 0.75]
- 카메라: k1 zoom-out crowd 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter beggar from left, pose jump
  - c2: pose beggar praise
  - c3: pose crowd amazed
  - c4: pose crowd smile
- 문장 (Int1):
  1. "The man went into the temple with them." — c1, c2
  2. "He walked and jumped, praising God happily." — c2
  3. "All the people were amazed at what happened." — c3
- Starter 연결: 1→c3 · 2→c2
- Easy 연결: 1→c2 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the gate.' · 대상: gate · 반응: open react
- i2: predict, after s3 — 'What will Peter give the man?' · 선택지: healing in Jesus' name / silver and gold · 정답: healing in Jesus' name · 힌트: Peter has no money to give.
- i3: tap, after s5 — 'Tap the man.' · 대상: beggar · 반응: jump react
- i4: quiz, after s6 — 'Who made the man strong?' · 선택지: Jesus / Peter alone · 정답: Jesus · 힌트: Peter spoke in Jesus' name.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 성전 문 앞의 부산한 소리, s5 기뻐 뛰는 소리, s6 하나님을 찬양하는 소리

## 일러스트 명세
- 배경 (2장): bg-01 성전의 아름다운 문 앞 빈 장소; bg-02 성전 안뜰 빈 장소
- 인물 포즈: peter idle, walk, speak, smile; john idle, walk, smile; beggar sit, reach-out, stand, jump, praise; crowd idle, amazed, smile
- 핵심 사물: gate open
- 총 파일 수: 18개 (상한 24개)
