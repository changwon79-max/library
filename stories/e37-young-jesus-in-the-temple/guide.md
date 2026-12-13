# young-jesus-in-the-temple — Young Jesus in the Temple — 연출 가이드

*교훈: Jesus loved God's house and God's word. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- young-jesus — 외형: 갈색 머리의 소년, 단순한 옷 · 포즈: idle, sit, speak, smile
- mary — 외형: 긴 갈색 머리, 파란 옷 · 포즈: idle, worried, smile
- joseph — 외형: 짧은 수염의 남자, 갈색 옷 · 포즈: idle, worried, smile
- teachers — 외형: 두루마리를 든 선생님들 무리 · 포즈: idle, amazed

## 사물 시트
- scroll — 상태: open
- temple — 상태: tall

## s1 — Going to the festival
- 배경: bg-01
- 등장: young-jesus idle [0.45, 0.75]; mary idle [0.3, 0.75]; joseph idle [0.6, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter young-jesus from left, pose idle
  - c2: enter mary from left, pose idle
  - c3: enter joseph from left, pose idle
  - c4: fx happy travelling sounds
  - c5: react young-jesus
- 문장 (Int1):
  1. "Every year, Jesus' family went to Jerusalem for the festival." — c2, c3
  2. "When Jesus was twelve years old, they went again." — c1
  3. "Many families travelled together, singing on the road." — c4, k1, c5
- Starter 연결: 1→c1 · 2→c1, c2, c3, c5
- Easy 연결: 1→c1 · 2→c1, c2, c3, c5
- Int2 연결: 1→c2, c3 · 2→c1 · 3→c4, k1, c5

## s2 — Jesus stays behind
- 배경: bg-02
- 등장: young-jesus idle [0.5, 0.75]; temple tall [0.75, 0.55]; mary idle [0.12, 0.75]; joseph idle [0.35, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose young-jesus idle
  - c2: emphasise temple tall
  - c3: fx festival crowd sounds
  - c4: enter mary from left, pose idle
  - c5: enter joseph from left, pose idle
- 문장 (Int1):
  1. "After the festival, the families started for home." — c3
  2. "Mary and Joseph thought Jesus was with their friends." — c3, c4, c5, k1
  3. "But Jesus had stayed behind in Jerusalem." — c1, c2
- Starter 연결: 1→c3, k1 · 2→c1, c2
- Easy 연결: 1→c3, k1 · 2→c1, c2
- Int2 연결: 1→c3 · 2→c3, c4, c5, k1 · 3→c1, c2

## s3 — Searching for Jesus
- 배경: bg-01
- 등장: mary worried [0.4, 0.75]; joseph worried [0.6, 0.75]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter mary from right, pose worried
  - c2: enter joseph from right, pose worried
  - c3: fx worried voices calling
  - c4: react mary
- 문장 (Int1):
  1. "That evening, Mary and Joseph looked for Jesus." — c1, c2
  2. "He was not with their friends or family." — c3
  3. "Worried, they hurried back to Jerusalem to search." — c1, c2, k1, c4
- Starter 연결: 1→c1, c2, c3 · 2→c1, c2, c4
- Easy 연결: 1→c1, c2 · 2→c1, c2, k1, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c1, c2, k1, c4

## s4 — Found in the temple
- 배경: bg-03
- 등장: young-jesus sit [0.5, 0.75]; teachers idle [0.7, 0.75]; scroll open [0.65, 0.65]
- 카메라: k1 zoom-in young-jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose young-jesus sit
  - c2: enter teachers from right, pose idle
  - c3: emphasise scroll open
- 문장 (Int1):
  1. "After three days, they found Jesus in the temple." — c1, k1
  2. "He was sitting among the teachers, listening to them." — c2
  3. "He asked them questions about God's word." — c3
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — In my Father's house
- 배경: bg-03
- 등장: mary worried [0.35, 0.75]; young-jesus speak [0.55, 0.75]; joseph idle [0.75, 0.75]
- 카메라: k1 zoom-in mary 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter mary from left, pose worried
  - c2: pose young-jesus speak
  - c3: pose mary smile
- 문장 (Int1):
  1. "'Son, why did you stay?' asked Mary, still worried." — c1, k1
  2. "Jesus answered, 'I must be in my Father's house.'" — c2
  3. "Mary kept all these words in her heart." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Growing up in Nazareth
- 배경: bg-04
- 등장: young-jesus smile [0.5, 0.75]; mary smile [0.35, 0.75]; joseph smile [0.65, 0.75]
- 카메라: k1 zoom-out young-jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose young-jesus smile
  - c2: pose mary smile
  - c3: pose joseph smile
  - c4: fx warm home sounds
- 문장 (Int1):
  1. "Jesus went home to Nazareth with Mary and Joseph." — c1, c2, c3
  2. "He obeyed them and grew up strong." — c1
  3. "God and people were pleased with him." — c1, k1
- Starter 연결: 1→c1, c2, c3 · 2→c1
- Easy 연결: 1→c1, c2, c3 · 2→c1
- Int2 연결: 1→c1, c2, c3 · 2→c1 · 3→c1, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap young Jesus.' · 대상: young-jesus · 반응: smile react
- i2: predict, after s3 — 'Where is Jesus?' · 선택지: in the temple / on the road home · 정답: in the temple · 힌트: He loved God's house.
- i3: tap, after s4 — 'Tap the scroll.' · 대상: scroll · 반응: open react
- i4: quiz, after s6 — 'How old was Jesus in this story?' · 선택지: twelve years old / five years old · 정답: twelve years old · 힌트: He was nearly a young man.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 길 위의 노래, s4 조용한 성전

## 일러스트 명세
- 배경 (4장): bg-01 언덕길; bg-02 예루살렘 거리와 성전; bg-03 성전 안뜰; bg-04 나사렛 집 앞
- 인물 포즈: young-jesus idle, sit, speak, smile; mary idle, worried, smile; joseph idle, worried, smile; teachers idle, amazed
- 핵심 사물: scroll open; temple tall
- 총 파일 수: 18개 (상한 24개)
