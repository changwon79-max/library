# house-on-the-rock — The House on the Rock — 연출 가이드

*교훈: Build your life on Jesus' words. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리의 남자, 단순한 옷 · 포즈: idle, teach, smile
- wise-man — 외형: 집을 짓는 남자 · 포즈: dig, build, stand
- foolish-man — 외형: 집을 짓는 남자 · 포즈: build, watch
- crowd — 외형: 모여 앉은 사람들 · 포즈: listen, idle

## 사물 시트
- rock-house — 상태: building → standing
- sand-house — 상태: building → fallen
- storm — 상태: rain → wind

## s1 — Hear and obey
- 배경: bg-01
- 등장: jesus teach [0.35, 0.7]; crowd listen [0.65, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus teach
  - c2: pose crowd listen
  - c3: fx quiet hillside breeze
- 문장 (Int1):
  1. "Jesus taught the people with kind words." — c1, k1
  2. "'Everyone who hears and obeys is wise,' he said." — c2
  3. "'Listen carefully to what I tell you.'" — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — Built on the rock
- 배경: bg-02
- 등장: wise-man dig [0.4, 0.75]; rock-house building [0.65, 0.7]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter wise-man from left, pose dig
  - c2: pose wise-man build
  - c3: emphasise rock-house standing
- 문장 (Int1):
  1. "A wise man built his house on rock." — c1
  2. "He dug deep down to strong stone." — c2, k1
  3. "His house stood firm and safe." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — Built on the sand
- 배경: bg-03
- 등장: foolish-man build [0.4, 0.75]; sand-house building [0.65, 0.7]
- 카메라: k1 zoom-out foolish-man 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter foolish-man from right, pose build
  - c2: emphasise sand-house building
  - c3: pose foolish-man watch
- 문장 (Int1):
  1. "But a foolish man built on sand." — c1
  2. "He built quickly and did not dig deep." — c2
  3. "His house looked fine, but was weak." — c3, k1
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — The storm comes
- 배경: bg-04
- 등장: storm rain [0.5, 0.3]; rock-house standing [0.3, 0.7]; sand-house building [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise storm rain
  - c2: emphasise storm wind
  - c3: fx rain and rushing water
- 문장 (Int1):
  1. "Then heavy rain poured from the sky." — c1
  2. "Floods rose, and strong winds blew hard." — c2
  3. "The storm beat against both houses." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — One stands, one falls
- 배경: bg-04
- 등장: rock-house standing [0.3, 0.7]; sand-house fallen [0.7, 0.8]; wise-man stand [0.3, 0.85]
- 카메라: k1 zoom-in wise-man 1.0x → 1.3x 1800ms
- 연출:
  - c1: emphasise rock-house standing
  - c2: pose wise-man stand
  - c3: emphasise sand-house fallen
- 문장 (Int1):
  1. "The house on the rock stood firm." — c1, k1
  2. "It did not fall in the storm." — c2
  3. "But the house on sand fell down." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Build on his words
- 배경: bg-01
- 등장: jesus smile [0.4, 0.75]; crowd listen [0.65, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus teach
  - c2: pose crowd listen
  - c3: pose jesus smile
- 문장 (Int1):
  1. "'Build your life on my words,' said Jesus." — c1
  2. "'Hear them, obey them, and stand strong.'" — c2, k1
  3. "Jesus' words are like solid rock." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Jesus.' · 대상: jesus · 반응: teach react
- i2: predict, after s3 — 'Which house will stand in a storm?' · 선택지: the rock house / the sand house · 정답: the rock house · 힌트: Think about deep foundations.
- i3: tap, after s5 — 'Tap the rock house.' · 대상: rock-house · 반응: standing react
- i4: quiz, after s6 — 'What should we build our lives on?' · 선택지: Jesus' words / soft sand · 정답: Jesus' words · 힌트: Remember the wise man.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 비와 바람 소리, s5 폭풍이 잦아드는 소리

## 일러스트 명세
- 배경 (4장): bg-01 언덕 위 빈 장소; bg-02 바위가 있는 땅; bg-03 모래땅; bg-04 폭풍이 몰아치는 하늘 아래 두 집터
- 인물 포즈: jesus idle, teach, smile; wise-man dig, build, stand; foolish-man build, watch; crowd listen, idle
- 핵심 사물: rock-house building; rock-house standing; sand-house building; sand-house fallen; storm rain; storm wind
- 총 파일 수: 20개 (상한 24개)
