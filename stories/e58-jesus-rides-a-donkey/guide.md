# jesus-rides-a-donkey — Jesus Rides a Donkey — 연출 가이드

*교훈: Jesus is the humble King who comes in peace. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 겉옷, 후광 없음 · 포즈: idle, ride, smile, wave
- disciples — 외형: 여러 제자들, 단순한 옷 · 포즈: idle, walk, lead, smile
- crowd — 외형: 기뻐하는 사람들 무리 · 포즈: idle, wave, cheer
- donkey — 외형: 작은 회색 나귀 · 포즈: idle, walk

## 사물 시트
- palm-branches — 상태: held → waving → spread
- cloaks — 상태: worn → spread

## s1 — Jesus sends his friends
- 배경: bg-01
- 등장: jesus idle [0.35, 0.75]; disciples idle [0.65, 0.75]; donkey idle [0.12, 0.75]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter jesus from left, pose idle
  - c2: enter disciples from right, pose idle
  - c3: pose disciples walk
  - c4: fx gentle village sounds
  - c5: enter donkey from left, pose idle
- 문장 (Int1):
  1. "Jesus was walking with his friends towards Jerusalem." — c1, c4, k1
  2. "Near the city, he sent two disciples ahead." — c2
  3. "'Go to the village,' Jesus said kindly." — c3
- Starter 연결: 1→c1, c4, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c2
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3, c5

## s2 — A donkey for Jesus
- 배경: bg-01
- 등장: disciples lead [0.4, 0.75]; donkey idle [0.65, 0.8]; jesus smile [0.85, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter disciples from left, pose lead
  - c2: enter donkey from left, pose walk
  - c3: pose jesus smile
  - c4: pose donkey idle
- 문장 (Int1):
  1. "The disciples found a young donkey, just as Jesus said." — c1, c2
  2. "They untied the donkey and led it back." — c3, k1
  3. "Then they brought the donkey to Jesus." — c4
- Starter 연결: 1→c1, c2, k1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s3 — Jesus rides the donkey
- 배경: bg-02
- 등장: jesus ride [0.5, 0.65]; donkey walk [0.5, 0.85]; disciples walk [0.25, 0.75]; cloaks spread [0.5, 0.78]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise cloaks spread
  - c2: pose jesus ride
  - c3: move donkey to [0.6, 0.85], pose walk
  - c4: pose disciples walk
- 문장 (Int1):
  1. "The disciples put their cloaks on the donkey's back." — c1
  2. "Jesus sat on the donkey and rode slowly." — c2, c3
  3. "His friends walked happily beside him." — c4, k1
- Starter 연결: 1→c1 · 2→c2, c3, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1

## s4 — Cloaks and branches on the road
- 배경: bg-02
- 등장: crowd cheer [0.3, 0.75]; jesus ride [0.6, 0.65]; donkey walk [0.6, 0.85]; palm-branches spread [0.5, 0.92]; cloaks spread [0.75, 0.92]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter crowd from left, pose cheer
  - c2: emphasise cloaks spread
  - c3: emphasise palm-branches spread
  - c4: move donkey to [0.7, 0.85], pose walk
- 문장 (Int1):
  1. "A big crowd came out to meet Jesus." — c1, k1
  2. "People spread their cloaks on the road before him." — c2
  3. "Others cut palm branches and laid them down." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s5 — Hosanna to the King
- 배경: bg-02
- 등장: crowd wave [0.3, 0.75]; jesus smile [0.6, 0.65]; donkey walk [0.6, 0.85]; palm-branches waving [0.3, 0.5]
- 카메라: k1 zoom-in crowd 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose crowd wave
  - c2: emphasise palm-branches waving
  - c3: pose jesus smile
  - c4: fx joyful shouting and singing
- 문장 (Int1):
  1. "The crowd shouted, 'Hosanna to the Son of David!'" — c1, c4, k1
  2. "'Blessed is he who comes in God's name!'" — c2
  3. "Their happy voices filled the whole road." — c3
- Starter 연결: 1→c1, c4, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c2
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s6 — The humble King enters
- 배경: bg-03
- 등장: jesus ride [0.5, 0.65]; donkey walk [0.5, 0.85]; crowd cheer [0.8, 0.75]; disciples smile [0.2, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: move donkey to [0.55, 0.85], pose walk
  - c2: pose crowd cheer
  - c3: pose disciples smile
  - c4: pose jesus smile
- 문장 (Int1):
  1. "Jesus rode through the gates of Jerusalem." — c1
  2. "The people asked, 'Who is this?'" — c2, k1
  3. "'This is Jesus, the prophet,' they answered." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the donkey.' · 대상: donkey · 반응: idle react
- i2: predict, after s3 — 'What will the crowd do?' · 선택지: wave branches and shout / run away quietly · 정답: wave branches and shout · 힌트: They are full of joy.
- i3: tap, after s4 — 'Tap the palm branches.' · 대상: palm-branches · 반응: waving react
- i4: quiz, after s6 — 'What did Jesus ride into Jerusalem?' · 선택지: a donkey / a horse · 정답: a donkey · 힌트: It was small and gentle.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s5 기쁜 외침과 노래 소리

## 일러스트 명세
- 배경 (3장): bg-01 마을 길과 집들, 빈 장소; bg-02 성문으로 이어지는 길, 빈 장소; bg-03 예루살렘 성벽과 문, 빈 장소
- 인물 포즈: jesus idle, ride, smile, wave; disciples idle, walk, lead, smile; crowd idle, wave, cheer; donkey idle, walk
- 핵심 사물: palm-branches held; palm-branches waving; palm-branches spread; cloaks worn; cloaks spread
- 총 파일 수: 21개 (상한 24개)
