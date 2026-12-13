# jesus-is-baptised — Jesus Is Baptised — 연출 가이드

*교훈: God the Father loves Jesus. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 옷 · 포즈: idle, pray, smile, walk
- john — 외형: 거친 옷을 입은 남자 · 포즈: idle, speak, baptise
- dove — 외형: 흰 비둘기 · 포즈: fly, descend
- crowd — 외형: 강가에 모인 사람들 무리 · 포즈: idle, cheer

## 사물 시트
- river — 상태: calm → splash
- light — 상태: shine

## s1 — John at the river
- 배경: bg-01
- 등장: john speak [0.45, 0.75]; crowd idle [0.7, 0.75]; river calm [0.3, 0.85]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter john from left, pose speak
  - c2: enter crowd from right, pose idle
  - c3: fx gentle river sounds
  - c4: react john
- 문장 (Int1):
  1. "John was baptising people in the River Jordan." — c1, c3
  2. "'Turn back to God,' he told the crowds." — c1, c2
  3. "'Someone greater than me is coming soon.'" — c1, k1, c4
- Starter 연결: 1→c1 · 2→c1, c2, c4
- Easy 연결: 1→c1, c3 · 2→c1, c4
- Int2 연결: 1→c1, c3 · 2→c1, c2 · 3→c1, k1, c4

## s2 — Jesus comes to John
- 배경: bg-01
- 등장: jesus walk [0.35, 0.75]; john idle [0.6, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter jesus from left, pose walk
  - c2: pose john idle
  - c3: pose jesus idle
- 문장 (Int1):
  1. "One day, Jesus came from Galilee to the river." — c1
  2. "'Please baptise me,' he said to John." — c2, c3, k1
  3. "John was surprised, but Jesus smiled." — c2
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c2

## s3 — Baptised in the river
- 배경: bg-02
- 등장: jesus pray [0.45, 0.75]; john baptise [0.6, 0.75]; river splash [0.5, 0.85]; light shine [0.12, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose john baptise
  - c2: emphasise river splash
  - c3: pose jesus pray
  - c4: fx splashing water
  - c5: enter light from fade
- 문장 (Int1):
  1. "John baptised Jesus in the cool river water." — c1, c2
  2. "As Jesus came up, he prayed to his Father." — c3
  3. "Suddenly, heaven opened above him." — k1
- Starter 연결: 1→c1, c2 · 2→c2, c4
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→k1, c5

## s4 — The dove comes down
- 배경: bg-02
- 등장: jesus pray [0.45, 0.75]; dove descend [0.55, 0.4]; light shine [0.5, 0.3]
- 카메라: k1 zoom-in dove 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter dove from top, pose descend
  - c2: emphasise light shine
  - c3: pose jesus pray
- 문장 (Int1):
  1. "The Holy Spirit came down like a dove from heaven." — c1, k1
  2. "The white dove landed softly on Jesus." — c1
  3. "Bright light shone all around them." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s5 — A voice from heaven
- 배경: bg-02
- 등장: jesus smile [0.45, 0.75]; dove descend [0.55, 0.4]; light shine [0.5, 0.3]; crowd idle [0.75, 0.75]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: emphasise light shine
  - c2: pose jesus smile
  - c3: pose crowd idle
  - c4: fx a warm, gentle voice
- 문장 (Int1):
  1. "Then a voice spoke from heaven above." — c1, c4, k1
  2. "'You are my beloved Son,' God said." — c2
  3. "'I am very pleased with you.'" — c2
- Starter 연결: 1→c1, c4, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c2
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c2

## s6 — Jesus begins God's work
- 배경: bg-03
- 등장: jesus walk [0.45, 0.75]; john speak [0.7, 0.75]; crowd cheer [0.25, 0.75]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: move jesus to [0.6, 0.75], pose walk
  - c2: pose john speak
  - c3: pose crowd cheer
  - c4: fx joyful voices
- 문장 (Int1):
  1. "Jesus walked out of the river, full of joy." — c1
  2. "'Look, God's Son!' John told the people." — c2, c3
  3. "Now Jesus would begin his Father's work." — c1, k1
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c1, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap John.' · 대상: john · 반응: speak react
- i2: predict, after s3 — 'What will come down from heaven?' · 선택지: a dove / rain clouds · 정답: a dove · 힌트: Heaven opened above Jesus.
- i3: tap, after s4 — 'Tap the dove.' · 대상: dove · 반응: fly react
- i4: quiz, after s6 — 'What did the voice from heaven say?' · 선택지: You are my beloved Son / Go back home · 정답: You are my beloved Son · 힌트: God was very pleased with Jesus.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 물 튀는 소리, s5 따뜻한 음성

## 일러스트 명세
- 배경 (3장): bg-01 요단강 강가; bg-02 강물 속; bg-03 강가 언덕길
- 인물 포즈: jesus idle, pray, smile, walk; john idle, speak, baptise; dove fly, descend; crowd idle, cheer
- 핵심 사물: river calm; river splash; light shine
- 총 파일 수: 17개 (상한 24개)
