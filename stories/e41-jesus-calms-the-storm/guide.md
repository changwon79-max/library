# jesus-calms-the-storm — Jesus Calms the Storm — 연출 가이드

*교훈: Jesus is with us in the storm. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 옷 · 포즈: idle, sleep, speak, smile
- disciples — 외형: 배 위의 제자들 무리 · 포즈: idle, row, scared, amazed

## 사물 시트
- boat — 상태: calm → rock
- waves — 상태: big → still

## s1 — Across the lake
- 배경: bg-01
- 등장: jesus idle [0.45, 0.75]; disciples row [0.65, 0.75]; boat calm [0.55, 0.85]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose jesus idle
  - c2: pose disciples row
  - c3: fx gentle evening waves
- 문장 (Int1):
  1. "One evening, after teaching all day, Jesus was tired." — c1
  2. "'Let us go across the lake,' he told his friends." — c1
  3. "They got into a boat and set out together." — c2, c3, k1
- Starter 연결: 1→c3 · 2→c1, c2
- Easy 연결: 1→c1, c3 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1

## s2 — Jesus sleeps in the boat
- 배경: bg-01
- 등장: jesus sleep [0.5, 0.75]; disciples row [0.7, 0.75]; boat calm [0.6, 0.85]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus sleep
  - c2: pose disciples row
  - c3: fx soft snoring and waves
- 문장 (Int1):
  1. "Jesus lay down on a cushion in the boat." — c1
  2. "Soon he was fast asleep, resting peacefully." — c1, c3, k1
  3. "His friends rowed quietly across the water." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c1, c3, k1 · 3→c2

## s3 — The storm rises
- 배경: bg-02
- 등장: boat rock [0.5, 0.8]; waves big [0.5, 0.85]; disciples scared [0.6, 0.75]; jesus sleep [0.4, 0.75]
- 카메라: k1 zoom-out disciples 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise boat rock
  - c2: emphasise waves big
  - c3: pose disciples scared
  - c4: fx howling wind and crashing waves
- 문장 (Int1):
  1. "Suddenly, a fierce storm blew across the lake." — c1, c4
  2. "Huge waves crashed over the little boat." — c2
  3. "Water poured in, and the boat began to fill." — c3, k1
- Starter 연결: 1→c1, c4 · 2→c2, k1
- Easy 연결: 1→c1, c4 · 2→c2, k1
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, k1

## s4 — Teacher, save us
- 배경: bg-02
- 등장: disciples scared [0.6, 0.75]; jesus sleep [0.4, 0.75]; boat rock [0.5, 0.85]
- 카메라: k1 zoom-in disciples 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose disciples scared
  - c2: pose jesus idle
  - c3: fx shouting over the wind
- 문장 (Int1):
  1. "The disciples were terrified of the storm." — c1
  2. "They woke Jesus, shouting over the wind." — c1, c3
  3. "'Teacher, save us! We are going to drown!'" — c1, k1
- Starter 연결: 1→c1, c3, k1 · 2→c2
- Easy 연결: 1→c1 · 2→c1, c3, k1
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c1, k1

## s5 — Quiet! Be still!
- 배경: bg-02
- 등장: jesus speak [0.45, 0.75]; waves still [0.5, 0.85]; disciples idle [0.65, 0.75]; boat calm [0.12, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose jesus speak
  - c2: emphasise waves still
  - c3: fx the wind suddenly stops
  - c4: enter boat from fade
- 문장 (Int1):
  1. "Jesus stood up in the rocking boat." — c1, c4
  2. "He spoke to the wind and the waves." — c1
  3. "'Quiet! Be still!' he commanded." — c1, c2, k1
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1, c4 · 2→c1 · 3→c1, c2, k1

## s6 — Complete calm
- 배경: bg-01
- 등장: jesus smile [0.45, 0.75]; disciples amazed [0.65, 0.75]; boat calm [0.55, 0.85]; waves big [0.12, 0.8]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jesus smile
  - c2: pose disciples amazed
  - c3: fx peaceful, gentle waves
  - c4: enter waves from fade
- 문장 (Int1):
  1. "At once, the wind stopped and the waves became still." — c3, k1, c4
  2. "'Why are you afraid?' Jesus asked gently." — c1
  3. "His friends whispered, 'Who is this man?'" — c2
- Starter 연결: 1→c3 · 2→c2
- Easy 연결: 1→c3 · 2→c2
- Int2 연결: 1→c3, k1 · 2→c1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the boat.' · 대상: boat · 반응: calm react
- i2: predict, after s3 — 'What will Jesus do?' · 선택지: calm the storm / keep sleeping · 정답: calm the storm · 힌트: His friends will wake him.
- i3: tap, after s5 — 'Tap Jesus.' · 대상: jesus · 반응: smile react
- i4: quiz, after s6 — 'What did Jesus say to the storm?' · 선택지: Quiet! Be still! / Blow harder! · 정답: Quiet! Be still! · 힌트: Then everything became calm.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 폭풍 소리, s6 잔잔한 물결

## 일러스트 명세
- 배경 (2장): bg-01 저녁 호수; bg-02 폭풍 치는 호수
- 인물 포즈: jesus idle, sleep, speak, smile; disciples idle, row, scared, amazed
- 핵심 사물: boat calm; boat rock; waves big; waves still
- 총 파일 수: 14개 (상한 24개)
