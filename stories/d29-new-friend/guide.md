# new-friend — The New Friend — 연출 가이드

*교훈: A new friend is a new adventure. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀, 노란 꽃무늬 드레스 · 포즈: idle, wear-dress, pack-bag, ready, walk, wave
- Opolot — 외형: 소년 · 포즈: idle, walk
- Auma — 외형: 소녀 · 포즈: idle, walk
- Madam Rose — 외형: 교사 · 포즈: idle, introduce, smile
- new pupil — 외형: 새로운 소녀, 수줍은 표정 · 포즈: idle, shy, wave

## 사물 시트
- dress — 상태: not-worn → worn
- bag — 상태: empty → packed
- posho — 상태: loose → in-bag
- cassava — 상태: loose → in-bag
- groundnuts — 상태: loose → in-bag

## s1 — Getting ready
- 배경: bg-01
- 등장: Akello idle [0.5, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello wear-dress
  - c2: pose Akello pack-bag
  - c3: pose Akello ready
  - c4: fx soft fabric rustle
- 문장 (Int1):
  1. "Akello wears her yellow flower dress." — c1
  2. "She packs posho, cassava and groundnuts in her bag." — c2
  3. "Akello feels ready for school." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — Walking to school
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.35, 0.7]; Auma walk [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move Akello to [0.8, 0.7], pose walk
  - c2: move Opolot to [0.9, 0.7], pose walk
  - c3: move Auma to [0.95, 0.7], pose walk
  - c4: fx footsteps on dust
- 문장 (Int1):
  1. "Akello walks to school with Opolot and Auma." — c1, c2, k1
  2. "Akello, Opolot and Auma pass the big mango tree." — c1, c2, c3
  3. "They reach the borehole and walk on to school." — c1, c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c1, c2, c3
- Int2 연결: 1→c1, k1 · 2→c1, c2, c3 · 3→c1, c2, c3

## s3 — New pupil introduction
- 배경: bg-03
- 등장: Madam Rose introduce [0.3, 0.5]; new pupil shy [0.7, 0.5]; Akello idle [0.5, 0.7]; Opolot idle [0.4, 0.7]; Auma idle [0.6, 0.7]
- 카메라: k1 zoom-in new pupil 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Madam Rose introduce
  - c2: pose Madam Rose smile
  - c3: pose new pupil shy
  - c4: pose Akello wave
  - c5: react new pupil wave
- 문장 (Int1):
  1. "Madam Rose introduces a new pupil to the class." — c1
  2. "'This is our new pupil,' Madam Rose said with a smile." — c2, k1
  3. "Akello looked at the new girl and waved her hand." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c4, c5

## s4 — Lunch alone
- 배경: bg-04
- 등장: new pupil shy [0.5, 0.6]; Akello idle [0.2, 0.6]
- 카메라: k1 zoom-in new pupil 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter new pupil from left, pose shy
  - c2: enter Akello from right, pose idle
  - c3: emphasise new pupil shy
  - c4: move Akello to [0.5, 0.6], pose walk
- 문장 (Int1):
  1. "At lunch the new pupil sits alone." — c1, c3, k1
  2. "Akello sees the new pupil eating posho." — c2
  3. "Akello decides to sit beside the new pupil." — c4
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c4

## s5 — Akello invites
- 배경: bg-04
- 등장: Akello idle [0.4, 0.6]; new pupil shy [0.5, 0.6]; Opolot walk [0.1, 0.6]; Auma walk [0.9, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Akello wave
  - c2: react new pupil wave
  - c3: enter Opolot from left, pose walk
  - c4: enter Auma from right, pose walk
  - c5: move Opolot to [0.3, 0.6], pose idle
  - c6: move Auma to [0.7, 0.6], pose idle
- 문장 (Int1):
  1. "'May I sit with you?' Akello asked kindly." — c1
  2. "The new pupil nodded, and they ate their lunch together." — c2
  3. "Opolot and Auma came to join them with food to share." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5

## s6 — Sharing food
- 배경: bg-04
- 등장: Akello idle [0.4, 0.6]; new pupil idle [0.5, 0.6]; Opolot idle [0.3, 0.6]; Auma idle [0.7, 0.6]
- 카메라: k1 zoom-out Akello 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose Akello wave
  - c2: react new pupil wave
  - c3: react Opolot idle
  - c4: react Auma idle
  - c5: move Akello to [0.8, 0.6], pose walk
  - c6: move new pupil to [0.8, 0.6], pose wave
  - c7: fx happy sharing sound
- 문장 (Int1):
  1. "Akello shares posho and groundnuts with the new pupil." — c1
  2. "Akello and the new pupil feel happy and promise to play." — c2
  3. "A new friend is a new adventure." — c7
- Starter 연결: 1→c1 · 2→c7
- Easy 연결: 1→c1, c2 · 2→c7
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5 · 4→c7

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello invite the new pupil to share lunch?' · 선택지: Yes, No · 정답: Yes · 힌트: Akello feels sorry for the new pupil.
- i2: tap, after s4 — 'Tap the new pupil to see her shy smile.' · 대상: new pupil · 반응: wave react
- i3: tap, after s5 — 'Tap Akello to see her wave.' · 대상: Akello · 반응: wave react
- i4: quiz, after s6 — 'What fruit did the new pupil share with Akello?' · 선택지: mango, apple, banana · 정답: mango · 힌트: She offered a ripe mango.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 친근한 목소리
- 효과음: s4 조용한 점심 소리, s6 즐거운 공유 소리

## 일러스트 명세
- 배경 (4장): bg-01 home interior; bg-02 red dust track; bg-03 classroom; bg-04 school grounds with mango tree
- 인물 포즈: Akello idle, wear-dress, pack-bag, ready, walk, wave; Opolot idle, walk; Auma idle, walk; Madam Rose idle, introduce, smile; new pupil idle, shy, wave
- 핵심 사물: bag packed; posho in-bag; cassava in-bag; groundnuts in-bag
- 총 파일 수: 24개 (상한 24개)