# boy-who-cried-wolf — The Boy Who Cried Wolf — 연출 가이드

*교훈: No one believes a liar, even when he tells the truth. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- boy — 외형: 양을 치는 소년 · 포즈: idle, shout, laugh, cry, weep
- wolf — 외형: 회색 털과 날카로운 이빨을 가진 늑대 · 포즈: lurk, attack

## s1 — A boy watches sheep on a green hill.
- 배경: A boy watches sheep on a green hill.
- 등장: boy idle [0.3, 0.7]
- 카메라: k1 zoom-in boy 1.3x 1500ms
- 연출:
  - c1: enter boy from left, pose idle
  - c2: emphasise boy idle, hand cupped to mouth as if whispering
  - c3: idle boy shifts from foot to foot, restless
- 문장 (Int1):
  1. "The boy tended his sheep on the green hill each morning." — c1
  2. "He whispered, 'I wish something would happen.'" — c2
  3. "The quiet day made him restless." — c3, k1

## s2 — The boy shouts 'Wolf!' as a joke.
- 배경: The boy shouts 'Wolf!' as a joke.
- 등장: boy shout [0.5, 0.6]
- 카메라: k1 zoom-in boy 1.4x 1200ms
- 연출:
  - c1: pose boy shout
  - c2: fx shout echo rolling down the hill
  - c3: fx hurried footsteps and voices climbing the path
  - c4: pose boy laugh, hiding a grin
- 문장 (Int1):
  1. "One afternoon he shouted, 'Wolf!' to scare the village." — c1, c2, k1
  2. "The villagers rushed up the hill because they heard the shout." — c3
  3. "They found no wolf and felt angry." — c4

## s3 — Villagers run up and find no wolf.
- 배경: Villagers run up and find no wolf.
- 등장: boy laugh [0.5, 0.6]
- 카메라: k1 focus boy 1.2x 1500ms
- 연출:
  - c1: pose boy laugh
  - c2: fx stern voices of the villagers from off screen
  - c3: emphasise boy idle, eyes glinting with mischief
- 문장 (Int1):
  1. "The boy laughed and said, 'It was only a joke.'" — c1
  2. "The villagers warned him not to lie again." — c2
  3. "He promised but his eyes glittered with mischief." — c3, k1

## s4 — The boy plays the same trick again.
- 배경: The boy plays the same trick again.
- 등장: boy shout [0.5, 0.6]
- 연출:
  - c1: pose boy shout
  - c2: emphasise boy playful
- 문장 (Int1):
  1. "Days later he shouted, 'Wolf!' again for fun." — c1
  2. "The villagers came again but saw nothing." — c1
  3. "They muttered, 'He will never learn.'" — c2

## s5 — A real wolf appears and the boy cries for help.
- 배경: A real wolf appears and the boy cries for help.
- 등장: wolf lurk [0.3, 0.7]; boy cry [0.7, 0.6]
- 카메라: k1 zoom-in wolf 1.3x 1500ms
- 연출:
  - c1: enter wolf from trees, pose lurk
  - c2: pose boy cry
  - c3: emphasise boy desperate
- 문장 (Int1):
  1. "A real wolf appeared near the flock at dusk." — c1, k1
  2. "The boy screamed, 'Help! The wolf is here!'" — c2
  3. "No one moved because they remembered his lies." — c3

## s6 — The wolf scatters the sheep while nobody comes.
- 배경: The wolf scatters the sheep while nobody comes.
- 등장: wolf attack [0.4, 0.7]; boy weep [0.6, 0.6]
- 연출:
  - c1: move wolf attack
  - c2: pose boy weep
  - c3: fx sad sound
- 문장 (Int1):
  1. "The wolf attacked the sheep while the villagers ignored the cries." — c1
  2. "Many sheep were lost and the boy wept." — c2
  3. "He learned that no one believes a liar." — c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s1 — 'What will the boy do next?' · 선택지: Shout for help, Play a trick, Fall asleep · 정답: Play a trick · 힌트: He feels restless and wants excitement.
- i2: tap, after s2 — 'Tap the boy to see his reaction.' · 반응: boy react laugh
- i3: predict, after s4 — 'Will the villagers come a third time?' · 선택지: Yes, No · 정답: No · 힌트: They are tired of his lies.
- i4: quiz, after s5 — 'Why did no one help the boy?' · 선택지: They were sleeping, They did not believe him, They were too far · 정답: They did not believe him · 힌트: Think about his earlier tricks.

## 오디오
- 내레이션: 영국식 영어, clear and expressive voice
- 효과음: s5 wolf growl, s6 sad music

## 일러스트 명세
- 배경 (6장): bg-01 green hill with sheep; bg-02 hill with boy shouting; bg-03 hill with villagers; bg-04 hill with boy shouting again; bg-05 dusk hill with wolf; bg-06 hill with wolf attacking sheep
- 인물 포즈: boy idle, shout, laugh, cry, weep; wolf lurk, attack
- 핵심 사물 (3–5개): shepherd crook; flock of sheep; wolf teeth; village path; sunset sky
- 총 파일 수: 18개 (상한 24개)
