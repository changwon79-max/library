# david-and-goliath — David and Goliath — 연출 가이드

*교훈: God helps us be brave. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- david — 외형: 붉은 볼의 어린 목동 소년, 물매를 든 · 포즈: idle, walk, swing, smile
- goliath — 외형: 아주 키 크고 큰 갑옷을 입은 거인 · 포즈: idle, shout, fall
- saul — 외형: 왕관 쓴 사울 왕 · 포즈: idle, worried
- soldiers — 외형: 겁먹은 병사들 무리 · 포즈: idle, cheer

## 사물 시트
- sling — 상태: empty → loaded
- stone — 상태: in-hand → flying
- stream — 상태: flowing

## s1 — Two armies in the valley
- 배경: bg-01
- 등장: soldiers idle [0.25, 0.75]; goliath idle [0.75, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: idle soldiers idle
  - c2: enter goliath from right, pose idle
  - c3: fx distant trumpet sound
- 문장 (Int1):
  1. "Two armies camped on hills beside a valley." — c1
  2. "Between them stood Goliath, a huge giant." — c2
  3. "He wore heavy armour and carried a spear." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Goliath shouts
- 배경: bg-01
- 등장: goliath shout [0.6, 0.75]; soldiers idle [0.25, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose goliath shout
  - c2: react soldiers idle
  - c3: fx loud echoing shout
- 문장 (Int1):
  1. "Goliath shouted, 'Send one man to fight me!'" — c1
  2. "Day after day he shouted the same words." — c2, k1
  3. "God's people trembled and ran away." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — David hears the giant
- 배경: bg-03
- 등장: david walk [0.35, 0.75]; soldiers idle [0.65, 0.75]; goliath idle [0.12, 0.75]
- 카메라: k1 zoom-out david 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter david from left, pose walk
  - c2: idle soldiers idle
  - c3: pose david idle
  - c4: enter goliath from left, pose idle
- 문장 (Int1):
  1. "David brought food to his brothers at the camp." — c1
  2. "Just then Goliath came out and shouted again." — c2, c4
  3. "David asked, 'Who is this giant?'" — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c3, c4, k1
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, k1

## s4 — David trusts God
- 배경: bg-04
- 등장: david idle [0.4, 0.75]; saul worried [0.65, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter david from left, pose idle
  - c2: pose saul worried
  - c3: pose david smile
- 문장 (Int1):
  1. "David went to King Saul and said, 'I will go.'" — c1, k1
  2. "'God saved me from lions and bears,' he said." — c2
  3. "Saul's armour was too big for David." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Five smooth stones
- 배경: bg-05
- 등장: david idle [0.45, 0.75]; stream flowing [0.6, 0.85]; sling empty [0.38, 0.6]; stone in-hand [0.88, 0.8]
- 카메라: k1 zoom-in david 1.0x → 1.3x 1800ms
- 연출:
  - c1: move david to [0.55, 0.75], pose idle
  - c2: emphasise stream flowing
  - c3: idle sling empty
  - c4: enter stone from fade
- 문장 (Int1):
  1. "David went down to the stream in the valley." — c1, k1
  2. "He chose five smooth stones for his bag." — c2, c4
  3. "With his staff and sling, he walked out." — c3
- Starter 연결: 1→c1, c4, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3

## s6 — The stone flies
- 배경: bg-01
- 등장: david swing [0.35, 0.75]; stone flying [0.55, 0.45]; goliath fall [0.75, 0.8]; soldiers cheer [0.15, 0.75]; sling empty [0.88, 0.8]
- 카메라: k1 zoom-out david 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose david swing
  - c2: enter stone from left
  - c3: pose goliath fall
  - c4: enter sling from fade
- 문장 (Int1):
  1. "David ran towards Goliath, trusting in God." — c1
  2. "He swung his sling and let the stone fly." — c2, c4
  3. "The stone struck, and the giant fell down." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Goliath.' · 대상: goliath · 반응: shout react
- i2: predict, after s4 — 'What will David take?' · 선택지: heavy armour / a sling and stones · 정답: a sling and stones · 힌트: David is a shepherd.
- i3: tap, after s5 — 'Tap the stream.' · 대상: stream · 반응: flowing react
- i4: quiz, after s6 — 'How many stones did David pick?' · 선택지: five / fifty · 정답: five · 힌트: Count them at the stream.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 나팔 소리, s6 환호 소리

## 일러스트 명세
- 배경 (4장): bg-01 두 언덕 사이의 넓은 골짜기; bg-03 하나님 백성의 진영; bg-04 사울 왕의 천막 안; bg-05 둥근 돌이 있는 시내
- 인물 포즈: david idle, walk, swing, smile; goliath idle, shout, fall; saul idle, worried; soldiers idle, cheer
- 핵심 사물: sling empty; sling loaded; stone in-hand; stone flying; stream flowing
- 총 파일 수: 20개 (상한 24개)
