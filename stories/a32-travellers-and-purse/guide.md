# travellers-and-purse — The Travellers and the Purse — 연출 가이드

*교훈: Share bad fortune as well as good. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- first traveller — 외형: first traveller in simple travelling clothes · 포즈: idle, walk, point, hold-purse, run, scared, happy
- second traveller — 외형: second traveller in simple travelling clothes · 포즈: idle, walk, frown, shake-head, run, wise, happy
- crowd — 외형: angry villagers with raised arms · 포즈: idle, run, wave-arms

## 사물 시트
- purse — 상태: on-ground → held → dropped
- gold-coins — 상태: hidden → visible → scattered

## s1 — The journey begins
- 배경: bg-01
- 등장: first traveller walk [0.3, 0.7]; second traveller walk [0.5, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter first traveller from left, pose walk
  - c2: enter second traveller from left, pose walk
  - c3: pose first traveller idle
  - c4: pose second traveller idle
- 문장 (Int1):
  1. "Two friends were travelling along a dusty road one warm morning." — c1, c2, k1
  2. "'What a lovely day for a walk,' said the first traveller." — c3
  3. "'Yes,' smiled his friend, 'the sun is bright and the road is quiet.'" — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s2 — The purse discovered
- 배경: bg-01
- 등장: first traveller walk [0.3, 0.7]; second traveller idle [0.5, 0.7]; purse on-ground [0.4, 0.6]
- 카메라: k1 zoom-in purse 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose first traveller walk
  - c2: pose first traveller point
  - c3: enter purse from fade, pose on-ground
  - c4: pose first traveller hold-purse
  - c5: emphasise purse held
  - c6: pose second traveller idle
- 문장 (Int1):
  1. "Suddenly the first traveller saw a purse lying on the ground." — c2, c3, k1
  2. "'Look!' he shouted happily. 'I have found a purse full of gold!'" — c4, c5
- Starter 연결: 1→c1, c2, c3 · 2→c4, c5
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c2, c3, k1 · 2→c4 · 3→c5

## s3 — The lesson on sharing
- 배경: bg-01
- 등장: first traveller hold-purse [0.3, 0.7]; second traveller idle [0.5, 0.7]
- 카메라: k1 focus second traveller 1.2x 1200ms
- 연출:
  - c1: pose second traveller frown
  - c2: pose second traveller shake-head
  - c3: pose second traveller wise
  - c4: pose first traveller hold-purse
- 문장 (Int1):
  1. "'Do not say I,' said the second traveller. 'Say we have found it.'" — c1, c2, k1
  2. "'We are friends,' he added, 'so we should share everything.'" — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3
- Int2 연결: 1→c1, c2, k1 · 2→c1, c2 · 3→c3 · 4→c4

## s4 — The angry crowd
- 배경: bg-01
- 등장: first traveller hold-purse [0.3, 0.7]; second traveller idle [0.5, 0.7]; crowd run [0.8, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter crowd from right, pose run
  - c2: pose crowd wave-arms
  - c3: pose first traveller scared
  - c4: pose second traveller wise
  - c5: move crowd to [0.5, 0.5], pose run
  - c6: emphasise gold-coins visible
- 문장 (Int1):
  1. "Just then an angry crowd came running towards them along the road." — c1, c5, k1
  2. "'They think we stole the purse!' cried the first traveller." — c2, c3
  3. "'Do not say they,' said his friend. 'Say we must run!'" — c4
- Starter 연결: 1→c3, c6 · 2→c1, c5, k1
- Easy 연결: 1→c3, c6 · 2→c1, c5, k1 · 3→c2, c3
- Int2 연결: 1→c1, c5, k1 · 2→c2 · 3→c1, c2 · 4→c3, c4

## s5 — The escape and the promise
- 배경: bg-01
- 등장: first traveller run [0.3, 0.7]; second traveller run [0.5, 0.7]; crowd run [0.7, 0.5]; purse dropped [0.4, 0.6]; gold-coins scattered [0.4, 0.55]
- 카메라: k1 zoom-out first traveller 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose purse dropped
  - c2: emphasise gold-coins scattered
  - c3: move first traveller to [0.8, 0.7], pose run
  - c4: move second traveller to [0.8, 0.7], pose run
  - c5: exit crowd to right
  - c6: pose first traveller idle
  - c7: pose second traveller idle
  - c8: pose first traveller happy
  - c9: pose second traveller happy
- 문장 (Int1):
  1. "The travellers dropped the purse and ran until they were safe." — c1, c2, c3
  2. "'Good luck and bad luck come to us both,' said the first traveller." — c6
  3. "From that day on, the friends shared everything, happy or sad." — c8, c9, k1
- Starter 연결: 1→c3, c4 · 2→c7
- Easy 연결: 1→c3, c4, c5 · 2→c6 · 3→c8, c9, k1
- Int2 연결: 1→c1, c3, c4 · 2→c3, c4 · 3→c7 · 4→c8, c9, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the friends share the gold?' · 선택지: Yes, No · 정답: Yes · 힌트: The second traveller believes friends share everything.
- i2: tap, after s3 — 'Tap the second traveller to hear his advice.' · 대상: second traveller · 반응: wise react
- i3: tap, after s4 — 'Tap the crowd to see them chase.' · 대상: crowd · 반응: run react
- i4: quiz, after s5 — 'What do the friends agree to share?' · 선택지: Only good luck, Only the gold, Both good and bad luck · 정답: Both good and bad luck · 힌트: The last sentence says they shared everything happy or sad.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 명확한 목소리
- 효과음: s2 동전 소리, s4 군중 소리, s5 달리기 소리

## 일러스트 명세
- 배경 (1장): bg-01 dusty country road
- 인물 포즈: first traveller idle, walk, point, hold-purse, run, scared, happy; second traveller idle, walk, frown, shake-head, run, wise, happy; crowd idle, run, wave-arms
- 핵심 사물: purse on-ground, held, dropped; gold-coins hidden, visible, scattered
- 총 파일 수: 20개 (상한 24개)
