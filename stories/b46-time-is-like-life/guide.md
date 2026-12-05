# time-is-like-life — Time Is Like Life — 연출 가이드

*교훈: Time is precious, so use it well. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: wise old man with a beard · 포즈: idle, smile, speak, wait, explain
- young man — 외형: young man with a questioning look · 포즈: idle, walk, knock, puzzled, think, promise

## 사물 시트
- 없음

## s1 — The journey
- 배경: bg-01
- 등장: young man walk [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter young man from left, pose walk
  - c2: move young man to [0.6, 0.7], pose walk
  - c3: pose young man think
- 문장 (Int1):
  1. "One sunny morning, a young man walked to the rabbi's house." — c1, k1
  2. "He had one big question in his heart." — c3
  3. "The road was long, but he did not stop." — c2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2

## s2 — The question
- 배경: bg-02
- 등장: young man knock [0.4, 0.6]; rabbi idle [0.6, 0.5]
- 카메라: k1 focus young man 1.2x 1200ms
- 연출:
  - c1: enter young man from left, pose knock
  - c2: enter rabbi from right, pose idle
  - c3: pose young man knock
  - c4: pose rabbi wait
- 문장 (Int1):
  1. "At the door, he knocked softly." — c1, c3
  2. "'Rabbi, how should I use my time?' he asked." — c3, k1
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c3, k1
- Int2 연결: 1→c1, c3 · 2→c3, k1 · 3→c3, k1

## s3 — The answer
- 배경: bg-03
- 등장: rabbi speak [0.5, 0.5]; young man think [0.3, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rabbi smile
  - c2: pose rabbi speak
  - c3: pose young man think
  - c4: pose rabbi wait
- 문장 (Int1):
  1. "The rabbi smiled and gave a short answer." — c1, c2
  2. "'Time is like life itself,' he said." — c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2 · 2→c2, k1 · 3→c4

## s4 — The puzzlement
- 배경: bg-03
- 등장: young man puzzled [0.4, 0.6]; rabbi wait [0.6, 0.5]
- 카메라: k1 focus young man 1.2x 1200ms
- 연출:
  - c1: pose young man puzzled
  - c2: pose young man think
  - c3: pose rabbi wait
  - c4: emphasise young man puzzled
- 문장 (Int1):
  1. "The young man was puzzled." — c1
  2. "He did not understand." — c2
  3. "'What do you mean?' he asked." — c2, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c4 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s5 — The explanation
- 배경: bg-03
- 등장: rabbi explain [0.5, 0.5]; young man think [0.3, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms; k2 pan left 0.2
- 연출:
  - c1: pose rabbi explain
  - c2: pose young man think
  - c3: emphasise rabbi explain
  - c4: pose rabbi speak
- 문장 (Int1):
  1. "The rabbi explained kindly." — c1
  2. "'When you waste time, you waste a little life.'" — c4, k1
  3. "'Time never comes back, so use every moment well.'" — c4, k1
- Starter 연결: 1→c4, k1 · 2→c4
- Easy 연결: 1→c1 · 2→c4, k1 · 3→c4
- Int2 연결: 1→c1 · 2→c4, k1 · 3→c4, k1 · 4→c4

## s6 — The promise
- 배경: bg-01
- 등장: young man promise [0.5, 0.7]; rabbi smile [0.7, 0.5]
- 카메라: k1 zoom-out young man 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose young man promise
  - c2: move young man to [0.8, 0.7], pose walk
  - c3: pose rabbi smile
  - c4: fx peaceful evening sound
- 문장 (Int1):
  1. "The young man thanked the rabbi and walked home." — c1, c2
  2. "'I will not waste my time again,' he promised." — c1, k1
  3. "From that day, he used every moment well." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1, c2 · 2→c2, c4
- Int2 연결: 1→c1, c2, k1 · 2→c1, k1 · 3→c2, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the young man do next?' · 선택지: Ask again, Go home, Think deeply · 정답: Think deeply · 힌트: The rabbi waited to see if he would understand.
- i2: quiz, after s5 — 'What did the rabbi say about lost time?' · 선택지: It comes back, It never comes back, It can be bought · 정답: It never comes back · 힌트: The rabbi explained that lost time never returns.
- i3: tap, after s2 — 'Tap the young man to hear his question.' · 대상: young man · 반응: knock react
- i4: tap, after s6 — 'Tap the young man to see him walk home.' · 대상: young man · 반응: walk react

## 오디오
- 내레이션: 영국식 영어, warm and patient voice
- 효과음: s1 footsteps sound, s2 knock sound, s6 peaceful evening sound

## 일러스트 명세
- 배경 (3장): bg-01 village road; bg-02 rabbi's doorstep; bg-03 rabbi's study
- 인물 포즈: rabbi idle, smile, speak, wait, explain; young man idle, walk, knock, puzzled, think, promise
- 핵심 사물: 없음
- 총 파일 수: 14개 (상한 24개)
