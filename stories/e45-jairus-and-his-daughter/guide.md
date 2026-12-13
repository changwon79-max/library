# jairus-and-his-daughter — Jairus and His Daughter — 연출 가이드

*교훈: Do not be afraid; only believe. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, walk, hold-hand, smile
- jairus — 외형: 수염 있는 중년 남자, 좋은 옷 · 포즈: kneel, hurry, amazed
- girl — 외형: 긴 머리의 어린 소녀, 잠옷 · 포즈: lie, sit-up, walk
- crowd — 외형: 길과 집 앞의 사람들 · 포즈: press, cry, laugh

## 사물 시트
- door — 상태: closed → open
- bed — 상태: still → empty

## s1 — A father's plea
- 배경: bg-01
- 등장: jairus kneel [0.45, 0.78]; jesus idle [0.6, 0.72]; crowd press [0.12, 0.75]
- 카메라: k1 zoom-in jairus 1.0x → 1.3x 1200ms
- 연출:
  - c1: enter jairus from left, pose kneel
  - c2: pose jesus idle
  - c3: enter crowd from left, pose press
- 문장 (Int1):
  1. "Jairus, a synagogue leader, fell at Jesus' feet." — c1
  2. "'My little daughter is very ill,' he pleaded." — c1
  3. "'Please come and heal her, so she will live.'" — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1, c3 · 2→c1 · 3→c2

## s2 — Hurrying to the house
- 배경: bg-01
- 등장: jesus walk [0.45, 0.72]; jairus hurry [0.58, 0.74]; crowd press [0.78, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move jesus to [0.6, 0.72], pose walk
  - c2: move jairus to [0.72, 0.74], pose hurry
  - c3: pose crowd press
- 문장 (Int1):
  1. "Jesus went with Jairus towards his house at once." — c1, c2
  2. "A large crowd followed and pressed around them." — c3
  3. "Jairus hurried, hoping they would arrive in time." — c2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## s3 — Sad news
- 배경: bg-01
- 등장: jesus idle [0.5, 0.72]; jairus kneel [0.65, 0.78]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter jairus from right, pose hurry
  - c2: pose jairus kneel
  - c3: pose jesus idle
- 문장 (Int1):
  1. "Then a messenger came with very sad news." — c1
  2. "'Your daughter has died,' he told Jairus quietly." — c2
  3. "Jesus said, 'Do not be afraid; only believe.'" — c3, k1
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Only sleeping
- 배경: bg-02
- 등장: crowd cry [0.65, 0.8]; jesus idle [0.4, 0.72]; door closed [0.25, 0.7]; jairus kneel [0.88, 0.76]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose crowd cry
  - c2: pose jesus idle
  - c3: pose crowd laugh
  - c4: enter jairus from right, pose kneel
- 문장 (Int1):
  1. "At Jairus' house, people were crying and wailing." — c1, c4, k1
  2. "'Why are you crying?' Jesus asked them gently." — c2
  3. "'The child is not dead, but sleeping.'" — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Little girl, get up
- 배경: bg-03
- 등장: jesus hold-hand [0.45, 0.72]; girl lie [0.62, 0.78]; bed still [0.62, 0.85]
- 카메라: k1 zoom-in girl 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter jesus from left, pose idle
  - c2: pose jesus hold-hand
  - c3: pose girl sit-up
- 문장 (Int1):
  1. "Jesus went in with the girl's father and mother." — c1
  2. "He took her hand and said, 'Little girl, get up!'" — c2
  3. "At once her eyes opened wide." — c3
- Starter 연결: 1→c2 · 2→c2, c3
- Easy 연결: 1→c2 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — Walking and joy
- 배경: bg-03
- 등장: girl walk [0.5, 0.78]; jairus amazed [0.68, 0.74]; jesus smile [0.35, 0.72]; bed empty [0.8, 0.85]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: move girl to [0.6, 0.78], pose walk
  - c2: react jairus amazed
  - c3: pose jesus smile
- 문장 (Int1):
  1. "The girl stood up and walked around the room." — c1
  2. "Everyone was completely amazed at what happened." — c2, k1
  3. "Jesus said, 'Give her something to eat.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Jairus.' · 대상: jairus · 반응: kneel react
- i2: predict, after s3 — 'What will Jesus do at the house?' · 선택지: wake the girl up / go away sadly · 정답: wake the girl up · 힌트: Jesus said, 'Only believe.'
- i3: tap, after s5 — 'Tap the girl.' · 대상: girl · 반응: sit-up react
- i4: quiz, after s6 — 'What did Jesus say to Jairus?' · 선택지: Do not be afraid; only believe / Go home alone · 정답: Do not be afraid; only believe · 힌트: Think about the sad news.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 우는 소리, s6 기쁨의 탄성

## 일러스트 명세
- 배경 (3장): bg-01 호숫가 마을 길; bg-02 야이로의 집 앞; bg-03 소녀의 방
- 인물 포즈: jesus idle, walk, hold-hand, smile; jairus kneel, hurry, amazed; girl lie, sit-up, walk; crowd press, cry, laugh
- 핵심 사물: door closed; door open; bed still; bed empty
- 총 파일 수: 20개 (상한 24개)
