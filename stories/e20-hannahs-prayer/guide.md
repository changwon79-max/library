# hannahs-prayer — Hannah's Prayer — 연출 가이드

*교훈: God hears our prayers. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hannah — 외형: 머리 수건을 쓴 여자 · 포즈: idle, pray, sad, smile
- eli — 외형: 흰 수염의 나이 든 제사장 · 포즈: idle, speak, bless
- samuel — 외형: 작은 아이 · 포즈: sleep, serve, smile

## 사물 시트
- coat — 상태: small
- lamp — 상태: glow

## s1 — Hannah prays sadly
- 배경: bg-02
- 등장: hannah pray [0.5, 0.75]
- 카메라: k1 zoom-in hannah 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose hannah sad
  - c2: pose hannah pray
  - c3: fx quiet temple sounds
- 문장 (Int1):
  1. "Hannah longed for a baby of her own." — c1
  2. "Year after year, she prayed at God's house." — c2, k1
  3. "One day she cried and prayed with all her heart." — c2
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2

## s2 — Hannah's promise
- 배경: bg-02
- 등장: hannah pray [0.5, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: idle hannah pray
  - c2: fx soft warm light
- 문장 (Int1):
  1. "'Lord, if you give me a son,' Hannah prayed." — c1
  2. "'I will give him back to serve you always.'" — c1, c2, k1
  3. "Her lips moved, but no sound came out." — c1
- Starter 연결: 1→c1, k1 · 2→c1, c2
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2, k1 · 3→c1

## s3 — Eli blesses Hannah
- 배경: bg-02
- 등장: eli speak [0.65, 0.75]; hannah idle [0.4, 0.75]
- 카메라: k1 zoom-out eli 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter eli from right, pose idle
  - c2: pose eli speak
  - c3: pose hannah idle
- 문장 (Int1):
  1. "Eli the priest saw Hannah praying silently." — c1
  2. "She told him, 'I am pouring out my heart.'" — c3
  3. "Eli said, 'Go in peace. God will answer you.'" — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c3 · 3→c2, k1

## s4 — Samuel is born
- 배경: bg-03
- 등장: hannah smile [0.45, 0.75]; samuel sleep [0.58, 0.68]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter samuel from fade, pose sleep
  - c2: pose hannah smile
  - c3: fx gentle happy music
- 문장 (Int1):
  1. "God remembered Hannah and answered her heartfelt prayer." — c2, c3, k1
  2. "She gave birth to a baby boy." — c1
  3. "She named him Samuel, because God had heard her." — c2
- Starter 연결: 1→c2, c3, k1 · 2→c1
- Easy 연결: 1→c2, c3, k1 · 2→c1
- Int2 연결: 1→c2, c3, k1 · 2→c1 · 3→c2

## s5 — Given back to God
- 배경: bg-01
- 등장: hannah idle [0.35, 0.75]; samuel serve [0.55, 0.78]; eli bless [0.75, 0.75]; lamp glow [0.88, 0.55]
- 카메라: k1 zoom-in hannah 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter hannah from left, pose idle
  - c2: pose samuel serve
  - c3: pose eli bless
  - c4: idle lamp glow
- 문장 (Int1):
  1. "When Samuel was old enough, Hannah took him to Shiloh." — c1, k1
  2. "She brought him to Eli at God's house." — c2, c4
  3. "'I prayed for this child,' she said thankfully." — c1, c3
- Starter 연결: 1→c1, c2, k1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c1, c3

## s6 — A little coat each year
- 배경: bg-02
- 등장: hannah smile [0.4, 0.75]; samuel smile [0.6, 0.78]; coat small [0.52, 0.68]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter coat from fade
  - c2: pose samuel smile
  - c3: react hannah smile
- 문장 (Int1):
  1. "Every year Hannah visited and brought a little coat." — c1
  2. "Samuel grew taller and served God each day." — c2, k1
  3. "God blessed Hannah with more children too." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will God answer Hannah?' · 선택지: Yes, God hears prayers / No, God is too busy · 정답: Yes, God hears prayers · 힌트: Hannah prayed with all her heart.
- i2: tap, after s4 — 'Tap baby Samuel.' · 대상: samuel · 반응: sleep react
- i3: tap, after s6 — 'Tap the little coat.' · 대상: coat · 반응: small react
- i4: quiz, after s6 — 'What did Hannah name her baby?' · 선택지: Samuel / Moses · 정답: Samuel · 힌트: She asked God for him.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 조용한 성전 소리, s4 부드러운 기쁜 음악

## 일러스트 명세
- 배경 (3장): bg-01 하나님의 집 입구; bg-02 조용한 하나님의 집 안; bg-03 작고 따뜻한 집 안
- 인물 포즈: hannah idle, pray, sad, smile; eli idle, speak, bless; samuel sleep, serve, smile
- 핵심 사물: coat small; lamp glow
- 총 파일 수: 15개 (상한 24개)
