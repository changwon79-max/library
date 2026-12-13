# jesus-feeds-five-thousand — Jesus Feeds Five Thousand — 연출 가이드

*교훈: Jesus provides for everyone; share what you have. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, sit, hold-bread, break-bread
- andrew — 외형: 갈색 머리의 젊은 남자, 단순한 옷 · 포즈: idle, point, carry-basket
- boy — 외형: 작은 소년, 단순한 옷과 도시락 바구니 · 포즈: idle, give-lunch, smile
- crowd — 외형: 언덕에 앉은 많은 사람들 · 포즈: sit, eat, cheer

## 사물 시트
- bread — 상태: little → plenty
- fish — 상태: two → plenty
- basket — 상태: empty → full

## s1 — The hungry crowd
- 배경: bg-01
- 등장: jesus sit [0.4, 0.7]; crowd sit [0.7, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter crowd from right, pose sit
  - c2: pose jesus sit
  - c3: fx soft crowd murmur
- 문장 (Int1):
  1. "A great crowd followed Jesus because they saw his miracles." — c1
  2. "Jesus went up the hill and sat with his friends." — c2
  3. "He saw the crowd coming and felt love for them." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s2 — A boy's small lunch
- 배경: bg-02
- 등장: jesus idle [0.35, 0.7]; andrew point [0.55, 0.72]; boy idle [0.7, 0.78]; bread little [0.7, 0.62]; fish two [0.12, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter andrew from right, pose point
  - c2: enter boy from right, pose idle
  - c3: pose boy give-lunch
  - c4: enter fish from fade
- 문장 (Int1):
  1. "Andrew said, 'Here is a boy with five loaves.'" — c1, c2
  2. "'He also has two fish,' Andrew added quietly." — c2, c4, k1
  3. "The boy gave his lunch to Jesus gladly." — c3
- Starter 연결: 1→c2, k1 · 2→c2, c4
- Easy 연결: 1→c1, c2, k1 · 2→c2, c4
- Int2 연결: 1→c1, c2, c4 · 2→c1, k1 · 3→c3

## s3 — Jesus gives thanks
- 배경: bg-02
- 등장: jesus hold-bread [0.45, 0.7]; crowd sit [0.75, 0.82]; bread little [0.12, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose crowd sit
  - c2: pose jesus hold-bread
  - c3: pose jesus break-bread
  - c4: enter bread from fade
- 문장 (Int1):
  1. "Jesus told everyone to sit on the grass." — c1
  2. "He took the loaves and gave thanks to God." — c2
  3. "Then he broke the bread and shared it out." — c3, c4
- Starter 연결: 1→c2 · 2→c3, c4
- Easy 연결: 1→c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — Everyone eats
- 배경: bg-02
- 등장: crowd eat [0.55, 0.8]; andrew carry-basket [0.3, 0.72]; bread plenty [0.45, 0.65]; jesus idle [0.88, 0.76]; fish two [0.12, 0.8]; basket empty [0.65, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: move andrew to [0.6, 0.72], pose carry-basket
  - c2: pose crowd eat
  - c3: emphasise bread plenty
  - c4: enter jesus from right, pose idle
  - c5: enter fish from fade
  - c6: enter basket from fade
- 문장 (Int1):
  1. "Jesus' friends carried the food to every person." — c1, c4, k1
  2. "More than five thousand people ate that day." — c2
  3. "Everyone ate as much as they wanted." — c2, c3
- Starter 연결: 1→c2, c5, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c5, c6 · 2→c2, k1 · 3→c2, c3

## s5 — Twelve baskets left
- 배경: bg-02
- 등장: andrew carry-basket [0.4, 0.72]; basket full [0.65, 0.8]; jesus idle [0.25, 0.7]; bread little [0.88, 0.8]; fish two [0.12, 0.8]
- 카메라: k1 zoom-in andrew 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus idle
  - c2: move andrew to [0.65, 0.72], pose carry-basket
  - c3: emphasise basket full
  - c4: enter bread from fade
  - c5: enter fish from fade
- 문장 (Int1):
  1. "When everyone finished, much food was left over." — c3, k1
  2. "Jesus said, 'Gather the pieces, so nothing is wasted.'" — c1
  3. "They filled twelve baskets with the leftover bread." — c2, c3, c4
- Starter 연결: 1→c3, k1 · 2→c3
- Easy 연결: 1→c3, k1 · 2→c2, c3
- Int2 연결: 1→c3, k1 · 2→c1, c5 · 3→c2, c3, c4

## s6 — Amazed and thankful
- 배경: bg-01
- 등장: crowd cheer [0.6, 0.8]; jesus idle [0.35, 0.7]; boy smile [0.5, 0.78]
- 카메라: k1 zoom-out crowd 1.3x → 1.0x 2000ms
- 연출:
  - c1: react crowd cheer
  - c2: pose boy smile
  - c3: fx joyful cheering
- 문장 (Int1):
  1. "The people were amazed at what Jesus had done." — c1
  2. "'Surely Jesus is the one God promised,' they said." — c1
  3. "A small lunch, shared with love, fed everyone." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the boy.' · 대상: boy · 반응: smile react
- i2: predict, after s2 — 'What will Jesus do with the small lunch?' · 선택지: share it with everyone / keep it for himself · 정답: share it with everyone · 힌트: Jesus loves the hungry crowd.
- i3: tap, after s5 — 'Tap the basket.' · 대상: basket · 반응: full react
- i4: quiz, after s6 — 'How many baskets were left over?' · 선택지: twelve baskets / two baskets · 정답: twelve baskets · 힌트: Think about the pieces they gathered.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 사람들 웅성거림, s6 기쁨의 환호

## 일러스트 명세
- 배경 (2장): bg-01 호숫가 푸른 언덕; bg-02 언덕 위 넓은 풀밭
- 인물 포즈: jesus idle, sit, hold-bread, break-bread; andrew idle, point, carry-basket; boy idle, give-lunch, smile; crowd sit, eat, cheer
- 핵심 사물: bread little; bread plenty; fish two; fish plenty; basket empty; basket full
- 총 파일 수: 21개 (상한 24개)
