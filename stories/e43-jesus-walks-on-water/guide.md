# jesus-walks-on-water — Jesus Walks on Water — 연출 가이드

*교훈: Keep your eyes on Jesus. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, pray, walk-on-water, reach-hand
- peter — 외형: 갈색 머리와 수염의 어부, 단순한 옷 · 포즈: row, walk-on-water, sink, afraid
- disciples — 외형: 배에 탄 예수님의 친구들 · 포즈: row, afraid, worship

## 사물 시트
- boat — 상태: calm → rocking
- waves — 상태: small → big

## s1 — Jesus prays alone
- 배경: bg-01
- 등장: jesus pray [0.3, 0.65]; boat calm [0.7, 0.8]; disciples row [0.5, 0.65]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: move boat to [0.85, 0.8], pose calm
  - c2: pose jesus pray
  - c3: fx quiet evening breeze
  - c4: enter disciples from right, pose row
- 문장 (Int1):
  1. "Jesus told his friends to sail across the lake." — c1, k1
  2. "He stayed behind and went up the hill." — c2
  3. "There he prayed quietly as evening came." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c2, c3

## s2 — Wind and waves
- 배경: bg-02
- 등장: boat rocking [0.5, 0.75]; disciples row [0.5, 0.68]; waves big [0.5, 0.88]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: emphasise waves big
  - c2: pose disciples row
  - c3: fx strong wind and splashing waves
- 문장 (Int1):
  1. "Far from land, the boat fought the wind." — c1, c3
  2. "Waves beat against it in the dark night." — c1
  3. "The friends rowed hard but made little progress." — c2
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3 · 2→c1
- Int2 연결: 1→c1, c3 · 2→c1 · 3→c2

## s3 — Jesus on the water
- 배경: bg-02
- 등장: jesus walk-on-water [0.3, 0.72]; boat rocking [0.65, 0.78]; disciples afraid [0.65, 0.7]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: move jesus to [0.5, 0.72], pose walk-on-water
  - c2: react disciples afraid
  - c3: fx frightened cries
- 문장 (Int1):
  1. "Before dawn, Jesus came walking on the water." — c1
  2. "His friends saw him and were terrified." — c2
  3. "'It is a ghost!' they cried out loudly." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s4 — Peter steps out
- 배경: bg-02
- 등장: jesus walk-on-water [0.35, 0.72]; peter walk-on-water [0.6, 0.75]; boat rocking [0.8, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose jesus idle
  - c2: move peter to [0.45, 0.74], pose walk-on-water
  - c3: fx gentle splashing steps
- 문장 (Int1):
  1. "Jesus said, 'Take courage! It is I.'" — c1, k1
  2. "'Lord, tell me to come,' said Peter." — c2
  3. "Peter stepped out and walked on the water." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s5 — Peter sinks
- 배경: bg-02
- 등장: jesus reach-hand [0.4, 0.72]; peter sink [0.55, 0.8]; waves big [0.6, 0.9]
- 카메라: k1 zoom-in peter 1.0x → 1.3x 1200ms
- 연출:
  - c1: pose peter afraid
  - c2: pose peter sink
  - c3: pose jesus reach-hand
- 문장 (Int1):
  1. "But Peter saw the wind and felt afraid." — c1
  2. "He began to sink and cried, 'Lord, save me!'" — c2
  3. "Jesus reached out and caught his hand at once." — c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — Calm and worship
- 배경: bg-03
- 등장: boat calm [0.5, 0.8]; jesus idle [0.45, 0.68]; disciples worship [0.62, 0.7]; peter row [0.12, 0.69]
- 카메라: k1 zoom-out boat 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose boat calm
  - c2: react disciples worship
  - c3: fx calm water sounds
  - c4: enter peter from left, pose row
- 문장 (Int1):
  1. "Jesus and Peter climbed into the boat together." — c1, c4
  2. "At once the wind stopped and all was calm." — c1, c3
  3. "'Truly you are the Son of God,' they said." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c3 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the boat.' · 대상: boat · 반응: rocking react
- i2: predict, after s3 — 'Who is walking on the water?' · 선택지: Jesus / a ghost · 정답: Jesus · 힌트: Listen to his voice.
- i3: tap, after s5 — 'Tap Peter.' · 대상: peter · 반응: walk-on-water react
- i4: quiz, after s6 — 'What happened when Jesus climbed into the boat?' · 선택지: the wind stopped / the wind blew harder · 정답: the wind stopped · 힌트: Think about the calm lake.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 바람과 파도 소리, s6 잔잔한 물소리

## 일러스트 명세
- 배경 (3장): bg-01 호숫가 언덕과 배; bg-02 밤의 호수와 파도; bg-03 새벽의 잔잔한 호수
- 인물 포즈: jesus idle, pray, walk-on-water, reach-hand; peter row, walk-on-water, sink, afraid; disciples row, afraid, worship
- 핵심 사물: boat calm; boat rocking; waves small; waves big
- 총 파일 수: 18개 (상한 24개)
