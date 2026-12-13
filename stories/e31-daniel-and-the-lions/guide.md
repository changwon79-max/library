# daniel-and-the-lions — Daniel and the Lions — 연출 가이드

*교훈: God protects those who pray. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- daniel — 외형: 단순한 옷의 늙은 다니엘 · 포즈: idle, pray, smile
- king — 외형: 왕관 쓴 다리오 왕 · 포즈: idle, worried, smile
- officials — 외형: 시기하는 관리들 무리 · 포즈: idle, whisper
- lion — 외형: 큰 사자 · 포즈: idle, sleep, roar-soft

## 사물 시트
- window — 상태: open
- stone — 상태: sealed → rolled-away

## s1 — Daniel the trusted helper
- 배경: bg-01
- 등장: daniel idle [0.45, 0.75]; king idle [0.65, 0.75]; officials idle [0.12, 0.75]
- 카메라: k1 zoom-in daniel 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter daniel from left, pose idle
  - c2: pose king idle
  - c3: fx soft palace music
  - c4: enter officials from left, pose idle
- 문장 (Int1):
  1. "Daniel was one of the king's best helpers." — c1, k1
  2. "He was honest and wise in everything." — c2
  3. "King Darius planned to honour him greatly." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s2 — A jealous plan
- 배경: bg-02
- 등장: officials whisper [0.5, 0.75]; king idle [0.75, 0.75]; daniel idle [0.12, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose officials whisper
  - c2: idle king idle
  - c3: fx quiet whispering
  - c4: enter daniel from left, pose idle
- 문장 (Int1):
  1. "The other officials were jealous of Daniel." — c1, c4
  2. "They could find no fault in his work." — c2, k1
  3. "So they made a law to trap him." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c3

## s3 — The law about prayer
- 배경: bg-02
- 등장: king worried [0.5, 0.75]; officials idle [0.72, 0.75]; lion idle [0.12, 0.75]
- 카메라: k1 zoom-out king 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose king worried
  - c2: idle officials idle
  - c3: fx scroll unrolling
  - c4: enter lion from left, pose idle
- 문장 (Int1):
  1. "'For thirty days, pray only to you, O king,' they said." — c1
  2. "King Darius signed the law with his seal." — c2
  3. "Anyone who prayed to God would face lions." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s4 — Daniel prays as always
- 배경: bg-04
- 등장: daniel pray [0.5, 0.75]; window open [0.65, 0.4]
- 카메라: k1 zoom-in daniel 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose daniel pray
  - c2: emphasise window open
  - c3: fx gentle evening breeze
- 문장 (Int1):
  1. "Daniel knew about the law, but he prayed anyway." — c1
  2. "He knelt by his open window towards Jerusalem." — c2
  3. "Three times a day he thanked God." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Into the lions' den
- 배경: bg-05
- 등장: daniel idle [0.45, 0.75]; lion sleep [0.65, 0.8]; stone sealed [0.25, 0.65]; king idle [0.88, 0.78]
- 카메라: k1 zoom-in daniel 1.0x → 1.3x 1800ms
- 연출:
  - c1: move daniel to [0.5, 0.75], pose idle
  - c2: idle lion sleep
  - c3: emphasise stone sealed
  - c4: enter king from right, pose idle
- 문장 (Int1):
  1. "The king sadly ordered Daniel into the den." — c1, c4, k1
  2. "'May your God rescue you,' Darius said." — c2
  3. "A great stone sealed the entrance shut." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s6 — Safe in the morning
- 배경: bg-05
- 등장: king smile [0.3, 0.75]; daniel smile [0.52, 0.75]; lion sleep [0.72, 0.8]; stone rolled-away [0.15, 0.65]
- 카메라: k1 zoom-out daniel 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter king from left, pose smile
  - c2: pose daniel smile
  - c3: emphasise stone rolled-away
- 문장 (Int1):
  1. "At sunrise the king hurried to the den." — c1
  2. "'Daniel, has your God rescued you?' he called." — c2
  3. "'God shut the lions' mouths,' Daniel answered happily." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Daniel.' · 대상: daniel · 반응: idle react
- i2: predict, after s4 — 'Will God protect Daniel?' · 선택지: yes / no · 정답: yes · 힌트: Daniel trusts God.
- i3: tap, after s5 — 'Tap the lion.' · 대상: lion · 반응: sleep react
- i4: quiz, after s6 — 'Who shut the lions' mouths?' · 선택지: God / the king · 정답: God · 힌트: Daniel told the king.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 저녁 바람 소리, s6 새벽 새소리

## 일러스트 명세
- 배경 (4장): bg-01 바벨론 왕궁; bg-02 관리들이 모인 왕궁 대청; bg-04 열린 창문이 있는 다니엘의 방; bg-05 큰 돌로 막힌 어두운 굴
- 인물 포즈: daniel idle, pray, smile; king idle, worried, smile; officials idle, whisper; lion idle, sleep, roar-soft
- 핵심 사물: window open; stone sealed; stone rolled-away
- 총 파일 수: 18개 (상한 24개)
