# what-is-the-strongest — What Is the Strongest? — 연출 가이드

*교훈: Truth is the strongest of all. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- king — 외형: 왕관을 쓴 위엄 있는 왕 · 포즈: idle, think, nod, speak
- young man — 외형: 평범한 옷을 입은 젊은 남성 · 포즈: idle, stand, speak
- first man — 외형: 궁정 신하 복장의 첫 번째 남자 · 포즈: stand, speak
- second man — 외형: 궁정 신하 복장의 두 번째 남자 · 포즈: bow, speak
- third man — 외형: 궁정 신하 복장의 세 번째 남자 · 포즈: smile, speak
- men — 외형: 홀에 모인 신하들 · 포즈: listen

## 사물 시트
- 없음

## s1 — The question
- 배경: bg-01
- 등장: king idle [0.3, 0.6]; men listen [0.7, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter king from left, pose idle
  - c2: enter men from right, pose listen
  - c3: pose king speak
- 문장 (Int1):
  1. "Long ago, a king sat with his men in the great hall." — c1, c2
  2. "He asked them a big question." — c3
  3. "'What is the strongest thing in the world?'" — c3, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c3, k1

## s2 — Wine answer
- 배경: bg-01
- 등장: first man stand [0.5, 0.6]; king idle [0.3, 0.6]; men listen [0.7, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose first man stand
  - c2: pose first man speak
  - c3: react men listen
- 문장 (Int1):
  1. "The first man stood up quickly." — c1
  2. "'Wine is the strongest,' he said." — c2
  3. "'It can make people laugh or cry.'" — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s3 — King answer
- 배경: bg-01
- 등장: second man bow [0.5, 0.6]; king idle [0.3, 0.6]; men listen [0.7, 0.6]
- 연출:
  - c1: pose second man bow
  - c2: pose second man speak
  - c3: emphasise king idle
- 문장 (Int1):
  1. "The next man bowed low to the king." — c1
  2. "'My king, you are the strongest,' he said." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3

## s4 — Women answer
- 배경: bg-01
- 등장: third man smile [0.5, 0.6]; king idle [0.3, 0.6]; men listen [0.7, 0.6]
- 연출:
  - c1: pose third man smile
  - c2: pose third man speak
  - c3: pose third man speak
- 문장 (Int1):
  1. "A third man smiled and shook his head." — c1
  2. "'Women are the strongest,' he said." — c2
  3. "'They bring every person into the world.'" — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3

## s5 — Truth answer
- 배경: bg-01
- 등장: young man stand [0.5, 0.6]; king idle [0.3, 0.6]; men listen [0.7, 0.6]
- 카메라: k1 zoom-in young man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose young man stand
  - c2: pose young man speak
- 문장 (Int1):
  1. "Then a young man stood up slowly." — c1
  2. "'Truth is the strongest thing of all,' he said." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1

## s6 — Truth explanation
- 배경: bg-01
- 등장: young man speak [0.5, 0.6]; king idle [0.3, 0.6]; men listen [0.7, 0.6]
- 연출:
  - c1: pose young man speak
  - c2: pose young man speak
  - c3: pose young man speak
- 문장 (Int1):
  1. "'A lie cannot hide from truth for long.'" — c1
  2. "'Truth always comes out in the end.'" — c2
  3. "'Even a king must listen to truth.'" — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s7 — King agrees
- 배경: bg-01
- 등장: king think [0.3, 0.6]; young man idle [0.5, 0.6]; men listen [0.7, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose king think
  - c2: pose king nod
  - c3: pose king speak
- 문장 (Int1):
  1. "The king thought for a moment, and then he nodded." — c1, c2
  2. "'You are right,' he said." — c3
  3. "'Truth is the strongest of all.'" — c3, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'What will the young man say is the strongest?' · 선택지: Wine, The king, Women, Truth · 정답: Truth · 힌트: The young man thinks carefully before he speaks.
- i2: quiz, after s6 — 'What did the young man say is stronger than a king?' · 선택지: Wine, Truth, Women · 정답: Truth · 힌트: Truth always comes out in the end.
- i3: tap, after s1 — 'Tap the king to hear his question.' · 대상: king · 반응: speak react
- i4: tap, after s7 — 'Tap the king to see him agree.' · 대상: king · 반응: nod react

## 오디오
- 내레이션: 영국식 영어, 지혜롭고 차분한 목소리
- 효과음: s1 홀 웅성거림, s7 동의하는 낮은 소리

## 일러스트 명세
- 배경 (1장): bg-01 great hall
- 인물 포즈: king idle, think, nod, speak; young man idle, stand, speak; first man stand, speak; second man bow, speak; third man smile, speak; men listen
- 핵심 사물: 없음
- 총 파일 수: 15개 (상한 24개)
