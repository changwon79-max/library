# chimney-sweeps — The Chimney Sweeps — 연출 가이드

*교훈: Look at your own face before you laugh at another's. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- clean sweep — 외형: chimney sweep with clean face · 포즈: idle, smile, look-sad, wash
- dirty sweep — 외형: chimney sweep with dirty face covered in soot · 포즈: idle, smile, laugh, shake-head, look-ashamed, wash

## 사물 시트
- water — 상태: clear → dirty

## s1 — Climbing down
- 배경: bg-01
- 등장: clean sweep idle [0.3, 0.4]; dirty sweep idle [0.7, 0.4]
- 카메라: k1 pan down 0.3
- 연출:
  - c1: enter clean sweep from top, pose idle
  - c2: enter dirty sweep from top, pose idle
- 문장 (Int1):
  1. "The two chimney sweeps finished their work and climbed down." — c1, c2, k1
  2. "They felt tired after a long day." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2, k1 · 2→c1, c2

## s2 — Faces revealed
- 배경: bg-02
- 등장: clean sweep smile [0.3, 0.7]; dirty sweep idle [0.7, 0.7]
- 카메라: k1 zoom-in dirty sweep 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose clean sweep smile
  - c2: pose dirty sweep idle
  - c3: emphasise dirty sweep idle
- 문장 (Int1):
  1. "One sweep had a clean face and smiled." — c1
  2. "The other sweep had a dirty face." — c2, k1
  3. "Soot covered his cheeks and his nose." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — Wrong guesses
- 배경: bg-02
- 등장: dirty sweep smile [0.7, 0.7]; clean sweep look-sad [0.3, 0.7]
- 카메라: k1 focus dirty sweep 1.2x 1200ms; k2 focus clean sweep 1.2x 1200ms
- 연출:
  - c1: pose dirty sweep smile
  - c2: pose clean sweep look-sad
  - c3: emphasise dirty sweep smile
  - c4: emphasise clean sweep look-sad
- 문장 (Int1):
  1. "The dirty sweep looked at the clean face." — c1, k1
  2. "'My face is clean too,' he thought." — c3
  3. "The clean sweep saw the dirty face and thought his own face was dirty." — c2, k2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c1 · 3→c2
- Int2 연결: 1→c1 · 2→c3 · 3→c2 · 4→c4

## s4 — Hurry to wash
- 배경: bg-03
- 등장: clean sweep wash [0.5, 0.7]
- 카메라: k1 zoom-in clean sweep 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter clean sweep from left, pose wash
  - c2: pose clean sweep wash
  - c3: emphasise clean sweep wash
- 문장 (Int1):
  1. "The clean sweep hurried to wash his face." — c1, k1
  2. "He took soap and a bowl of clean water." — c2
  3. "He washed his face again and again." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Laughing at friend
- 배경: bg-03
- 등장: dirty sweep laugh [0.3, 0.7]; clean sweep wash [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose dirty sweep laugh
  - c2: pose dirty sweep shake-head
  - c3: emphasise dirty sweep laugh
  - c4: pose dirty sweep laugh
- 문장 (Int1):
  1. "The dirty sweep began to laugh at his friend." — c1, k1
  2. "'Why do you wash your face?' he asked." — c2
  3. "He did not wash his own face at all." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3 · 4→c4

## s6 — Water stays clear
- 배경: bg-03
- 등장: clean sweep wash [0.5, 0.7]; dirty sweep idle [0.3, 0.7]; water clear [0.5, 0.5]
- 카메라: k1 focus water 1.2x 1500ms
- 연출:
  - c1: pose clean sweep wash
  - c2: pose water clear
  - c3: emphasise water clear
  - c4: pose clean sweep idle
- 문장 (Int1):
  1. "The clean sweep washed his face with soap and water." — c1
  2. "The water stayed clear and clean." — c2, c3, k1
  3. "His face was clean all the time." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c4
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4

## s7 — Realisation and wash
- 배경: bg-03
- 등장: dirty sweep look-ashamed [0.5, 0.7]; clean sweep idle [0.3, 0.7]; water clear [0.5, 0.5]
- 카메라: k1 zoom-in dirty sweep 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose dirty sweep look-ashamed
  - c2: emphasise water clear
  - c3: pose dirty sweep wash
  - c4: pose water dirty
- 문장 (Int1):
  1. "Then the dirty sweep looked in the water." — c1, c2, k1
  2. "He saw his own dirty face, black with soot." — c1, c2
  3. "He felt ashamed and washed his face too." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the clean sweep wash his face?' · 선택지: Yes, No · 정답: Yes · 힌트: He thinks his face is dirty.
- i2: tap, after s2 — 'Tap the dirty sweep to see the soot.' · 대상: dirty sweep · 반응: shake-head react
- i3: tap, after s4 — 'Tap the clean sweep to see him wash.' · 대상: clean sweep · 반응: wash react
- i4: quiz, after s6 — 'Why did the water stay clear?' · 선택지: The soap was magic, The clean sweep's face was already clean, The water was dirty · 정답: The clean sweep's face was already clean · 힌트: The text says his face was clean all the time.
- i5: tap, after s7 — 'Tap the dirty sweep to see him wash.' · 대상: dirty sweep · 반응: wash react

## 오디오
- 내레이션: 영국식 영어, gentle and clear voice
- 효과음: s1 climbing down sound, s4 water splash, s6 clear water chime, s7 washing sound

## 일러스트 명세
- 배경 (3장): bg-01 chimney top; bg-02 courtyard ground; bg-03 wash basin area
- 인물 포즈: clean sweep idle, smile, look-sad, wash; dirty sweep idle, smile, laugh, shake-head, look-ashamed, wash
- 핵심 사물: water clear; water dirty
- 총 파일 수: 15개 (상한 24개)
