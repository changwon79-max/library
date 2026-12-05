# lost-key — The Lost Key — 연출 가이드

*교훈: Telling the truth is always best. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 빨간 리본을 한 소녀 · 포즈: idle, walk, hold-mango, look-bag, gasp, afraid, tell-truth, happy
- Apio — 외형: 따뜻한 미소의 어머니 · 포즈: idle, give-key, smile, hug
- Okello — 외형: 온화한 표정의 아버지 · 포즈: idle, smile, nod
- Jajja — 외형: 할머니 · 포즈: idle
- Nono — 외형: 어린 아이 · 포즈: idle
- Simba — 외형: 어린 아이 · 포즈: idle

## 사물 시트
- key — 상태: in-bag → lost → found

## s1 — The key given
- 배경: bg-01
- 등장: Apio idle [0.3, 0.7]; Akello idle [0.7, 0.7]
- 카메라: k1 zoom-in key 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Apio from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: pose Apio give-key
  - c4: pose Akello idle
  - c5: pose key in-bag
- 문장 (Int1):
  1. "One sunny morning, Apio gave Akello the house key." — c1, c2, c3
  2. "'Please fetch water from the borehole,' said Apio." — c3
  3. "'Yes, Mum,' said Akello, putting the key in her cloth bag." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s2 — The key lost
- 배경: bg-02
- 등장: Akello walk [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move Akello to [0.5, 0.7], pose walk
  - c2: pose Akello hold-mango
  - c3: pose key lost
  - c4: move Akello to [0.8, 0.7], pose walk
- 문장 (Int1):
  1. "On the path, Akello stopped under the big mango tree." — c1, k1
  2. "She picked a ripe mango and ate it slowly." — c2
  3. "The key slipped out of her cloth bag without a sound." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — The key missing
- 배경: bg-03
- 등장: Akello look-bag [0.5, 0.7]
- 연출:
  - c1: pose Akello look-bag
  - c2: pose Akello gasp
  - c3: pose key lost
- 문장 (Int1):
  1. "At the borehole, Akello filled her yellow jerrycan with water." — c1
  2. "Then she looked in her cloth bag and gasped." — c1, c2
  3. "'The key is gone! Oh no!' she cried." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s4 — The truth told
- 배경: bg-01
- 등장: Akello afraid [0.4, 0.7]; Apio idle [0.3, 0.6]; Okello idle [0.6, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose afraid
  - c2: pose Akello tell-truth
  - c3: pose Apio smile
  - c4: pose Okello nod
- 문장 (Int1):
  1. "Akello walked home slowly, feeling very afraid." — c1, k1
  2. "'Mum, Dad, I lost the house key,' she said softly." — c2
  3. "Her eyes were wet, but she told the truth." — c2, c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2 · 4→c3, c4

## s5 — Search together
- 배경: bg-01
- 등장: Apio hug [0.3, 0.6]; Okello smile [0.6, 0.6]; Akello happy [0.45, 0.7]; Nono idle [0.2, 0.7]; Simba idle [0.8, 0.7]
- 연출:
  - c1: pose Apio hug
  - c2: pose Okello smile
  - c3: pose Akello happy
  - c4: exit Nono to left
  - c5: exit Simba to right
- 문장 (Int1):
  1. "Apio and Okello smiled gently at their daughter." — c1, c2
  2. "'Thank you for telling the truth,' said Okello." — c2
  3. "'Now we will all search together,' said Apio." — c1, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c2 · 3→c1, c3
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c1, c3

## s6 — The key found
- 배경: bg-02
- 등장: Akello happy [0.5, 0.7]; Apio smile [0.3, 0.6]; Okello nod [0.7, 0.6]
- 카메라: k1 zoom-in key 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose Akello happy
  - c2: pose key found
  - c3: pose Apio smile
  - c4: pose Okello nod
- 문장 (Int1):
  1. "They searched near the mango tree and along the dusty path." — c1, c3, c4
  2. "'Here it is!' cried Akello, holding up the key." — c1, c2, k1
  3. "Telling the truth is always best." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c1, c2, k1 · 3→c3, c4
- Int2 연결: 1→c1, c3, c4 · 2→c1, c2, k1 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello find the key?' · 선택지: Yes, No · 정답: Yes · 힌트: Her family will help her search.
- i2: quiz, after s4 — 'What did Akello tell her parents?' · 선택지: She lost the key, She broke a plate, She saw a lion · 정답: She lost the key · 힌트: She spoke the truth at the door.
- i3: tap, after s1 — 'Tap the key to see it safe in the bag.' · 대상: key · 반응: in-bag react
- i4: tap, after s6 — 'Tap Akello to see her happy dance.' · 대상: Akello · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, 부드럽고 차분한 목소리
- 효과음: s3 헐떡임 소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 home interior; bg-02 dusty path with mango tree; bg-03 borehole clearing
- 인물 포즈: Akello idle, walk, hold-mango, look-bag, gasp, afraid, tell-truth, happy; Apio idle, give-key, smile, hug; Okello idle, smile, nod; Jajja idle; Nono idle; Simba idle
- 핵심 사물: key in-bag; key lost; key found
- 총 파일 수: 24개 (상한 24개)
