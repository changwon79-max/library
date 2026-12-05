# goat-that-ate-homework — The Goat That Ate the Homework — 연출 가이드

*교훈: When things go wrong, start again. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀, 노란 꽃무늬 드레스, 왼쪽 손목에 할머니 팔찌 · 포즈: idle, write, walk, sad, happy, hold-jerrycan
- Nono — 외형: 염소 · 포즈: idle, sniff, chew
- Simba — 외형: 개 · 포즈: sleep, watch
- Apio — 외형: 어머니 · 포즈: call
- Jajja — 외형: 할머니 · 포즈: hug, comfort, sit
- Madam Rose — 외형: 선생님 · 포즈: take, read, smile

## 사물 시트
- homework — 상태: written → eaten → blank → rewritten
- pencil — 상태: dull → sharp
- jerrycan — 상태: empty → full

## s1 — The homework begins
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Simba sleep [0.7, 0.75]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose Akello write
  - c3: enter Simba from right, pose sleep
  - c4: fx evening breeze sound
- 문장 (Int1):
  1. "Akello sits under the big mango tree." — c1
  2. "She opens her notebook and begins writing." — c2
  3. "The evening sun shines on her yellow dress." — c1, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1, k1 · 4→c3, c4

## s2 — The goat eats the homework
- 배경: bg-01
- 등장: Akello hold-jerrycan [0.3, 0.7]; Apio call [0.7, 0.6]; Nono idle [0.5, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose Apio call
  - c2: move Akello to [0.8, 0.7], pose walk
  - c3: pose Nono sniff
  - c4: pose Nono chew
  - c5: fx paper tearing sound
- 문장 (Int1):
  1. "Mum calls Akello to fetch water from the borehole." — c1, k1
  2. "Akello leaves her book under the tree." — c2
  3. "Nono the goat sniffs the pages and eats them." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c4, c5

## s3 — The homework is gone
- 배경: bg-01
- 등장: Akello sad [0.4, 0.7]; Simba watch [0.6, 0.75]
- 연출:
  - c1: enter Akello from right, pose sad
  - c2: pose Simba watch
  - c3: fx sad sigh sound
- 문장 (Int1):
  1. "Akello comes back and looks around for her book." — c1
  2. "Her notebook is empty on the grass." — c1
  3. "She feels sad and surprised." — c1, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c2, c3

## s4 — Grandmother comforts
- 배경: bg-01
- 등장: Akello sad [0.4, 0.7]; Jajja hug [0.5, 0.7]; Simba sleep [0.7, 0.75]
- 카메라: k1 zoom-in Jajja 1.0x → 1.2x 1200ms
- 연출:
  - c1: enter Jajja from left, pose hug
  - c2: pose Jajja comfort
  - c3: pose Akello happy
  - c4: fx gentle humming sound
- 문장 (Int1):
  1. "Jajja comes and holds Akello's hand." — c1
  2. "She says, 'When things go wrong, start again.'" — c2, k1
  3. "Together they breathe and smile." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — Writing again
- 배경: bg-01
- 등장: Akello write [0.4, 0.7]; Jajja sit [0.6, 0.7]
- 카메라: k1 zoom-out Akello 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose Akello write
  - c2: fx pencil scratching sound
  - c3: pose Jajja sit
- 문장 (Int1):
  1. "Akello takes a fresh sheet of paper." — c1
  2. "She copies the questions carefully again." — c1, k1
  3. "Her pencil moves fast across the page." — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c1, c2 · 4→c3

## s6 — Proud moment at school
- 배경: bg-03
- 등장: Akello happy [0.4, 0.7]; Madam Rose take [0.6, 0.7]
- 카메라: k1 focus Madam Rose 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose happy
  - c2: enter Madam Rose from right, pose take
  - c3: pose Madam Rose read
  - c4: pose Madam Rose smile
  - c5: fx cheerful chime sound
- 문장 (Int1):
  1. "Madam Rose takes the new homework." — c2
  2. "She reads it and nods happily." — c3, k1
  3. "Akello feels proud of her effort." — c1, c4, c5
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c2 · 2→c3, k1
- Int2 연결: 1→c2 · 2→c3, k1 · 3→c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Akello do when she finds her homework gone?' · 선택지: Cry, Start again, Ask Mum · 정답: Start again · 힌트: Grandmother Jajja gives advice.
- i2: tap, after s3 — 'Tap Akello to see her reaction.' · 대상: Akello · 반응: sad react
- i3: tap, after s5 — 'Tap the pencil to hear it write.' · 대상: pencil · 반응: sharp react
- i4: quiz, after s6 — 'What did Jajja tell Akello to do?' · 선택지: Give up, Start again, Buy new book · 정답: Start again · 힌트: The moral of the story.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 저녁 바람 소리, s2 종이 찢기는 소리, s3 슬픈 한숨 소리, s4 부드러운 허밍 소리, s5 연필 쓰는 소리, s6 즐거운 차임 소리

## 일러스트 명세
- 배경 (2장): bg-01 mango tree area evening; bg-03 classroom doorway
- 인물 포즈: Akello idle, write, walk, sad, happy, hold-jerrycan; Nono idle, sniff, chew; Simba sleep, watch; Apio call; Jajja hug, comfort, sit; Madam Rose take, read, smile
- 핵심 사물: homework written; homework eaten; homework blank; homework rewritten
- 총 파일 수: 24개 (상한 24개)