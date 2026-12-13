# holy-spirit-comes — The Holy Spirit Comes — 연출 가이드

*교훈: God gives his Spirit to help us. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- peter — 외형: 갈색 수염의 남자, 단순한 갈색 옷 · 포즈: idle, pray, speak, amazed, smile
- disciple — 외형: 단순한 옷을 입은 예수님의 친구 · 포즈: idle, pray, speak, amazed, smile
- crowd — 외형: 다양한 색의 옷을 입은 사람들 · 포즈: idle, amazed, smile

## 사물 시트
- wind — 상태: swirl
- flame — 상태: glow

## s1 — Friends pray and wait
- 배경: bg-01
- 등장: peter pray [0.35, 0.75]; disciple pray [0.6, 0.75]
- 카메라: k1 zoom-in peter 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter peter from left, pose idle
  - c2: enter disciple from right, pose idle
  - c3: pose peter pray
  - c4: pose disciple pray
- 문장 (Int1):
  1. "After Jesus went up to heaven, his friends stayed in Jerusalem." — c1, c2
  2. "They met together in one room." — c1, c2
  3. "They prayed and waited for the promise Jesus gave." — c3, c4, k1
- Starter 연결: 1→c3, c4 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, c4

## s2 — A sound like strong wind
- 배경: bg-01
- 등장: peter idle [0.35, 0.75]; disciple idle [0.6, 0.75]; wind swirl [0.5, 0.35]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter wind from top, pose swirl
  - c2: pose disciple amazed
  - c3: emphasise wind swirl
  - c4: fx strong wind rushing through the house
- 문장 (Int1):
  1. "Suddenly, a loud sound came from heaven." — c1, c4
  2. "It sounded like a very strong wind." — c3, k1
  3. "The sound filled the whole house." — c3, c2
- Starter 연결: 1→c1, c4, k1 · 2→c3
- Easy 연결: 1→c1, c4, k1 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c3, k1 · 3→c2

## s3 — Flames rest on each person
- 배경: bg-01
- 등장: peter idle [0.35, 0.75]; disciple idle [0.6, 0.75]; flame glow [0.5, 0.3]
- 카메라: k1 zoom-in flame 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter flame from top, pose glow
  - c2: emphasise flame glow
  - c3: pose peter smile
  - c4: pose disciple smile
- 문장 (Int1):
  1. "Then flames like fire appeared above them." — c1
  2. "A flame rested on each friend of Jesus." — c2
  3. "God filled them all with his Holy Spirit." — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — Many languages
- 배경: bg-02
- 등장: disciple speak [0.35, 0.75]; peter idle [0.5, 0.75]; crowd amazed [0.75, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter crowd from left, pose idle
  - c2: pose disciple speak
  - c3: pose crowd amazed
  - c4: fx many voices speaking different languages
- 문장 (Int1):
  1. "They began to speak in many different languages." — c2, c4, k1
  2. "People from many countries heard them." — c1
  3. "Each person heard words in their own language." — c3
- Starter 연결: 1→c2, k1 · 2→c3
- Easy 연결: 1→c2, k1 · 2→c3
- Int2 연결: 1→c2, c4, k1 · 2→c1 · 3→c3

## s5 — Peter speaks to the crowd
- 배경: bg-02
- 등장: peter speak [0.4, 0.75]; disciple idle [0.25, 0.75]; crowd idle [0.7, 0.75]
- 카메라: k1 focus peter 1.2x 1200ms
- 연출:
  - c1: pose peter speak
  - c2: pose disciple idle
  - c3: pose crowd amazed
  - c4: pose peter smile
- 문장 (Int1):
  1. "Peter stood up with the other friends." — c1, k1
  2. "'God promised to pour out his Spirit,' he said." — c1
  3. "'Jesus is alive, and he sent this gift.'" — c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c4

## s6 — Many people are baptised
- 배경: bg-02
- 등장: peter smile [0.35, 0.75]; disciple smile [0.5, 0.75]; crowd smile [0.75, 0.75]
- 카메라: k1 zoom-out crowd 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose crowd smile
  - c2: pose disciple smile
  - c3: pose peter smile
  - c4: fx joyful singing
- 문장 (Int1):
  1. "Many people believed the good news about Jesus." — c1
  2. "They turned to God and were baptised." — c1, c2
  3. "About three thousand people joined them that day." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will God give them?' · 선택지: his Holy Spirit / a big house · 정답: his Holy Spirit · 힌트: Remember Jesus' promise.
- i2: tap, after s3 — 'Tap the flame.' · 대상: flame · 반응: glow react
- i3: tap, after s4 — 'Tap the crowd.' · 대상: crowd · 반응: smile react
- i4: quiz, after s6 — 'How many people joined that day?' · 선택지: about three thousand / about three · 정답: about three thousand · 힌트: It was a very big number.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 강한 바람 소리, s4 여러 언어로 말하는 소리, s6 기쁜 노래

## 일러스트 명세
- 배경 (2장): bg-01 예루살렘 집 안의 빈 방; bg-02 예루살렘 거리와 집들
- 인물 포즈: peter idle, pray, speak, amazed, smile; disciple idle, pray, speak, amazed, smile; crowd idle, amazed, smile
- 핵심 사물: wind swirl; flame glow
- 총 파일 수: 17개 (상한 24개)
