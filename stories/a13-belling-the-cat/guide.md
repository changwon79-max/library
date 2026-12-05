# belling-the-cat — Belling the Cat — 연출 가이드

*교훈: It is one thing to say what to do, and another to do it. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- mice — 외형: 작은 회색 쥐들 무리 · 포즈: idle, play, hide, cheer, meet, think, scared
- cat — 외형: 큰 회색 고양이 · 포즈: sleep, chase, walk, sit
- old grey mouse — 외형: 나이 든 회색 쥐 · 포즈: speak, think
- young mouse — 외형: 젊은 회색 쥐 · 포즈: speak, excited
- smallest mouse — 외형: 아주 작은 회색 쥐 · 포즈: hide, squeak

## 사물 시트
- 없음

## s1 — The mice play
- 배경: bg-01
- 등장: mice play [0.3, 0.7]; cat sleep [0.7, 0.6]
- 카메라: k1 zoom-in cat 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mice from left, pose play
  - c2: enter cat from right, pose sleep
  - c3: pose mice play
  - c4: emphasise cat sleep
- 문장 (Int1):
  1. "A family of mice lived in an old house." — c1, c2
  2. "They played all day while a big cat slept nearby." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4
- Int2 연결: 1→c1 · 2→c3 · 3→c4, k1

## s2 — The cat chases
- 배경: bg-01
- 등장: cat chase [0.4, 0.5]; mice hide [0.8, 0.5]; smallest mouse squeak [0.75, 0.55]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose cat chase
  - c2: move cat to [0.6, 0.5], pose chase
  - c3: pose smallest mouse squeak
  - c4: move mice to [0.85, 0.5], pose hide
  - c5: react cat walk
  - c6: fx scratching sound
- 문장 (Int1):
  1. "One day the cat woke up and chased the mice." — c1, c2, k1
  2. "'Run!' cried the smallest mouse." — c3
  3. "They hid in their little hole until the cat went away." — c4, c5, c6
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c5, c6

## s3 — The meeting
- 배경: bg-02
- 등장: mice meet [0.4, 0.6]; old grey mouse speak [0.6, 0.6]
- 연출:
  - c1: enter mice from left, pose meet
  - c2: enter old grey mouse from right, pose speak
  - c3: pose old grey mouse speak
  - c4: pose mice think
  - c5: fx quiet murmur
- 문장 (Int1):
  1. "That night the mice held a meeting under the floor." — c1, c2
  2. "'We need a plan to stay safe,' said one mouse." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c4, c5

## s4 — The bell idea
- 배경: bg-02
- 등장: young mouse excited [0.5, 0.6]; mice meet [0.4, 0.6]; old grey mouse think [0.6, 0.6]
- 연출:
  - c1: pose young mouse excited
  - c2: pose young mouse speak
  - c3: emphasise young mouse speak
  - c4: react mice cheer
  - c5: fx soft bell tinkle
- 문장 (Int1):
  1. "A young mouse stood up with a clever idea." — c1
  2. "'Let us tie a bell round the cat's neck,' he said." — c2, c3
  3. "'Then we will hear it coming and run away.'" — c3, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c3, c5

## s5 — The mice cheer
- 배경: bg-02
- 등장: mice cheer [0.5, 0.5]; young mouse excited [0.5, 0.55]
- 연출:
  - c1: pose mice cheer
  - c2: fx cheering sound
  - c3: move mice to [0.3, 0.5], pose cheer
- 문장 (Int1):
  1. "'What a clever plan!' the mice cheered." — c1, c2
  2. "They danced and clapped their paws with joy." — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c3

## s6 — The question
- 배경: bg-02
- 등장: old grey mouse think [0.5, 0.5]; mice think [0.4, 0.55]
- 연출:
  - c1: pose old grey mouse think
  - c2: pose old grey mouse speak
  - c3: pose mice think
  - c4: emphasise old grey mouse speak
  - c5: fx silence
- 문장 (Int1):
  1. "Then an old grey mouse spoke up." — c1, c2
  2. "'A clever plan, but who will be brave and bell the cat?'" — c2, c4
  3. "The mice looked at each other and stayed quiet." — c3, c5
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c2, c4 · 3→c3, c5
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, c5 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the young mouse suggest?' · 선택지: Bell the cat, Move away, Fight the cat · 정답: Bell the cat · 힌트: The mice need to hear the cat coming.
- i2: tap, after s4 — 'Tap the young mouse to hear his idea.' · 대상: young mouse · 반응: speak react
- i3: tap, after s5 — 'Tap the mice to see them dance.' · 대상: mice · 반응: cheer react
- i4: quiz, after s6 — 'What did the old mouse ask?' · 선택지: Who will bell the cat?, Where is the cat?, When is the meeting? · 정답: Who will bell the cat? · 힌트: The last scene has the answer.

## 오디오
- 내레이션: 영국식 영어, 차분하고 분명한 목소리
- 효과음: s2 긁는 소리, s3 조용한 웅성거림, s5 환호 소리, s6 정적

## 일러스트 명세
- 배경 (2장): bg-01 old house kitchen; bg-02 mouse meeting place under the floor
- 인물 포즈: mice idle, play, hide, cheer, meet, think, scared; cat sleep, chase, walk, sit; old grey mouse speak, think; young mouse speak, excited; smallest mouse hide, squeak
- 핵심 사물: 없음
- 총 파일 수: 19개 (상한 24개)
