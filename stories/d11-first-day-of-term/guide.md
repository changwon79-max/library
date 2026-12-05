# first-day-of-term — The First Day of Term — 연출 가이드

*교훈: New beginnings are exciting. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: Ugandan schoolgirl in uniform · 포즈: idle, wake, walk, hurt, laugh, excited
- Opolot — 외형: Ugandan schoolboy in uniform · 포즈: call, shout
- Auma — 외형: Ugandan schoolgirl in uniform · 포즈: call, shout
- Madam Rose — 외형: Ugandan teacher in smart dress · 포즈: welcome, smile
- Apio — 외형: Ugandan woman in colourful gomesi · 포즈: give
- Jajja — 외형: Ugandan grandmother in traditional dress · 포즈: help
- Etop — 외형: Ugandan small boy in shorts · 포즈: walk

## 사물 시트
- shoes — 상태: stiff → pinching → comfortable
- bag — 상태: empty → packed

## s1 — Morning wake-up
- 배경: bg-01
- 등장: Akello wake [0.3, 0.6]; Apio give [0.7, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms; k2 focus shoes 1.2x 1000ms
- 연출:
  - c1: enter Akello from bottom, pose wake
  - c2: pose Akello excited
  - c3: enter Apio from right, pose give
  - c4: react Apio give
  - c5: emphasise shoes pinching
  - c6: pose Akello hurt
- 문장 (Int1):
  1. "Akello woke up early, excited about the first day of term." — c1, c2, k1
  2. "Her mum Apio gave her warm porridge for breakfast." — c3, c4
  3. "Her new shoes were stiff and they pinched her toes." — c5, c6, k2
- Starter 연결: 1→c1, c2 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, c6
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, c6 · 4→c5, c6

## s2 — Walk to school
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Etop walk [0.1, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: move Akello to [0.7, 0.7], pose walk
  - c3: enter Etop from left, pose walk
  - c4: move Etop to [0.5, 0.75], pose walk
  - c5: pose Akello hurt
  - c6: pose Akello walk
- 문장 (Int1):
  1. "Akello walked along the dusty path past the big mango tree." — c1, c2, k1
  2. "Her little brother Etop walked behind her." — c3, c4
  3. "Her feet hurt, but she kept walking happily." — c5, c6
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5, c6
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c2 · 4→c5, c6

## s3 — Friends meet
- 배경: bg-02
- 등장: Opolot call [0.3, 0.6]; Auma call [0.5, 0.6]; Akello laugh [0.4, 0.7]
- 카메라: k1 zoom-in Opolot 1.0x → 1.3x 1500ms; k2 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Opolot from right, pose call
  - c2: enter Auma from right, pose call
  - c3: pose Opolot shout
  - c4: pose Auma shout
  - c5: pose Akello laugh
  - c6: pose Akello idle
- 문장 (Int1):
  1. "'Akello!' called Opolot and Auma from the road." — c1, c2, k1
  2. "'Happy new term!' they shouted together." — c3, c4
  3. "Akello laughed and her feet felt much better." — c5, c6, k2
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, c6
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5, c6

## s4 — School gate greeting
- 배경: bg-03
- 등장: Madam Rose welcome [0.6, 0.6]; Akello walk [0.3, 0.7]; Opolot call [0.4, 0.7]; Auma call [0.5, 0.7]
- 카메라: k1 focus Madam Rose 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from left, pose call
  - c3: enter Auma from left, pose call
  - c4: pose Madam Rose welcome
  - c5: pose Madam Rose smile
- 문장 (Int1):
  1. "At Amen Christian N/P School, the friends greeted Madam Rose." — c1, c2, c3
  2. "'Good morning, Madam Rose,' they said politely." — c2, c3
  3. "'Welcome back, children,' she said with a warm smile." — c5, k1
- Starter 연결: 1→c5, k1 · 2→c1, c2, c3
- Easy 연결: 1→c4, c5 · 2→c1, c2, c3
- Int2 연결: 1→c1, c2, c4 · 2→c2, c3 · 3→c5, k1

## s5 — First lesson
- 배경: bg-04
- 등장: Madam Rose welcome [0.5, 0.4]; Akello idle [0.3, 0.7]
- 카메라: k1 focus Madam Rose 1.2x 1500ms; k2 focus Akello 1.2x 1500ms
- 연출:
  - c1: pose Madam Rose welcome
  - c2: pose Madam Rose smile
  - c3: pose Akello idle
  - c4: fx writing sound
- 문장 (Int1):
  1. "Madam Rose, the teacher, welcomed the class warmly." — c1, k1
  2. "She wrote the date on the board." — c2, c4
  3. "Akello listened and wrote in her book." — c3, k2
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c3 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, k2

## s6 — Playtime and mango
- 배경: bg-05
- 등장: Akello laugh [0.3, 0.7]; Opolot shout [0.4, 0.7]; Auma shout [0.5, 0.7]
- 카메라: k1 pan right 0.3; k2 focus Akello 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose laugh
  - c2: enter Opolot from left, pose shout
  - c3: enter Auma from left, pose shout
  - c4: pose Akello laugh
  - c5: pose Auma shout
  - c6: pose Akello laugh
- 문장 (Int1):
  1. "After lessons, the friends played games in the school yard." — c1, c2, c3
  2. "They shared a ripe mango under the big tree." — c1, c2, c3
  3. "'New beginnings are exciting,' she said happily." — c4, k2
- Starter 연결: 1→c1, c2, c3 · 2→c4, k2
- Easy 연결: 1→c1, c2, c3 · 2→c1, c2, c3 · 3→c6
- Int2 연결: 1→c1, c2, c3 · 2→c1, c2, c3 · 3→c4, k2 · 4→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Akello to see her walk.' · 대상: Akello · 반응: walk react
- i2: predict, after s3 — 'Will Akello enjoy her first day at school?' · 선택지: Yes, No · 정답: Yes · 힌트: She laughs with her friends under the mango tree.
- i3: tap, after s5 — 'Tap Madam Rose to see her smile.' · 대상: Madam Rose · 반응: smile react
- i4: quiz, after s6 — 'What did Madam Rose write on the board?' · 선택지: The date, A story, A sum · 정답: The date · 힌트: She wrote it at the start of the first lesson.

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s1 porridge bubbling; s3 laughter; s4 school bell; s5 writing sound; s6 playing chatter

## 일러스트 명세
- 배경 (5장): bg-01 Akello's home interior; bg-02 village path with mango tree; bg-03 school gate; bg-04 classroom; bg-05 school yard
- 인물 포즈: Akello idle, wake, walk, hurt, laugh, excited; Opolot call, shout; Auma call, shout; Madam Rose welcome, smile; Apio give; Etop walk
- 핵심 사물: shoes stiff; shoes pinching; shoes comfortable; bag empty; bag packed
- 총 파일 수: 24개 (상한 24개)