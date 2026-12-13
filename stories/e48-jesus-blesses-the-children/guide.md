# jesus-blesses-the-children — Jesus Blesses the Children — 연출 가이드

*교훈: Jesus loves children; come to him. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, welcome, hold-child, bless
- children — 외형: 작은 아이들 무리 · 포즈: come, sad, laugh, skip
- disciples — 외형: 예수님의 친구들 · 포즈: stand, scold, listen

## 사물 시트
- tree — 상태: shady

## s1 — Children come to Jesus
- 배경: bg-01
- 등장: children come [0.4, 0.8]; jesus idle [0.65, 0.72]; tree shady [0.2, 0.6]
- 카메라: k1 zoom-in children 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter children from left, pose come
  - c2: pose jesus idle
- 문장 (Int1):
  1. "One day, parents brought their little children to Jesus." — c1, k1
  2. "They wanted him to touch and bless them." — c1
  3. "The children came happily, holding their parents' hands." — c1
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c1

## s2 — Go away
- 배경: bg-01
- 등장: disciples scold [0.55, 0.75]; children sad [0.35, 0.82]; jesus idle [0.88, 0.78]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose disciples scold
  - c2: pose children sad
  - c3: enter jesus from right, pose idle
- 문장 (Int1):
  1. "But the disciples scolded the parents sharply." — c1
  2. "'Go away! Jesus is too busy,' they said." — c1, c3, k1
  3. "The little children looked sad and disappointed." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, c3, k1 · 2→c1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## s3 — Let them come
- 배경: bg-01
- 등장: jesus welcome [0.6, 0.72]; children come [0.4, 0.8]; disciples listen [0.8, 0.78]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1200ms
- 연출:
  - c1: pose jesus welcome
  - c2: move children to [0.5, 0.8], pose come
  - c3: pose disciples listen
- 문장 (Int1):
  1. "When Jesus saw this, he was displeased." — c1
  2. "'Let the little children come to me,' he said." — c1, c2
  3. "'Do not stop them, for God's kingdom is theirs.'" — c1
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c3

## s4 — Blessing each child
- 배경: bg-01
- 등장: jesus hold-child [0.55, 0.72]; children laugh [0.45, 0.82]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose jesus hold-child
  - c2: pose jesus bless
  - c3: react children laugh
- 문장 (Int1):
  1. "Jesus gathered the children into his arms lovingly." — c1, k1
  2. "He placed his hands on each little head." — c2
  3. "He blessed every child, one by one." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s5 — Like a little child
- 배경: bg-01
- 등장: jesus welcome [0.55, 0.72]; disciples listen [0.78, 0.78]; children laugh [0.4, 0.82]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus welcome
  - c2: pose disciples listen
  - c3: react children laugh
- 문장 (Int1):
  1. "'Truly I tell you,' Jesus said to everyone." — c1, k1
  2. "'Receive God's kingdom like a little child.'" — c1
  3. "Children trust simply and love with happy hearts." — c3
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3

## s6 — Joyful hearts
- 배경: bg-01
- 등장: children skip [0.45, 0.82]; jesus bless [0.65, 0.72]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: move children to [0.3, 0.82], pose skip
  - c2: pose jesus bless
  - c3: fx children's laughter
- 문장 (Int1):
  1. "The children skipped home, laughing with great joy." — c1, c3
  2. "Their parents thanked Jesus with happy hearts." — c1
  3. "Jesus loves every child who comes to him." — c2
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the children.' · 대상: children · 반응: come react
- i2: predict, after s2 — 'What will Jesus say?' · 선택지: let the children come / send the children away · 정답: let the children come · 힌트: Jesus loves children.
- i3: tap, after s4 — 'Tap Jesus.' · 대상: jesus · 반응: bless react
- i4: quiz, after s6 — 'Who does God's kingdom belong to?' · 선택지: people like little children / only important people · 정답: people like little children · 힌트: Remember Jesus' words.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s6 아이들 웃음소리

## 일러스트 명세
- 배경 (1장): bg-01 큰 나무 그늘 아래 마을 길
- 인물 포즈: jesus idle, welcome, hold-child, bless; children come, sad, laugh, skip; disciples stand, scold, listen
- 핵심 사물: tree shady
- 총 파일 수: 13개 (상한 24개)
