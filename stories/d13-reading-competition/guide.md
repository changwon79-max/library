# reading-competition — The Reading Competition — 연출 가이드

*교훈: Practise makes you better. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀 · 포즈: idle, walk, read, stumble, raise-hand, smile
- Madam Rose — 외형: 교사 · 포즈: idle, announce, praise
- Jajja — 외형: 할머니 · 포즈: smile, listen
- Auma — 외형: 소녀 · 포즈: idle, walk, read
- Opolot — 외형: 소년 · 포즈: idle, walk
- class — 외형: 교실의 아이들 · 포즈: listen, cheer

## 사물 시트
- book — 상태: in-bag → in-hand → open
- cloth-bag — 상태: carried → empty

## s1 — Getting ready
- 배경: bg-01
- 등장: Akello idle [0.2, 0.7]; Opolot idle [0.1, 0.7]; Auma idle [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose book in-bag
  - c3: enter Opolot from left, pose idle
  - c4: enter Auma from left, pose idle
  - c5: move Akello to [0.5, 0.7], pose walk
  - c6: move Opolot to [0.3, 0.7], pose walk
  - c7: move Auma to [0.6, 0.7], pose walk
- 문장 (Int1):
  1. "Akello puts on her yellow flower dress." — c1
  2. "She takes her book in a cloth bag." — c2
  3. "She walks to school with Opolot and Auma." — c5, k1
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c1 · 2→c5
- Int2 연결: 1→c1, c2 · 2→c5, k1

## s2 — Competition announced
- 배경: bg-02
- 등장: Madam Rose announce [0.5, 0.6]; class listen [0.5, 0.8]; Akello idle [0.3, 0.7]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Madam Rose announce
  - c2: pose class listen
  - c3: pose Akello raise-hand
- 문장 (Int1):
  1. "One morning, Madam Rose told the class about a reading competition." — c1, c2
  2. "'The best reader in Primary Four will win a prize,' she said." — c1, k1
  3. "Akello raised her hand quickly." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, k1
- Int2 연결: 1→c1, c2 · 2→c3

## s3 — Competition day
- 배경: bg-03
- 등장: Akello read [0.3, 0.7]; Madam Rose idle [0.5, 0.6]; class listen [0.7, 0.6]; Auma idle [0.7, 0.7]
- 카메라: k1 focus Akello 1.2x 1500ms; k2 focus Auma 1.2x 1500ms
- 연출:
  - c1: pose Akello read
  - c2: pose Akello stumble
  - c3: pose Akello idle
  - c4: move Auma to [0.3, 0.7], pose read
  - c5: react class cheer
- 문장 (Int1):
  1. "On competition day, Akello read her story aloud." — c1, k1
  2. "She stumbled on some hard words, and her heart beat fast." — c2
  3. "Auma read slowly and clearly, without one mistake." — c4, c5, k2
- Starter 연결: 1→c1, k1 · 2→c4, c5
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c4, c5
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4, c5, k2

## s4 — Akello decides to practise
- 배경: bg-04
- 등장: Akello idle [0.3, 0.7]; Jajja smile [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose smile
  - c3: emphasise Akello idle
  - c4: react Jajja smile
- 문장 (Int1):
  1. "Akello felt sad after the competition." — c1, k1
  2. "She decided to practise reading every day." — c3
  3. "Her grandmother Jajja smiled and nodded." — c2, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2, c4

## s5 — Evening practice under the mango tree
- 배경: bg-04
- 등장: Jajja listen [0.3, 0.7]; Akello read [0.7, 0.7]
- 카메라: k1 focus Jajja 1.2x 1200ms
- 연출:
  - c1: pose Jajja listen
  - c2: pose Akello read
  - c3: move Akello to [0.5, 0.7], pose read
  - c4: fx page turn sound
- 문장 (Int1):
  1. "Each evening Jajja helped Akello read aloud." — c1, c2
  2. "They sat under the big mango tree." — c1, c2
  3. "Akello improved with every practice session." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3, c4

## s6 — Akello reads fluently in class
- 배경: bg-02
- 등장: Akello read [0.3, 0.7]; Madam Rose praise [0.7, 0.7]; class cheer [0.5, 0.5]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Akello from left, pose read
  - c2: enter Madam Rose from right, pose praise
  - c3: react class cheer
  - c4: pose Akello smile
- 문장 (Int1):
  1. "Weeks later Akello read fluently in class." — c1, k1
  2. "Madam Rose praised her hard work." — c2
  3. "Akello knew practise makes you better." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello practise reading every day?' · 선택지: Yes, No · 정답: Yes · 힌트: She feels sad but determined.
- i2: tap, after s4 — 'Tap Jajja to see her smile.' · 대상: Jajja · 반응: smile react
- i3: tap, after s5 — 'Tap the book to see it open.' · 대상: book · 반응: open react
- i4: quiz, after s6 — 'What did Madam Rose announce?' · 선택지: 'Akello is the most improved reader', 'Auma won again', 'The competition is cancelled' · 정답: 'Akello is the most improved reader' · 힌트: Listen to the last scene.

## 오디오
- 내레이션: 영국식 영어, warm and encouraging voice
- 효과음: s4 soft sigh, s5 page turn, s6 cheering

## 일러스트 명세
- 배경 (4장): bg-01 home and dusty path; bg-02 classroom; bg-03 school hall; bg-04 mango tree
- 인물 포즈: Akello idle, walk, read, stumble, raise-hand, smile; Madam Rose idle, announce, praise; Jajja smile, listen; Auma idle, walk, read; Opolot idle, walk; class listen, cheer
- 핵심 사물: book in-bag; book open
- 총 파일 수: 24개 (상한 24개)