# man-and-satyr — The Man and the Satyr — 연출 가이드

*교훈: Do not trust those who blow hot and cold. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷을 입은 남자 · 포즈: idle, walk, blow-hands, blow-soup, leave
- satyr — 외형: 뿔과 털 다리가 있는 반인반수 · 포즈: idle, smile, lead, stand, point-away, frown

## 사물 시트
- 없음

## s1 — The meeting
- 배경: bg-01
- 등장: man walk [0.2, 0.7]; satyr idle [0.7, 0.7]
- 카메라: k1 zoom-in satyr 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose walk
  - c2: enter satyr from right, pose idle
  - c3: pose man idle
  - c4: pose satyr smile
- 문장 (Int1):
  1. "One cold morning, a man walked through a dark wood." — c1
  2. "There he met a satyr with horns and hairy legs." — c2, c3
  3. "'You look cold, my friend,' said the satyr." — c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c4, k1

## s2 — Warming hands
- 배경: bg-01
- 등장: man blow-hands [0.4, 0.65]; satyr idle [0.6, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose man blow-hands
  - c2: pose satyr idle
  - c3: pose man idle
  - c4: emphasise satyr idle
- 문장 (Int1):
  1. "The man blew on his hands to keep them warm." — c1, k1
  2. "'Why do you blow like that?' asked the satyr." — c2, c4
  3. "'My breath warms my cold hands,' the man said." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3

## s3 — Cave invitation
- 배경: bg-02
- 등장: satyr lead [0.3, 0.7]; man walk [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move satyr to [0.3, 0.7], pose lead
  - c2: move man to [0.5, 0.7], pose walk
  - c3: pose satyr smile
  - c4: fx warm glow
- 문장 (Int1):
  1. "The satyr smiled and led the man to his cave." — c1, c3
  2. "The cave was warm and safe from the cold." — c4, k1
  3. "'Sit down and I will make hot soup,' said the satyr." — c3
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1, c3
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c3

## s4 — Blowing on soup
- 배경: bg-03
- 등장: man blow-soup [0.4, 0.65]; satyr idle [0.6, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose man blow-soup
  - c2: pose satyr idle
  - c3: pose man idle
  - c4: pose satyr frown
- 문장 (Int1):
  1. "Soon the man held a bowl of very hot soup." — c1
  2. "He blew on it to make the soup cool." — c1
  3. "'My breath cools my hot soup,' said the man." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c4 · 4→c3

## s5 — Sent away
- 배경: bg-03
- 등장: satyr stand [0.4, 0.6]; man leave [0.6, 0.7]
- 카메라: k1 zoom-out man 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose satyr stand
  - c2: pose satyr point-away
  - c3: move man to [0.8, 0.7], pose leave
  - c4: pose satyr frown
- 문장 (Int1):
  1. "The satyr stood up and opened the cave door." — c1
  2. "'Your mouth blows hot and cold, so I cannot trust you,' he said." — c2
  3. "He sent the man back into the cold alone." — c3, c4, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the satyr do when the man blows on hot soup?' · 선택지: Welcome him, Send him away · 정답: Send him away · 힌트: The satyr watches closely.
- i2: tap, after s3 — 'Tap the satyr to see him smile.' · 대상: satyr · 반응: smile react
- i3: tap, after s4 — 'Tap the man to see him blow on the soup.' · 대상: man · 반응: blow-soup react
- i4: quiz, after s5 — 'Why did the satyr send the man away?' · 선택지: The soup was cold, The man blew hot and cold, The cave was too small · 정답: The man blew hot and cold · 힌트: The satyr said, 'Your mouth blows hot and cold.'

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 엄한 목소리
- 효과음: s2 바람 부는 소리, s4 수프 불기 소리, s5 문 열리는 소리

## 일러스트 명세
- 배경 (3장): bg-01 cold dark wood; bg-02 cave entrance in wood; bg-03 warm cave interior with fire
- 인물 포즈: man idle, walk, blow-hands, blow-soup, leave; satyr idle, smile, lead, stand, point-away, frown
- 핵심 사물: 없음
- 총 파일 수: 14개 (상한 24개)
