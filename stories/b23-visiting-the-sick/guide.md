# visiting-the-sick — Visiting the Sick — 연출 가이드

*교훈: Visit the sick and bring them comfort. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Rabbi Akiva — 외형: 수염을 기른 지혜로운 노인 · 포즈: idle, walk, sweep, sit, speak, glad
- student — 외형: 젊은 제자 · 포즈: sick-lay, sick-sit, smile, hold-hand, strong-sit

## 사물 시트
- room — 상태: dark-dusty → swept → bright-airy
- broom — 상태: unused → used
- window — 상태: closed → open

## s1 — Student falls sick
- 배경: bg-01
- 등장: student sick-lay [0.5, 0.7]
- 연출:
  - c1: enter student from fade, pose sick-lay
  - c2: emphasise student sick-lay
  - c3: fx quiet empty room
- 문장 (Int1):
  1. "One of Rabbi Akiva's students fell sick." — c1
  2. "He lay alone in bed, and nobody came to visit him." — c2
  3. "The other teachers stayed away." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Rabbi Akiva hears and goes
- 배경: bg-02
- 등장: Rabbi Akiva walk [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Rabbi Akiva from left, pose walk
  - c2: pose Rabbi Akiva walk
  - c3: move Rabbi Akiva to [0.7, 0.7], pose walk
- 문장 (Int1):
  1. "When Rabbi Akiva heard the news, he felt sad for his student." — c1
  2. "'I must visit him today,' he said." — c2
  3. "He set out at once with a kind heart." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s3 — Dark room discovered
- 배경: bg-01
- 등장: Rabbi Akiva idle [0.3, 0.7]; student sick-lay [0.7, 0.7]
- 카메라: k1 zoom-in student 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Rabbi Akiva from left, pose idle
  - c2: pose Rabbi Akiva idle
  - c3: emphasise student sick-lay
  - c4: fx dust motes in air
- 문장 (Int1):
  1. "Rabbi Akiva found his student lying alone in a dark room." — c1, c3, k1
  2. "The floor was dusty, and the air felt stale." — c4
  3. "Nobody had cleaned the room for days." — c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c3 · 2→c4 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c4 · 3→c2, c3

## s4 — Cleaning the room
- 배경: bg-01
- 등장: Rabbi Akiva sweep [0.4, 0.7]; student sick-lay [0.7, 0.7]; broom used [0.4, 0.8]; window open [0.8, 0.3]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Rabbi Akiva sweep
  - c2: react broom used
  - c3: fx water sprinkling sound
  - c4: react window open
  - c5: fx fresh air breeze
- 문장 (Int1):
  1. "Rabbi Akiva took a broom and swept the dusty floor." — c1, c2
  2. "He sprinkled water to settle the dust." — c3
  3. "Then he opened the window to let in fresh air." — c4, c5, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c4, c5, k1

## s5 — Kind words and comfort
- 배경: bg-01
- 등장: Rabbi Akiva sit [0.4, 0.7]; student sick-sit [0.6, 0.7]
- 카메라: k1 zoom-in Rabbi Akiva 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Rabbi Akiva sit
  - c2: pose student sick-sit
  - c3: react Rabbi Akiva speak
  - c4: react student hold-hand
  - c5: fx soft talking sound
- 문장 (Int1):
  1. "Rabbi Akiva sat beside the bed and held his student's hand." — c1, c3, c4
  2. "'Rest now,' he said kindly, 'you are not alone.'" — c3, k1
  3. "They talked softly, and the student felt comforted." — c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c3 · 2→c3, k1 · 3→c4, c5
- Int2 연결: 1→c1, c3, c4 · 2→c3, k1 · 3→c4, c5

## s6 — Student recovers and thanks
- 배경: bg-01
- 등장: student strong-sit [0.5, 0.7]; Rabbi Akiva glad [0.3, 0.7]
- 연출:
  - c1: pose student strong-sit
  - c2: react student smile
  - c3: pose Rabbi Akiva glad
  - c4: fx warm atmosphere
- 문장 (Int1):
  1. "Soon the student grew strong again." — c1
  2. "'Teacher, you gave me life,' he said with a smile." — c2
  3. "Rabbi Akiva felt glad he had come to visit." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Rabbi Akiva reach his student in time?' · 선택지: Yes, No · 정답: Yes · 힌트: He set out at once with a kind heart.
- i2: tap, after s3 — 'Tap the broom to see Rabbi Akiva sweep.' · 대상: broom · 반응: used react
- i3: tap, after s4 — 'Tap the window to let in fresh air.' · 대상: window · 반응: open react
- i4: tap, after s5 — 'Tap the student to see him smile.' · 대상: student · 반응: smile react
- i5: quiz, after s6 — 'What did Rabbi Akiva teach at the end?' · 선택지: 'Visit the sick and bring them comfort.', 'Study hard every day.', 'Clean your room often.' · 정답: 'Visit the sick and bring them comfort.' · 힌트: The last sentence tells us.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 먼지 소리, s4 물 뿌리는 소리·바람 소리, s5 조용한 대화 소리, s6 따뜻한 분위기 소리

## 일러스트 명세
- 배경 (2장): bg-01 student's small room; bg-02 road to small house
- 인물 포즈: Rabbi Akiva idle, walk, sweep, sit, speak, glad; student sick-lay, sick-sit, smile, hold-hand, strong-sit
- 핵심 사물: room dark-dusty; room swept; room bright-airy; broom unused; broom used; window closed; window open
- 총 파일 수: 20개 (상한 24개)
