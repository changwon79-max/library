# friends-lower-a-man — Friends Lower a Man Through the Roof — 연출 가이드

*교훈: Good friends bring us to Jesus. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, teach, speak, smile
- sick-man — 외형: 침상에 누운 남자 · 포즈: lie, stand, walk-home
- friends — 외형: 침상을 든 네 친구 · 포즈: carry-mat, climb, lower-mat, cheer
- crowd — 외형: 집 안팎의 사람들 · 포즈: listen, amazed

## 사물 시트
- mat — 상태: carried → lowered
- roof — 상태: closed → open

## s1 — A crowded house
- 배경: bg-01
- 등장: jesus teach [0.45, 0.72]; crowd listen [0.7, 0.82]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus teach
  - c2: pose crowd listen
- 문장 (Int1):
  1. "Jesus returned to Capernaum and taught in a house." — c1, k1
  2. "So many people gathered that there was no room." — c2
  3. "People even stood outside the door listening." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s2 — Four good friends
- 배경: bg-03
- 등장: friends carry-mat [0.5, 0.78]; sick-man lie [0.5, 0.68]; mat carried [0.5, 0.72]; jesus idle [0.12, 0.73]; crowd listen [0.88, 0.73]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter friends from left, pose carry-mat
  - c2: pose sick-man lie
  - c3: enter jesus from left, pose idle
  - c4: enter crowd from right, pose listen
- 문장 (Int1):
  1. "Four friends carried a man who could not walk." — c1, c2
  2. "He lay still on a mat between them." — c2
  3. "But the crowd blocked the door completely." — c1, c4
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1, c4
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1, c4

## s3 — Through the roof
- 배경: bg-02
- 등장: friends lower-mat [0.5, 0.6]; mat lowered [0.5, 0.75]; roof open [0.5, 0.7]; jesus idle [0.12, 0.6]
- 카메라: k1 pan down 0.2
- 연출:
  - c1: pose friends climb
  - c2: emphasise roof open
  - c3: pose friends lower-mat
  - c4: enter jesus from left, pose idle
- 문장 (Int1):
  1. "So the friends climbed onto the flat roof." — c1
  2. "They dug a hole through the roof above Jesus." — c2, c4
  3. "Then they lowered the mat down slowly." — c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — Your sins are forgiven
- 배경: bg-01
- 등장: jesus speak [0.45, 0.72]; sick-man lie [0.62, 0.82]; crowd listen [0.82, 0.85]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose jesus smile
  - c2: pose jesus speak
  - c3: pose crowd listen
- 문장 (Int1):
  1. "When Jesus saw their faith, he smiled." — c1, k1
  2. "He said to the man, 'Your sins are forgiven.'" — c2
  3. "Some teachers wondered who could forgive sins." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Get up and walk
- 배경: bg-01
- 등장: jesus speak [0.4, 0.72]; sick-man stand [0.62, 0.75]; mat carried [0.12, 0.8]
- 카메라: k1 zoom-in sick-man 1.0x → 1.3x 1200ms
- 연출:
  - c1: pose jesus speak
  - c2: pose sick-man stand
  - c3: fx amazed gasps
  - c4: enter mat from fade
- 문장 (Int1):
  1. "Jesus said, 'Get up, take your mat and walk.'" — c1, c4
  2. "Immediately the man stood up on strong legs." — c2
  3. "He picked up his mat happily." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c2, c3

## s6 — Praising God
- 배경: bg-03
- 등장: sick-man walk-home [0.5, 0.78]; crowd amazed [0.75, 0.82]; friends cheer [0.3, 0.8]; mat carried [0.12, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: move sick-man to [0.7, 0.78], pose walk-home
  - c2: react crowd amazed
  - c3: react friends cheer
  - c4: enter mat from fade
- 문장 (Int1):
  1. "The man walked home carrying his mat." — c1, c4
  2. "Everyone was amazed at what they saw." — c2, k1
  3. "They praised God, saying, 'This is wonderful!'" — c2, c3
- Starter 연결: 1→c2, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the friends.' · 대상: friends · 반응: carry-mat react
- i2: predict, after s3 — 'What will the friends do on the roof?' · 선택지: lower their friend to Jesus / go home again · 정답: lower their friend to Jesus · 힌트: They will not give up.
- i3: tap, after s5 — 'Tap the man.' · 대상: sick-man · 반응: stand react
- i4: quiz, after s6 — 'How did the man leave the house?' · 선택지: walking and carrying his mat / lying on his mat · 정답: walking and carrying his mat · 힌트: Jesus healed him completely.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 지붕 파는 소리, s6 놀람과 찬양

## 일러스트 명세
- 배경 (3장): bg-01 사람 가득한 집 안; bg-02 평평한 지붕 위; bg-03 집 앞 길
- 인물 포즈: jesus idle, teach, speak, smile; sick-man lie, stand, walk-home; friends carry-mat, climb, lower-mat, cheer; crowd listen, amazed
- 핵심 사물: mat carried; mat lowered; roof closed; roof open
- 총 파일 수: 20개 (상한 24개)
