# breakfast-by-the-sea — Breakfast by the Sea — 연출 가이드

*교훈: Jesus forgives us and gives us work to do. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 옷 · 포즈: idle, speak, smile
- peter — 외형: 짧은 갈색 머리와 수염의 남자 · 포즈: sad, swim, eat, happy
- friends — 외형: 예수님의 친구들 무리 · 포즈: idle, pull, eat, happy

## 사물 시트
- boat — 상태: floating
- net — 상태: empty → full
- fire — 상태: burning
- bread — 상태: whole → shared

## s1 — Fishing all night
- 배경: bg-01
- 등장: peter sad [0.4, 0.6]; friends idle [0.62, 0.6]; boat floating [0.5, 0.72]; net empty [0.78, 0.78]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: idle boat floating
  - c2: emphasise net empty
  - c3: pose peter sad
  - c4: fx gentle waves at night
- 문장 (Int1):
  1. "One night, Peter and his friends went out fishing." — c1, k1
  2. "They threw their net into the dark sea." — c2
  3. "All night long, they caught no fish at all." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, c4

## s2 — A voice from the shore
- 배경: bg-02
- 등장: jesus idle [0.3, 0.72]; peter sad [0.68, 0.6]; friends idle [0.84, 0.6]; boat floating [0.75, 0.72]; net empty [0.5, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter jesus from fade, pose idle
  - c2: pose jesus speak
  - c3: idle friends idle
  - c4: fx soft morning waves
  - c5: enter net from fade
- 문장 (Int1):
  1. "Early in the morning, Jesus stood on the shore." — c1, c4
  2. "The friends did not know it was Jesus." — c3
  3. "'Throw your net on the right side,' he called." — c2, k1, c5
- Starter 연결: 1→c1 · 2→c2, c5
- Easy 연결: 1→c1 · 2→c2, c5
- Int2 연결: 1→c1, c4 · 2→c3 · 3→c2, k1, c5

## s3 — The net is full
- 배경: bg-03
- 등장: net full [0.55, 0.75]; friends pull [0.35, 0.6]; peter swim [0.72, 0.8]; boat floating [0.4, 0.72]; jesus idle [0.12, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: emphasise net full
  - c2: pose friends pull
  - c3: pose friends happy
  - c4: enter peter from pop, pose swim
  - c5: enter jesus from left, pose idle
- 문장 (Int1):
  1. "Suddenly, their net was full of many big fish." — c1, c2
  2. "'It is Jesus!' one friend cried with joy." — c3, c5
  3. "Peter jumped into the sea and swam to him." — c4, k1
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, c5 · 3→c4, k1

## s4 — Breakfast on the shore
- 배경: bg-02
- 등장: jesus smile [0.35, 0.72]; fire burning [0.55, 0.8]; bread whole [0.62, 0.75]; peter eat [0.78, 0.75]; friends eat [0.88, 0.78]
- 카메라: k1 zoom-in fire 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise fire burning
  - c2: emphasise bread whole
  - c3: pose jesus speak
  - c4: pose peter eat
  - c5: pose jesus smile
- 문장 (Int1):
  1. "On the shore, a fire was burning warmly." — c1
  2. "Bread and fish were cooking over the fire." — c2
  3. "'Come and eat breakfast,' Jesus said with a smile." — c3, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c5

## s5 — Do you love me
- 배경: bg-02
- 등장: jesus speak [0.4, 0.72]; peter sad [0.65, 0.75]; friends idle [0.85, 0.78]
- 카메라: k1 zoom-in peter 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose jesus speak
  - c2: pose peter sad
  - c3: pose jesus smile
  - c4: pose peter happy
- 문장 (Int1):
  1. "After breakfast, Jesus looked kindly at Peter." — c3
  2. "'Do you love me?' he asked three times." — c1
  3. "Each time Peter answered, 'Yes, Lord, you know I do.'" — c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c3 · 2→c1, c4 · 3→c1, c4

## s6 — Feed my sheep
- 배경: bg-02
- 등장: jesus speak [0.4, 0.72]; peter happy [0.62, 0.75]; friends happy [0.84, 0.78]; bread shared [0.5, 0.85]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose jesus speak
  - c2: pose peter happy
  - c3: move peter to [0.55, 0.75], pose happy
  - c4: pose friends happy
- 문장 (Int1):
  1. "'Feed my sheep,' Jesus said to Peter." — c1
  2. "Jesus forgave Peter and gave him work to do." — c2
  3. "Peter would care for Jesus' people and follow him." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the boat.' · 대상: boat · 반응: floating react
- i2: predict, after s2 — 'What will happen to the net?' · 선택지: It will fill with fish / It will stay empty · 정답: It will fill with fish · 힌트: Listen to the voice from the shore.
- i3: tap, after s4 — 'Tap the fire.' · 대상: fire · 반응: burning react
- i4: quiz, after s6 — 'How many times did Jesus ask Peter?' · 선택지: Three times / One time · 정답: Three times · 힌트: Remember the talk after breakfast.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 밤바다 파도 소리, s3 물 튀는 소리, s4 모닥불 소리

## 일러스트 명세
- 배경 (3장): bg-01 밤바다와 별이 있는 하늘; bg-02 아침 바닷가 모래사장; bg-03 아침 바다와 잔잔한 파도
- 인물 포즈: jesus idle, speak, smile; peter sad, swim, eat, happy; friends idle, pull, eat, happy
- 핵심 사물: boat floating; net empty; net full; fire burning; bread whole; bread shared
- 총 파일 수: 20개 (상한 24개)
