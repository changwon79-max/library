# new-teacher — The New Teacher — 연출 가이드

*교훈: Kindness welcomes everyone. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 작은 천 가방을 멘 소녀 · 포즈: idle, walk, eat, smile, run
- new teacher — 외형: 무거운 책 가방을 든 젊은 교사 · 포즈: idle, lost, carry, unpack, walk
- Madam Rose — 외형: 교무실 문가에 선 베테랑 교사 · 포즈: idle, welcome
- Jajja — 외형: 저녁 불을 쬐는 할머니 · 포즈: idle, listen
- Nono — 외형: 마당에 묶인 염소 · 포즈: idle
- Simba — 외형: 마당에 앉은 개 · 포즈: idle
- Children — 외형: 복도에 선 아이들 무리 · 포즈: wave

## 사물 시트
- books — 상태: packed → carried → unpacked

## s1 — Morning at home
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Nono idle [0.15, 0.8]; Simba idle [0.85, 0.8]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose Akello eat
  - c3: pose Akello walk
  - c4: enter Nono from right, pose idle
  - c5: enter Simba from right, pose idle
  - c6: fx morning bird sound
  - fx1: morning bird sound
- 문장 (Int1):
  1. "Akello woke up early in the mud-brick house near Soroti." — c1, k1
  2. "It was market day, so Mum took tomatoes to sell." — c6
  3. "Akello ate porridge and took her cloth bag." — c2, c3
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c6 · 3→c2, c3 · 4→c4, c5

## s2 — Lost at the gate
- 배경: bg-02
- 등장: Akello idle [0.2, 0.7]; new teacher lost [0.7, 0.7]; books packed [0.7, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter new teacher from right, pose lost
  - c3: pose new teacher lost
  - c4: pose Akello smile
  - c5: move Akello to [0.5, 0.7], pose walk
- 문장 (Int1):
  1. "At the school gate, Akello saw a new teacher." — c1, c2, k1
  2. "The new teacher looked lost with a heavy bag of books." — c3
  3. "Akello felt sorry and decided to help." — c4, c5
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c4, c5

## s3 — Offering help
- 배경: bg-02
- 등장: Akello smile [0.3, 0.7]; new teacher idle [0.7, 0.7]
- 카메라: k1 focus new teacher 1.2x 1200ms
- 연출:
  - c1: pose Akello smile
  - c2: pose new teacher idle
  - c3: pose Akello smile
- 문장 (Int1):
  1. "'Good morning, madam, are you looking for someone?' asked Akello." — c1
  2. "'I am new and cannot find the staff room,' said the teacher." — c2, k1
  3. "'I can help you,' said Akello with a big smile." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2 · 3→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1 · 4→c3

## s4 — Down the corridor
- 배경: bg-03
- 등장: Akello walk [0.2, 0.7]; new teacher walk [0.3, 0.7]; Children wave [0.6, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter new teacher from left, pose walk
  - c3: move Akello to [0.7, 0.7], pose walk
  - c4: move new teacher to [0.7, 0.7], pose walk
  - c5: enter Children from right, pose wave
  - c6: pose Akello smile
- 문장 (Int1):
  1. "Akello led the new teacher past the classrooms." — c1, c2, k1
  2. "They walked down the long corridor together." — c3, c4
  3. "Some children waved as they passed." — c5, c6
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c3 · 2→c3
- Int2 연결: 1→c1, c3 · 2→c3 · 3→c5

## s5 — Staff room welcome
- 배경: bg-04
- 등장: Akello idle [0.3, 0.7]; new teacher carry [0.5, 0.7]; Madam Rose welcome [0.7, 0.7]; books carried [0.5, 0.75]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Akello to [0.3, 0.7], pose idle
  - c2: move new teacher to [0.5, 0.7], pose carry
  - c3: pose Akello smile
  - c4: enter Madam Rose from right, pose welcome
  - c5: pose Madam Rose welcome
  - c6: pose new teacher idle
- 문장 (Int1):
  1. "At last they reached the staff room door." — c1, c2
  2. "'Here is the staff room,' said Akello." — c3
  3. "Madam Rose said, 'Thank you, Akello, that was very kind.'" — c4, c5, k1
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c3 · 2→c4 · 3→c5
- Int2 연결: 1→c1 · 2→c3 · 3→c4, c5, k1 · 4→c5, c6

## s6 — Evening at home
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Jajja listen [0.7, 0.7]; books unpacked [0.5, 0.75]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: pose books unpacked
  - c2: enter Akello from left, pose run
  - c3: enter Jajja from right, pose idle
  - c4: pose Akello smile
  - c5: pose Jajja listen
  - c6: fx evening cricket sound
  - fx2: evening cricket sound
- 문장 (Int1):
  1. "The new teacher smiled and unpacked her books." — c1
  2. "Akello ran to class, happy to have helped." — c2
  3. "That evening she told Jajja about the new teacher." — c3, c5, c6
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c2 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2 · 3→c4, c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Akello help the new teacher find the staff room?' · 선택지: Yes, No · 정답: Yes · 힌트: Akello is kind and polite.
- i2: tap, after s3 — 'Tap the new teacher to see her smile.' · 대상: new teacher · 반응: idle react
- i3: tap, after s4 — 'Tap the children to see them wave.' · 대상: Children · 반응: wave react
- i4: quiz, after s5 — 'Who welcomed the new teacher at the staff room?' · 선택지: Madam Rose, Akello, Jajja · 정답: Madam Rose · 힌트: She came out with a warm smile.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 아침 새소리, s6 저녁 귀뚜라미 소리

## 일러스트 명세
- 배경 (4장): bg-01 mud-brick house interior; bg-02 school gate; bg-03 school corridor; bg-04 staff room doorway
- 인물 포즈: Akello idle, walk, eat, smile, run; new teacher idle, lost, carry, unpack, walk; Madam Rose idle, welcome; Jajja idle, listen; Nono idle; Simba idle; Children wave
- 핵심 사물: books packed; books carried; books unpacked
- 총 파일 수: 24개 (상한 24개)