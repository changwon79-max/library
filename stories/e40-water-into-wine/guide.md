# water-into-wine — Water into Wine — 연출 가이드

*교훈: Jesus cares about our joy. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 옷 · 포즈: idle, speak, smile
- mary — 외형: 긴 갈색 머리, 파란 옷 · 포즈: idle, speak, smile
- servants — 외형: 항아리를 드는 하인들 무리 · 포즈: idle, work, amazed
- master — 외형: 잔치를 맡은 책임자 · 포즈: idle, taste, amazed
- groom — 외형: 잔치 옷을 입은 신랑 · 포즈: idle, smile

## 사물 시트
- jars — 상태: empty → water → wine
- cup — 상태: full

## s1 — A wedding in Cana
- 배경: bg-01
- 등장: jesus idle [0.4, 0.75]; mary idle [0.55, 0.75]; groom smile [0.75, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter jesus from left, pose idle
  - c2: enter mary from left, pose idle
  - c3: pose groom smile
  - c4: fx wedding music and laughter
- 문장 (Int1):
  1. "There was a wedding in the village of Cana." — c4, k1
  2. "Jesus and his mother Mary were invited guests." — c1, c2
  3. "Everyone was eating, drinking and celebrating together." — c3, c4
- Starter 연결: 1→c4 · 2→c1, c2
- Easy 연결: 1→c4 · 2→c1, c2
- Int2 연결: 1→c4, k1 · 2→c1, c2 · 3→c3, c4

## s2 — The wine runs out
- 배경: bg-01
- 등장: mary speak [0.45, 0.75]; jesus idle [0.6, 0.75]; jars empty [0.8, 0.75]; groom idle [0.12, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose mary speak
  - c2: pose jesus idle
  - c3: emphasise jars empty
  - c4: enter groom from left, pose idle
- 문장 (Int1):
  1. "But during the feast, the wine ran out." — c3
  2. "Mary came to Jesus and told him quietly." — c1, k1
  3. "'They have no more wine,' she said." — c1, c2
- Starter 연결: 1→c3, k1 · 2→c1, c2
- Easy 연결: 1→c3, k1 · 2→c1, c2
- Int2 연결: 1→c3 · 2→c3, c4, k1 · 3→c1, c2

## s3 — Fill the jars with water
- 배경: bg-02
- 등장: jesus speak [0.35, 0.75]; servants work [0.6, 0.75]; jars water [0.8, 0.75]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jesus speak
  - c2: pose servants work
  - c3: emphasise jars water
  - c4: fx pouring water
- 문장 (Int1):
  1. "Nearby stood six big stone jars for water." — c3
  2. "'Fill the jars with water,' Jesus told the servants." — c1
  3. "They filled every jar right to the top." — c2, c4, k1
- Starter 연결: 1→c1 · 2→c2, c4, k1
- Easy 연결: 1→c1 · 2→c2, c4, k1
- Int2 연결: 1→c3 · 2→c1 · 3→c2, c4, k1

## s4 — Take some to the master
- 배경: bg-02
- 등장: servants idle [0.45, 0.75]; master idle [0.7, 0.75]; cup full [0.58, 0.65]; jesus idle [0.12, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose servants idle
  - c2: enter master from right, pose idle
  - c3: emphasise cup full
  - c4: enter jesus from left, pose idle
- 문장 (Int1):
  1. "Then Jesus said, 'Draw some out now.'" — c1, c4
  2. "'Take it to the master of the feast.'" — c2, c3, k1
  3. "The servants did exactly as Jesus said." — c1
- Starter 연결: 1→c1 · 2→c1, c2, c4
- Easy 연결: 1→c1, c4 · 2→c1, c2
- Int2 연결: 1→c1, c2, c4 · 2→c2, c3, k1 · 3→c1

## s5 — The best wine
- 배경: bg-01
- 등장: master taste [0.5, 0.75]; groom idle [0.7, 0.75]; cup full [0.58, 0.65]
- 카메라: k1 zoom-in master 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose master taste
  - c2: pose master amazed
  - c3: pose groom smile
- 문장 (Int1):
  1. "The master tasted it, and his eyes opened wide." — c1, k1
  2. "The water had become the finest wine!" — c2
  3. "'You saved the best wine until now!' he cried." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s6 — Jesus' first miracle
- 배경: bg-01
- 등장: jesus smile [0.4, 0.75]; mary smile [0.55, 0.75]; servants amazed [0.75, 0.75]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jesus smile
  - c2: pose mary smile
  - c3: pose servants amazed
  - c4: fx joyful celebration
- 문장 (Int1):
  1. "This was the first miracle Jesus did." — c1
  2. "He showed his glory at the wedding feast." — c4, k1
  3. "And his disciples believed in him." — c3
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c4, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Mary.' · 대상: mary · 반응: smile react
- i2: predict, after s3 — 'What will happen to the water?' · 선택지: it will become wine / it will spill everywhere · 정답: it will become wine · 힌트: Jesus told the servants to fill the jars.
- i3: tap, after s4 — 'Tap the cup.' · 대상: cup · 반응: full react
- i4: quiz, after s6 — 'What did Jesus turn the water into?' · 선택지: wine / milk · 정답: wine · 힌트: It was the best the master had tasted.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 잔치 음악, s3 물 붓는 소리

## 일러스트 명세
- 배경 (2장): bg-01 잔치 방; bg-02 큰 돌항아리가 있는 마당
- 인물 포즈: jesus idle, speak, smile; mary idle, speak, smile; servants idle, work, amazed; master idle, taste, amazed; groom idle, smile
- 핵심 사물: jars empty; jars water; jars wine; cup full
- 총 파일 수: 20개 (상한 24개)
