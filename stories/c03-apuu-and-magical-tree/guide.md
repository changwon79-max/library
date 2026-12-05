# apuu-and-magical-tree — Apuu and the Magical Tree — 연출 가이드

*교훈: Sharing makes things grow, and greed loses all. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Apuu — 외형: 가난하지만 친절한 농부 · 포즈: idle, dig, share, whisper, smile, carry, sigh
- neighbour — 외형: 욕심 많은 이웃 · 포즈: idle, watch, shout, pick, run, smile
- birds — 외형: 작은 새들 · 포즈: feast

## 사물 시트
- magical-tree — 상태: small-shiny → fruit-bearing → heavy-with-fruit → bare → withered-brown

## s1 — The kind farmer shares
- 배경: bg-01
- 등장: Apuu idle [0.3, 0.7]; neighbour idle [0.7, 0.7]
- 연출:
  - c1: enter Apuu from left, pose idle
  - c2: enter neighbour from right, pose idle
  - c3: pose Apuu share
  - c4: react neighbour smile
  - c5: emphasise Apuu smile
  - c6: fx porridge steam
- 문장 (Int1):
  1. "Apuu was a poor farmer with a kind heart." — c1, c5
  2. "'Here is some porridge,' he said, sharing his little food." — c2, c3
  3. "His neighbours smiled, but his food grew smaller every day." — c4, c6
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4
- Int2 연결: 1→c1 · 2→c3, c5 · 3→c2, c4 · 4→c6

## s2 — The magical tree discovered
- 배경: bg-02
- 등장: Apuu dig [0.3, 0.7]; magical-tree small-shiny [0.6, 0.6]
- 카메라: k1 zoom-in magical-tree 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Apuu from left, pose dig
  - c2: enter magical-tree from pop, pose small-shiny
  - c3: pose Apuu idle
  - c4: emphasise magical-tree small-shiny
  - c5: pose Apuu whisper
- 문장 (Int1):
  1. "One morning Apuu found a small magical tree in his field." — c1, c2, c3
  2. "'What a strange little tree,' he said." — c5
  3. "Its leaves shone like gold in the sun." — c4, k1
- Starter 연결: 1→c1, c2 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c4, k1
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1, c5

## s3 — The tree gives fruit
- 배경: bg-02
- 등장: magical-tree fruit-bearing [0.6, 0.6]; Apuu idle [0.3, 0.7]
- 카메라: k1 zoom-in magical-tree 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose magical-tree fruit-bearing
  - c2: enter Apuu from left, pose idle
  - c3: pose Apuu whisper
  - c4: fx fruit appear
- 문장 (Int1):
  1. "The next day the tree gave him ripe fruit." — c1, k1
  2. "Every morning the tree grows fresh food for Apuu." — c2, c4
  3. "'Thank you, kind tree,' he whispered." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3

## s4 — Sharing makes the tree grow
- 배경: bg-02
- 등장: magical-tree heavy-with-fruit [0.6, 0.6]; birds feast [0.5, 0.4]; Apuu carry [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose magical-tree heavy-with-fruit
  - c2: enter birds from top, pose feast
  - c3: enter Apuu from left, pose carry
  - c4: move Apuu to [0.8, 0.7], pose carry
  - c5: react birds feast
- 문장 (Int1):
  1. "Apuu shared the fruit with everyone in the village." — c3, c4, k1
  2. "The more he shared, the richer the tree grew." — c1
  3. "Soon its branches were heavy with sweet food." — c1
- Starter 연결: 1→c3 · 2→c1, c2
- Easy 연결: 1→c3, c4 · 2→c1, c5
- Int2 연결: 1→c3, k1 · 2→c1 · 3→c2, c5

## s5 — The greedy neighbour takes all
- 배경: bg-02
- 등장: neighbour watch [0.2, 0.7]; magical-tree heavy-with-fruit [0.6, 0.6]
- 카메라: k1 zoom-in neighbour 1.0x → 1.3x 1500ms; k2 pan right 0.4
- 연출:
  - c1: enter neighbour from left, pose watch
  - c2: pose neighbour shout
  - c3: move neighbour to [0.5, 0.7], pose pick
  - c4: pose magical-tree bare
  - c5: move neighbour to [0.8, 0.7], pose run
  - c6: exit neighbour to right
- 문장 (Int1):
  1. "A greedy neighbour watched from far away." — c1
  2. "'That tree is mine now!' he shouted." — c2, k1
  3. "He picked all the fruit and ran home." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3, c5
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4, k2 · 4→c5, c6

## s6 — The tree withers
- 배경: bg-02
- 등장: magical-tree withered-brown [0.6, 0.6]; Apuu sigh [0.3, 0.7]; neighbour idle [0.8, 0.7]
- 카메라: k1 zoom-in magical-tree 1.0x → 1.3x 1500ms; k2 zoom-out magical-tree 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose magical-tree withered-brown
  - c2: enter Apuu from left, pose sigh
  - c3: enter neighbour from right, pose idle
  - c4: emphasise magical-tree withered-brown
  - c5: fx sad sound
- 문장 (Int1):
  1. "The tree turned brown and withered." — c1, k1
  2. "The greedy neighbour was left with nothing at all." — c3
  3. "Sharing makes things grow, and greed loses all." — c5, k2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3 · 3→c2, c5
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2, c4 · 4→c5, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the tree keep giving fruit forever?' · 선택지: Yes, No · 정답: No · 힌트: The neighbour watches with greedy eyes.
- i2: tap, after s2 — 'Tap Apuu to hear him whisper to the tree.' · 대상: Apuu · 반응: whisper react
- i3: tap, after s4 — 'Tap the birds to see them feast.' · 대상: birds · 반응: feast react
- i4: quiz, after s5 — 'What did the greedy neighbour do with all the fruit?' · 선택지: Shared it, Took it all, Planted it · 정답: Took it all · 힌트: He carried them all home.
- i5: tap, after s6 — 'Tap Apuu to hear his sad sigh.' · 대상: Apuu · 반응: sigh react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s2 나뭇잎 반짝이는 소리, s3 열매 맺히는 소리, s4 새 지저귀는 소리, s5 이웃 고함 소리, s6 슬픈 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 poor farmer's hut exterior; bg-02 field with magical tree; bg-03 village street
- 인물 포즈: Apuu idle, dig, share, whisper, smile, carry, sigh; neighbour idle, watch, shout, pick, run, smile; birds feast
- 핵심 사물: magical-tree small-shiny; magical-tree fruit-bearing; magical-tree heavy-with-fruit; magical-tree bare; magical-tree withered-brown
- 총 파일 수: 22개 (상한 24개)
