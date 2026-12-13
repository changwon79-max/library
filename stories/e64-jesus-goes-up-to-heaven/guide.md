# jesus-goes-up-to-heaven — Jesus Goes Up to Heaven — 연출 가이드

*교훈: Jesus will come again, so tell everyone about him. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 옷 · 포즈: speak, bless, rise, smile
- friends — 외형: 예수님의 친구들 무리 · 포즈: listen, look-up, happy, pray
- angels — 외형: 밝은 흰 옷의 천사 두 명 · 포즈: idle, speak

## 사물 시트
- cloud — 상태: near → covering

## s1 — Jesus teaches his friends
- 배경: bg-01
- 등장: jesus speak [0.4, 0.72]; friends listen [0.7, 0.75]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose jesus speak
  - c2: pose friends listen
  - c3: pose jesus smile
- 문장 (Int1):
  1. "After Jesus came alive again, he stayed with his friends." — c1
  2. "For many days, he taught them about God's kingdom." — c1, c2
  3. "His friends listened carefully to every word he said." — c2, k1
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, k1

## s2 — Wait for the gift
- 배경: bg-01
- 등장: jesus speak [0.4, 0.72]; friends listen [0.7, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus speak
  - c2: pose friends listen
  - c3: fx soft warm light in the room
- 문장 (Int1):
  1. "'Do not leave Jerusalem yet,' Jesus told them." — c1
  2. "'Wait for the gift my Father promised you.'" — c1, c2, k1
  3. "'The Holy Spirit will come and give you power.'" — c1, c3
- Starter 연결: 1→c1, k1 · 2→c1, c3
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c1, c3, k1 · 3→c1, c2

## s3 — Jesus rises to heaven
- 배경: bg-02
- 등장: jesus bless [0.5, 0.65]; friends listen [0.5, 0.82]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter jesus from left, pose speak
  - c2: pose jesus bless
  - c3: move jesus to [0.5, 0.35], pose rise
  - c4: pose friends look-up
- 문장 (Int1):
  1. "Jesus led his friends out to a green hill." — c1
  2. "He lifted his hands and blessed them all." — c2
  3. "Then he rose slowly up into heaven." — c3, c4, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c2 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — The cloud hides him
- 배경: bg-02
- 등장: cloud covering [0.5, 0.3]; friends look-up [0.5, 0.82]; jesus speak [0.12, 0.82]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: enter cloud from fade
  - c2: emphasise cloud covering
  - c3: pose friends look-up
  - c4: fx quiet wind on the hill
  - c5: enter jesus from left, pose speak
- 문장 (Int1):
  1. "A bright cloud came and hid Jesus from sight." — c1, c2, c5
  2. "His friends stood still, looking up into the sky." — c3
  3. "They did not want to stop watching him." — c3, c4
- Starter 연결: 1→c2, c5 · 2→c3
- Easy 연결: 1→c1, c2, c5 · 2→c3, k1
- Int2 연결: 1→c1, c2, c5 · 2→c3 · 3→c3, c4

## s5 — Jesus will come again
- 배경: bg-02
- 등장: angels idle [0.35, 0.7]; friends look-up [0.68, 0.78]; cloud near [0.6, 0.25]; jesus speak [0.12, 0.74]
- 카메라: k1 zoom-in angels 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter angels from fade, pose idle
  - c2: pose angels speak
  - c3: pose friends happy
  - c4: enter jesus from left, pose speak
- 문장 (Int1):
  1. "Suddenly, two angels in white stood beside them." — c1
  2. "'Why do you stand looking at the sky?'" — c2
  3. "'Jesus will come back in the same way.'" — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1 · 2→c2, k1, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, c4

## s6 — Back to Jerusalem with joy
- 배경: bg-03
- 등장: friends happy [0.5, 0.75]; jesus speak [0.12, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter friends from left, pose happy
  - c2: pose friends pray
  - c3: pose friends happy
  - c4: enter jesus from left, pose speak
- 문장 (Int1):
  1. "The friends walked back to Jerusalem full of joy." — c1, k1
  2. "They prayed together while they waited for God's gift." — c2
  3. "And they told everyone the good news about Jesus." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Jesus.' · 대상: jesus · 반응: smile react
- i2: predict, after s3 — 'What will happen next?' · 선택지: A cloud will hide Jesus / Jesus will walk home · 정답: A cloud will hide Jesus · 힌트: Look at the sky above the hill.
- i3: tap, after s4 — 'Tap the cloud.' · 대상: cloud · 반응: covering react
- i4: quiz, after s6 — 'What did the angels promise?' · 선택지: Jesus will come again / Jesus will stay away · 정답: Jesus will come again · 힌트: Remember the two angels in white.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 부드러운 바람 소리, s6 기쁜 발걸음 소리

## 일러스트 명세
- 배경 (3장): bg-01 친구들이 모이는 집 안 빈 방; bg-02 하늘이 넓게 보이는 초록 언덕; bg-03 예루살렘으로 이어지는 길과 성벽
- 인물 포즈: jesus speak, bless, rise, smile; friends listen, look-up, happy, pray; angels idle, speak
- 핵심 사물: cloud near; cloud covering
- 총 파일 수: 15개 (상한 24개)
