# good-samaritan — The Good Samaritan — 연출 가이드

*교훈: Love your neighbour and help anyone in need. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리의 남자, 단순한 옷 · 포즈: idle, teach, smile
- teacher — 외형: 두루마리를 든 남자 · 포즈: ask, listen
- man — 외형: 여행 옷을 입은 남자 · 포즈: walk, hurt, rest
- priest — 외형: 긴 옷을 입은 남자 · 포즈: walk, pass-by
- levite — 외형: 단순한 옷을 입은 남자 · 포즈: walk, pass-by
- samaritan — 외형: 여행 옷을 입은 남자, 물병을 멘 모습 · 포즈: walk, help, lift
- donkey — 외형: 작은 회색 당나귀 · 포즈: idle, walk

## 사물 시트
- oil — 상태: bottle → poured
- donkey-saddle — 상태: empty → carrying

## s1 — Who is my neighbour?
- 배경: bg-01
- 등장: jesus teach [0.4, 0.75]; teacher ask [0.65, 0.75]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter teacher from right, pose ask
  - c2: pose jesus teach
  - c3: enter man from left, pose walk
- 문장 (Int1):
  1. "A teacher asked Jesus, 'Who is my neighbour?'" — c1, k1
  2. "Jesus answered by telling him a story." — c2
  3. "'Listen,' said Jesus. 'A man was travelling.'" — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — Hurt on the road
- 배경: bg-02
- 등장: man hurt [0.5, 0.8]
- 카메라: k1 zoom-in man 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter man from left, pose walk
  - c2: pose man hurt
  - c3: fx quiet wind, no other sound
- 문장 (Int1):
  1. "A man travelled from Jerusalem down to Jericho." — c1
  2. "Robbers stopped him, took everything, and hurt him." — c2
  3. "They left him lying beside the road." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s3 — Two men pass by
- 배경: bg-02
- 등장: man hurt [0.5, 0.8]; priest walk [0.25, 0.7]; levite walk [0.75, 0.7]
- 카메라: k1 zoom-out man 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter priest from left, pose walk
  - c2: pose priest pass-by
  - c3: enter levite from right, pose walk
  - c4: pose levite pass-by
- 문장 (Int1):
  1. "Soon a priest came along the road." — c1
  2. "He saw the hurt man but passed by." — c2
  3. "A Levite came too, and he also passed by." — c4, k1
- Starter 연결: 1→c1 · 2→c4, k1
- Easy 연결: 1→c1 · 2→c4, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c4, k1

## s4 — The Samaritan stops
- 배경: bg-02
- 등장: samaritan help [0.4, 0.75]; man hurt [0.6, 0.8]; oil bottle [0.5, 0.65]
- 카메라: k1 zoom-in samaritan 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter samaritan from left, pose walk
  - c2: pose samaritan help
  - c3: emphasise oil poured
- 문장 (Int1):
  1. "Then a Samaritan came and saw the man." — c1
  2. "He felt sorry for him and stopped." — c2
  3. "He cleaned his wounds with oil and wine." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — Care at the inn
- 배경: bg-03
- 등장: samaritan lift [0.4, 0.75]; donkey idle [0.65, 0.8]; man rest [0.65, 0.65]
- 카메라: k1 zoom-in samaritan 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose samaritan lift
  - c2: emphasise donkey-saddle carrying
  - c3: enter donkey from right, pose walk
  - c4: pose man rest
- 문장 (Int1):
  1. "He put the man on his own donkey." — c1, k1
  2. "He took him to an inn and cared for him." — c2
  3. "He paid the innkeeper to look after him." — c4
- Starter 연결: 1→c1, k1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4

## s6 — Go and do the same
- 배경: bg-01
- 등장: jesus smile [0.4, 0.75]; teacher listen [0.65, 0.75]; man walk [0.12, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus teach
  - c2: pose teacher listen
  - c3: pose jesus smile
  - c4: enter man from left, pose walk
- 문장 (Int1):
  1. "'Who was a neighbour to him?' asked Jesus." — c1
  2. "'The one who helped him,' said the teacher." — c2, k1
  3. "'Go and do the same,' said Jesus." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Jesus.' · 대상: jesus · 반응: teach react
- i2: predict, after s3 — 'Who will help the hurt man?' · 선택지: a kind Samaritan / nobody at all · 정답: a kind Samaritan · 힌트: Jesus is telling a story about love.
- i3: tap, after s4 — 'Tap the Samaritan.' · 대상: samaritan · 반응: help react
- i4: quiz, after s6 — 'Who was a neighbour to the man?' · 선택지: the one who helped him / the one who passed by · 정답: the one who helped him · 힌트: Think about who stopped.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 조용한 바람, s5 당나귀 발걸음

## 일러스트 명세
- 배경 (3장): bg-01 길가의 빈 장소; bg-02 바위 사이의 외로운 길; bg-03 여관 앞마당
- 인물 포즈: jesus idle, teach, smile; teacher ask, listen; man walk, hurt, rest; priest walk, pass-by; levite walk, pass-by; samaritan walk, help, lift; donkey idle, walk
- 핵심 사물: oil bottle; oil poured; donkey-saddle empty; donkey-saddle carrying
- 총 파일 수: 24개 (상한 24개)
