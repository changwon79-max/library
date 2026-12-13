# last-supper — The Last Supper — 연출 가이드

*교훈: Jesus gave himself for us, and we remember him with love. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 겉옷, 후광 없음 · 포즈: idle, wash, give, smile
- disciples — 외형: 식탁에 앉은 제자들 · 포즈: sit, eat, smile
- peter — 외형: 수염 있는 제자, 놀란 표정 · 포즈: sit, surprised, smile

## 사물 시트
- bread — 상태: whole → broken → shared
- cup — 상태: full → shared
- towel — 상태: held → used

## s1 — A special supper
- 배경: bg-01
- 등장: jesus idle [0.4, 0.7]; disciples sit [0.65, 0.75]; bread whole [0.55, 0.62]; cup full [0.62, 0.62]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter jesus from left, pose idle
  - c2: enter disciples from right, pose sit
  - c3: emphasise bread whole
  - c4: fx quiet evening sounds
  - c5: react jesus
- 문장 (Int1):
  1. "One evening, Jesus sat down with his disciples." — c1, k1
  2. "They were eating the special Passover supper together." — c2
  3. "Jesus loved his friends very much." — c3, c4, c5
- Starter 연결: 1→c1, k1 · 2→c2, c5
- Easy 연결: 1→c1, k1 · 2→c2, c5
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4, c5

## s2 — Jesus washes their feet
- 배경: bg-01
- 등장: jesus wash [0.4, 0.75]; peter surprised [0.65, 0.75]; towel used [0.5, 0.8]; disciples sit [0.12, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus wash
  - c2: emphasise towel used
  - c3: pose peter surprised
  - c4: enter disciples from left, pose sit
- 문장 (Int1):
  1. "Jesus stood up and took a towel." — c1
  2. "Then he washed his disciples' feet, one by one." — c2, c4, k1
  3. "Peter said, 'Lord, will you wash my feet?'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c3

## s3 — Love and serve others
- 배경: bg-01
- 등장: jesus smile [0.4, 0.7]; disciples sit [0.65, 0.75]; peter smile [0.82, 0.75]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jesus smile
  - c2: pose disciples sit
  - c3: pose peter smile
- 문장 (Int1):
  1. "'I have given you an example,' Jesus said." — c1
  2. "'Wash one another's feet, and serve each other.'" — c2
  3. "'Love one another, just as I love you.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — This is my body
- 배경: bg-01
- 등장: jesus give [0.4, 0.7]; disciples sit [0.65, 0.75]; bread broken [0.55, 0.62]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: emphasise bread whole
  - c2: pose jesus give
  - c3: emphasise bread broken
- 문장 (Int1):
  1. "Then Jesus took the bread in his hands." — c1, k1
  2. "He gave thanks, broke it, and shared it." — c2
  3. "'This is my body, given for you.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — This is my blood
- 배경: bg-01
- 등장: jesus give [0.4, 0.7]; disciples sit [0.65, 0.75]; cup shared [0.55, 0.62]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: emphasise cup full
  - c2: pose jesus give
  - c3: emphasise cup shared
- 문장 (Int1):
  1. "After supper, Jesus took the cup." — c1, k1
  2. "'This cup is God's new promise,' he said." — c2
  3. "'Drink it, and remember my love.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — A song, then the garden
- 배경: bg-02
- 등장: jesus idle [0.4, 0.75]; disciples smile [0.65, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: fx gentle singing together
  - c2: move jesus to [0.55, 0.75], pose idle
  - c3: pose disciples smile
- 문장 (Int1):
  1. "Then Jesus and his disciples sang a hymn together." — c1
  2. "After the song, they went out into the night." — c2, k1
  3. "They walked towards a quiet garden." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the bread.' · 대상: bread · 반응: whole react
- i2: predict, after s2 — 'What will Jesus teach his friends?' · 선택지: love and serve others / be first and proud · 정답: love and serve others · 힌트: He washed their feet.
- i3: tap, after s4 — 'Tap the broken bread.' · 대상: bread · 반응: broken react
- i4: quiz, after s6 — 'What did Jesus say to remember?' · 선택지: remember me / forget me · 정답: remember me · 힌트: He shared bread and the cup.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s6 부드러운 찬송 소리

## 일러스트 명세
- 배경 (2장): bg-01 긴 식탁이 있는 방, 빈 장소; bg-02 밤하늘 아래 정원 길, 빈 장소
- 인물 포즈: jesus idle, wash, give, smile; disciples sit, eat, smile; peter sit, surprised, smile
- 핵심 사물: bread whole; bread broken; bread shared; cup full; cup shared; towel held; towel used
- 총 파일 수: 19개 (상한 24개)
