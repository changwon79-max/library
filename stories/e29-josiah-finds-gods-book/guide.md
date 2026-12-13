# josiah-finds-gods-book — Josiah Finds God's Book — 연출 가이드

*교훈: God's word changes our hearts. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- josiah — 외형: 왕관 쓴 어린 요시아 왕 · 포즈: idle, listen, sad, pray, smile
- hilkiah — 외형: 제사장 옷의 힐기야 · 포즈: idle, hold-book
- shaphan — 외형: 두루마리를 든 서기관 사반 · 포즈: idle, read
- crowd — 외형: 모인 백성 무리 · 포즈: idle, listen, cheer

## 사물 시트
- book — 상태: hidden → found → open
- temple — 상태: broken → repaired

## s1 — A young king who loved God
- 배경: bg-01
- 등장: josiah idle [0.5, 0.75]
- 카메라: k1 zoom-in josiah 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter josiah from left, pose idle
  - c2: idle josiah idle
  - c3: fx soft palace music
- 문장 (Int1):
  1. "Josiah became king when he was only a boy." — c1, k1
  2. "He loved God and wanted to do right." — c2
  3. "He did not follow the bad ways before him." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — Repairing the temple
- 배경: bg-02
- 등장: josiah idle [0.35, 0.75]; temple repaired [0.65, 0.6]; crowd idle [0.8, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose josiah idle
  - c2: emphasise temple repaired
  - c3: idle crowd idle
- 문장 (Int1):
  1. "Josiah ordered the temple of God to be repaired." — c1
  2. "Workers fixed the broken stones and timber." — c2
  3. "Money was gathered to pay for the work." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — A book is found
- 배경: bg-03
- 등장: hilkiah hold-book [0.5, 0.75]; book found [0.58, 0.6]
- 카메라: k1 zoom-in book 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose hilkiah hold-book
  - c2: emphasise book found
  - c3: fx quiet, surprised gasp
- 문장 (Int1):
  1. "While they worked, Hilkiah found a book." — c1
  2. "It was the Book of the Law of God." — c2
  3. "It had been hidden and forgotten for years." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — The king listens
- 배경: bg-04
- 등장: shaphan read [0.4, 0.75]; josiah listen [0.62, 0.75]; book open [0.47, 0.6]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose shaphan read
  - c2: pose josiah listen
  - c3: emphasise book open
- 문장 (Int1):
  1. "Shaphan read the book aloud to the king." — c1, k1
  2. "Josiah tore his clothes because he was sorry." — c2
  3. "God's people had not obeyed God's words." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Josiah promises to obey
- 배경: bg-04
- 등장: josiah pray [0.5, 0.75]; hilkiah idle [0.3, 0.75]; shaphan idle [0.7, 0.75]; book hidden [0.88, 0.8]
- 카메라: k1 zoom-in josiah 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose josiah pray
  - c2: idle hilkiah idle
  - c3: idle shaphan idle
  - c4: enter book from fade
- 문장 (Int1):
  1. "Josiah sent messengers to ask God about the book." — c1, c4, k1
  2. "God saw the king's soft and sorry heart." — c2
  3. "Josiah promised to obey God completely." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s6 — The people promise too
- 배경: bg-06
- 등장: josiah smile [0.35, 0.75]; crowd cheer [0.65, 0.8]; book open [0.45, 0.6]
- 카메라: k1 zoom-out josiah 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose josiah smile
  - c2: react crowd cheer
  - c3: emphasise book open
- 문장 (Int1):
  1. "Josiah gathered all the people at the temple." — c1
  2. "He read every word of God's book aloud." — c2
  3. "The people promised to obey God together." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap King Josiah.' · 대상: josiah · 반응: idle react
- i2: predict, after s3 — 'What will the king do?' · 선택지: ignore the book / listen and obey · 정답: listen and obey · 힌트: Josiah loves God.
- i3: tap, after s3 — 'Tap the book.' · 대상: book · 반응: found react
- i4: quiz, after s6 — 'Where was the book found?' · 선택지: in the temple / in a river · 정답: in the temple · 힌트: Workers were repairing it.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 망치 소리, s6 백성 환호 소리

## 일러스트 명세
- 배경 (5장): bg-01 예루살렘 왕궁; bg-02 일꾼들이 있는 성전; bg-03 성전 안; bg-04 왕궁 대청; bg-06 백성이 모인 성전 뜰
- 인물 포즈: josiah idle, listen, sad, pray, smile; hilkiah idle, hold-book; shaphan idle, read; crowd idle, listen, cheer
- 핵심 사물: book hidden; book found; book open; temple broken; temple repaired
- 총 파일 수: 22개 (상한 24개)
