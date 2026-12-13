# jesus-calls-his-friends — Jesus Calls His Friends — 연출 가이드

*교훈: Jesus calls ordinary people to follow him. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 옷 · 포즈: idle, speak, smile, walk
- peter — 외형: 짧은 수염의 어부 · 포즈: idle, work, amazed, kneel
- fishermen — 외형: 그물을 손질하는 어부들 무리 · 포즈: idle, work, cheer
- crowd — 외형: 호숫가에 모인 사람들 무리 · 포즈: idle, listen

## 사물 시트
- net — 상태: empty → full
- boat — 상태: shore → deep
- fish — 상태: jump

## s1 — Teaching by the lake
- 배경: bg-01
- 등장: jesus speak [0.45, 0.75]; crowd listen [0.7, 0.75]; boat shore [0.25, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter jesus from left, pose speak
  - c2: pose crowd listen
  - c3: fx gentle lake waves
- 문장 (Int1):
  1. "One morning, Jesus taught beside the lake." — c1, c3
  2. "A great crowd pressed close to hear him." — c2
  3. "Two fishing boats rested at the water's edge." — k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→k1

## s2 — No fish all night
- 배경: bg-01
- 등장: peter work [0.45, 0.75]; net empty [0.6, 0.8]; fishermen work [0.75, 0.75]; fish jump [0.12, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose peter work
  - c2: emphasise net empty
  - c3: pose fishermen work
  - c4: enter fish from fade
- 문장 (Int1):
  1. "Peter and his friends had fished all night." — c1, c3
  2. "They had caught nothing, not even one fish." — c2, c4, k1
  3. "Now they were washing their empty nets." — c1, c2
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2, c4, k1 · 3→c1, c2

## s3 — Let down the nets
- 배경: bg-02
- 등장: jesus speak [0.4, 0.75]; peter idle [0.6, 0.75]; boat deep [0.5, 0.85]; net empty [0.12, 0.8]; fish jump [0.88, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose jesus speak
  - c2: pose peter idle
  - c3: emphasise boat deep
  - c4: enter net from fade
  - c5: enter fish from fade
- 문장 (Int1):
  1. "Jesus got into Peter's boat and sat down." — c3
  2. "'Go out into deep water,' he said." — c1, k1
  3. "'Let down your nets for a catch.'" — c1, c4
- Starter 연결: 1→c1, c3 · 2→c1, c4
- Easy 연결: 1→c1, c3 · 2→c1, c4
- Int2 연결: 1→c3 · 2→c1, k1 · 3→c1, c4, c5

## s4 — A huge catch of fish
- 배경: bg-02
- 등장: peter amazed [0.4, 0.75]; net full [0.6, 0.8]; fish jump [0.7, 0.7]; fishermen cheer [0.8, 0.75]; jesus idle [0.12, 0.75]; boat shore [0.5, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: emphasise net full
  - c2: pose peter amazed
  - c3: pose fishermen cheer
  - c4: fx splashing fish
  - c5: enter jesus from left, pose idle
  - c6: enter boat from fade
- 문장 (Int1):
  1. "Peter obeyed, and suddenly the nets were full!" — c1, c4, k1
  2. "There were so many fish, the nets began to break." — c1
  3. "Peter called his friends in the other boat." — c3, c6
- Starter 연결: 1→c1, c4, k1 · 2→c4
- Easy 연결: 1→c1, c4, k1 · 2→c3
- Int2 연결: 1→c1, c4, c5 · 2→c1, k1 · 3→c3, c6

## s5 — Do not be afraid
- 배경: bg-02
- 등장: peter kneel [0.45, 0.75]; jesus smile [0.65, 0.75]; boat shore [0.12, 0.8]
- 카메라: k1 zoom-in peter 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose peter kneel
  - c2: pose jesus smile
  - c3: fx quiet, gentle waves
  - c4: enter boat from fade
- 문장 (Int1):
  1. "Peter fell at Jesus' knees in the boat." — c1, k1, c4
  2. "'Lord, I am a sinful man,' he said." — c1
  3. "'Do not be afraid,' Jesus answered gently." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1, c4 · 2→c1 · 3→c2

## s6 — Following Jesus
- 배경: bg-03
- 등장: jesus walk [0.35, 0.75]; peter idle [0.55, 0.75]; fishermen idle [0.75, 0.75]; boat shore [0.12, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move jesus to [0.55, 0.75], pose walk
  - c2: enter peter from left, pose idle
  - c3: enter fishermen from left, pose idle
  - c4: fx hopeful music
  - c5: enter boat from fade
- 문장 (Int1):
  1. "They pulled their boats up onto the shore." — c2, c3, c5
  2. "Then they left everything and followed Jesus." — c1, k1
  3. "Jesus called ordinary fishermen to be his friends." — c4
- Starter 연결: 1→c2, c3, c5 · 2→c1, k1
- Easy 연결: 1→c2, c3 · 2→c1, k1
- Int2 연결: 1→c2, c3, c5 · 2→c1, k1 · 3→c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Jesus.' · 대상: jesus · 반응: smile react
- i2: predict, after s3 — 'What will happen to the nets?' · 선택지: they will fill with fish / they will stay empty · 정답: they will fill with fish · 힌트: Jesus told Peter to let them down.
- i3: tap, after s4 — 'Tap the full net.' · 대상: net · 반응: full react
- i4: quiz, after s6 — 'What did Peter do at the end?' · 선택지: he followed Jesus / he bought a bigger boat · 정답: he followed Jesus · 힌트: He left everything behind.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 물고기 튀는 소리, s6 희망찬 음악

## 일러스트 명세
- 배경 (3장): bg-01 호숫가; bg-02 호수 위 배; bg-03 호숫가 길
- 인물 포즈: jesus idle, speak, smile, walk; peter idle, work, amazed, kneel; fishermen idle, work, cheer; crowd idle, listen
- 핵심 사물: net empty; net full; boat shore; boat deep; fish jump
- 총 파일 수: 21개 (상한 24개)
