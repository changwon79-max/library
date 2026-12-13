# jesus-heals-a-blind-man — Jesus Heals a Blind Man — 연출 가이드

*교훈: Jesus hears us when we call. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, walk, call, heal
- bartimaeus — 외형: 낡은 겉옷을 입은 남자 · 포즈: sit, shout, jump-up, see, follow
- crowd — 외형: 길을 걷는 많은 사람들 · 포즈: walk, scold, cheer

## 사물 시트
- cloak — 상태: worn → thrown-off

## s1 — By the road
- 배경: bg-01
- 등장: bartimaeus sit [0.4, 0.78]; cloak worn [0.4, 0.7]; crowd walk [0.88, 0.78]
- 카메라: k1 zoom-in bartimaeus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose bartimaeus sit
  - c2: fx distant footsteps and voices
  - c3: enter crowd from right, pose walk
- 문장 (Int1):
  1. "Near Jericho, a blind man sat beside the road." — c1, k1
  2. "His name was Bartimaeus, and he begged for coins." — c1
  3. "Every day he listened to people passing by." — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s2 — Jesus is passing
- 배경: bg-01
- 등장: bartimaeus shout [0.35, 0.78]; crowd walk [0.65, 0.75]; jesus walk [0.55, 0.72]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: move crowd to [0.5, 0.75], pose walk
  - c2: pose bartimaeus shout
  - c3: fx crowd noise growing
- 문장 (Int1):
  1. "One day Bartimaeus heard a great crowd coming." — c1, c3
  2. "'Jesus of Nazareth is passing by,' someone told him." — c1
  3. "He shouted, 'Jesus, Son of David, have mercy on me!'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c1 · 3→c2

## s3 — Shouting louder
- 배경: bg-01
- 등장: bartimaeus shout [0.4, 0.78]; crowd scold [0.65, 0.75]
- 카메라: k1 zoom-out bartimaeus 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose crowd scold
  - c2: emphasise bartimaeus shout
- 문장 (Int1):
  1. "Many people scolded him and told him to be quiet." — c1
  2. "But Bartimaeus would not stop calling for help." — c2
  3. "He shouted even louder, 'Son of David, have mercy!'" — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s4 — Jesus calls him
- 배경: bg-02
- 등장: jesus call [0.6, 0.72]; bartimaeus jump-up [0.35, 0.75]; cloak thrown-off [0.3, 0.85]
- 카메라: k1 zoom-in bartimaeus 1.0x → 1.3x 1200ms
- 연출:
  - c1: pose jesus call
  - c2: pose bartimaeus jump-up
  - c3: move bartimaeus to [0.5, 0.74], pose jump-up
- 문장 (Int1):
  1. "Jesus stopped and said, 'Call him to me.'" — c1
  2. "'Cheer up! Jesus is calling you,' they said." — c2
  3. "Throwing off his cloak, Bartimaeus jumped up eagerly." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — I want to see
- 배경: bg-02
- 등장: jesus heal [0.55, 0.72]; bartimaeus sit [0.42, 0.76]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus idle
  - c2: pose bartimaeus sit
  - c3: pose jesus heal
- 문장 (Int1):
  1. "'What do you want me to do?' Jesus asked." — c1, k1
  2. "'Teacher, I want to see again,' Bartimaeus replied." — c2
  3. "'Go,' said Jesus, 'your faith has healed you.'" — c3
- Starter 연결: 1→c2, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Following with joy
- 배경: bg-02
- 등장: bartimaeus see [0.45, 0.75]; jesus walk [0.62, 0.72]; crowd cheer [0.8, 0.78]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose bartimaeus see
  - c2: move bartimaeus to [0.55, 0.74], pose follow
  - c3: react crowd cheer
- 문장 (Int1):
  1. "Immediately Bartimaeus could see the world around him." — c1
  2. "He followed Jesus along the road with joy." — c2
  3. "He praised God, and everyone praised God too." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Bartimaeus.' · 대상: bartimaeus · 반응: shout react
- i2: predict, after s3 — 'Will Bartimaeus stop shouting?' · 선택지: no, he shouts louder / yes, he gives up · 정답: no, he shouts louder · 힌트: He really wants Jesus to hear.
- i3: tap, after s4 — 'Tap the cloak.' · 대상: cloak · 반응: thrown-off react
- i4: quiz, after s6 — 'What did Bartimaeus ask Jesus for?' · 선택지: to see again / for money · 정답: to see again · 힌트: Think about his eyes.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 군중 소리, s6 기쁨의 찬양

## 일러스트 명세
- 배경 (2장): bg-01 여리고 성 밖 길가; bg-02 마을로 이어지는 길
- 인물 포즈: jesus idle, walk, call, heal; bartimaeus sit, shout, jump-up, see, follow; crowd walk, scold, cheer
- 핵심 사물: cloak worn; cloak thrown-off
- 총 파일 수: 16개 (상한 24개)
