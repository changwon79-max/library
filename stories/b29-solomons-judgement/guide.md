# solomons-judgement — Solomon's Judgement — 연출 가이드

*교훈: A wise judge finds the truth. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Solomon — 외형: 왕좌에 앉은 지혜로운 왕 · 포즈: idle, think, command, rise
- first mother — 외형: 아기를 안고 간절히 호소하는 어머니 · 포즈: idle, hold-baby, plead, receive-baby
- second mother — 외형: 아기를 두고 다투는 또 다른 어머니 · 포즈: idle, hold-baby, argue, agree
- court — 외형: 왕좌 앞에 모인 신하들과 백성들 · 포즈: idle, gasp, marvel, cheer

## 사물 시트
- sword — 상태: sheathed → drawn → lowered
- baby — 상태: held-by-both → threatened → saved → returned

## s1 — The arrival
- 배경: bg-01
- 등장: Solomon idle [0.5, 0.3]; first mother hold-baby [0.3, 0.7]; second mother hold-baby [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Solomon from fade, pose idle
  - c2: enter first mother from left, pose hold-baby
  - c3: enter second mother from right, pose hold-baby
  - c4: pose baby held-by-both
- 문장 (Int1):
  1. "Two mothers hurried into King Solomon's palace one morning." — c1, c2, c3
  2. "Both of them held on to the same little baby." — c4
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2, c3 · 2→c4
- Int2 연결: 1→c1, c2, c3 · 2→c4

## s2 — The claims
- 배경: bg-01
- 등장: Solomon think [0.5, 0.3]; first mother hold-baby [0.3, 0.7]; second mother hold-baby [0.7, 0.7]; court idle [0.5, 0.5]
- 카메라: k1 focus Solomon 1.2x 1500ms
- 연출:
  - c1: pose Solomon think
  - c2: emphasise first mother hold-baby
  - c3: pose second mother argue
  - c4: react court gasp
- 문장 (Int1):
  1. "'The baby is mine, Your Majesty,' said the first mother." — c2
  2. "The second mother shook her head." — c3
  3. "'No, he is mine and I am his real mother.'" — c3, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, k1

## s3 — The plan
- 배경: bg-01
- 등장: Solomon think [0.5, 0.3]; first mother idle [0.3, 0.7]; second mother idle [0.7, 0.7]; court idle [0.5, 0.5]
- 카메라: k1 zoom-in Solomon 1.0x → 1.3x 2000ms
- 연출:
  - c1: pose Solomon think
  - c2: idle first mother idle
  - c3: idle second mother idle
  - c4: emphasise Solomon think
- 문장 (Int1):
  1. "Solomon thought for a long time." — c1, k1
  2. "Nobody could prove who the true mother was." — c2, c3
  3. "So the wise king had a clever idea." — c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s4 — The sword test
- 배경: bg-01
- 등장: Solomon command [0.5, 0.3]; first mother hold-baby [0.3, 0.7]; second mother hold-baby [0.7, 0.7]; court gasp [0.5, 0.5]
- 카메라: k1 focus sword 1.2x 1500ms
- 연출:
  - c1: pose Solomon command
  - c2: pose sword drawn
  - c3: react court gasp
  - c4: emphasise baby threatened
- 문장 (Int1):
  1. "Then Solomon called for a sword." — c1, c2
  2. "'Cut the baby in two,' he ordered." — c1, k1
  3. "'Each mother shall have one half.'" — c3, c4
- Starter 연결: 1→c1, c2 · 2→c1, k1
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1, k1 · 3→c3, c4

## s5 — The plea
- 배경: bg-01
- 등장: Solomon command [0.5, 0.3]; first mother plead [0.3, 0.7]; second mother agree [0.7, 0.7]; court marvel [0.5, 0.5]
- 카메라: k1 zoom-in first mother 1.0x → 1.3x 2000ms
- 연출:
  - c1: pose first mother plead
  - c2: pose baby saved
  - c3: pose second mother agree
  - c4: react court marvel
- 문장 (Int1):
  1. "The true mother cried out at once." — c1
  2. "'Please give the baby to her, Your Majesty.'" — c1, k1
  3. "'Only keep him safe and alive.'" — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2 · 4→c3, c4

## s6 — The judgement
- 배경: bg-01
- 등장: Solomon rise [0.5, 0.3]; first mother receive-baby [0.3, 0.7]; second mother idle [0.7, 0.7]; court cheer [0.5, 0.5]
- 카메라: k1 zoom-out Solomon 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Solomon rise
  - c2: pose baby returned
  - c3: pose first mother receive-baby
  - c4: react court cheer
  - c5: pose sword lowered
- 문장 (Int1):
  1. "Solomon smiled and handed the baby to her." — c1, c2, c3
  2. "'You begged for his life, so you are his mother,' he said." — c1, k1
  3. "All the people praised the wise young king." — c4
- Starter 연결: 1→c1, c2 · 2→c1, k1
- Easy 연결: 1→c1, c2, c3 · 2→c4
- Int2 연결: 1→c1, c2, c3 · 2→c1, k1 · 3→c4 · 4→c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will Solomon do to find the real mother?' · 선택지: Cut the baby, Ask a witness, Wait longer · 정답: Cut the baby · 힌트: Solomon thinks of a clever test.
- i2: tap, after s4 — 'Tap the sword to see it drawn.' · 대상: sword · 반응: drawn react
- i3: tap, after s5 — 'Tap the first mother to see her plead.' · 대상: first mother · 반응: plead react
- i4: quiz, after s6 — 'Why did Solomon give the baby to the first mother?' · 선택지: She shouted louder, She wanted the baby safe, She had a witness · 정답: She wanted the baby safe · 힌트: She begged for the baby's life.

## 오디오
- 내레이션: 영국식 영어, 차분하고 지혜로운 목소리
- 효과음: s4 검 뽑는 소리, s6 환호 소리

## 일러스트 명세
- 배경 (1장): bg-01 palace throne room
- 인물 포즈: Solomon idle, think, command, rise; first mother idle, hold-baby, plead, receive-baby; second mother idle, hold-baby, argue, agree; court idle, gasp, marvel, cheer
- 핵심 사물: sword sheathed; sword drawn; sword lowered; baby held-by-both; baby threatened; baby saved; baby returned
- 총 파일 수: 24개 (상한 24개)
