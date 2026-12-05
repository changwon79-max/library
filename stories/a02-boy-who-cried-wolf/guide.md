# boy-who-cried-wolf — The Boy Who Cried Wolf — 연출 가이드

*교훈: No one believes a liar, even when he tells the truth. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- boy — 외형: 양을 치는 소년 · 포즈: idle, shout, laugh, mischief, weep
- wolf — 외형: 회색 털과 날카로운 이빨을 가진 늑대 · 포즈: lurk, prowl
- villagers — 외형: 마을 사람들 · 포즈: run, warn
- sheep — 외형: 하얀 양 떼 · 포즈: graze, scatter

## 사물 시트
- 없음

## s1 — The boy on the hill
- 배경: bg-01
- 등장: boy idle [0.3, 0.7]; sheep graze [0.6, 0.75]
- 카메라: k1 zoom-in boy 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter boy from left, pose idle
  - c2: pose sheep graze
  - c3: react boy idle
- 문장 (Int1):
  1. "The boy tended his sheep on the green hill each morning." — c1, c2
  2. "He whispered, 'I wish something would happen.'" — c1
  3. "The quiet day made him restless." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c1

## s2 — The false alarm
- 배경: bg-01
- 등장: boy shout [0.5, 0.6]; villagers run [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose boy shout
  - c2: fx shout echo down the hill
  - c3: move villagers to [0.5, 0.7], pose run
- 문장 (Int1):
  1. "One afternoon he shouted, 'Wolf!' to scare the village." — c1, c2
  2. "The villagers rushed up the hill because they heard the shout." — c3, k1
  3. "They found no wolf and felt angry." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3

## s3 — No wolf at all
- 배경: bg-01
- 등장: boy laugh [0.5, 0.6]; villagers warn [0.7, 0.7]
- 연출:
  - c1: pose boy laugh
  - c2: pose villagers warn
  - c3: react boy mischief
- 문장 (Int1):
  1. "The boy laughed and said, 'It was only a joke.'" — c1
  2. "The villagers warned him not to lie again." — c2
  3. "He promised but his eyes glittered with mischief." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c2 · 2→c3 · 3→c1

## s4 — The trick again
- 배경: bg-01
- 등장: boy shout [0.5, 0.6]; villagers run [0.7, 0.7]
- 연출:
  - c1: pose boy shout
  - c2: move villagers to [0.5, 0.7], pose run
  - c3: react villagers warn
- 문장 (Int1):
  1. "Days later he shouted, 'Wolf!' again for fun." — c1
  2. "The villagers came again but saw nothing." — c2
  3. "They muttered, 'He will never learn.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — A real wolf
- 배경: bg-02
- 등장: wolf lurk [0.3, 0.7]; boy shout [0.7, 0.6]; sheep graze [0.5, 0.75]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from right, pose lurk
  - c2: pose boy shout
  - c3: react sheep graze
- 문장 (Int1):
  1. "A real wolf appeared near the flock at dusk." — c1, k1
  2. "The boy screamed, 'Help! The wolf is here!'" — c2
  3. "No one moved because they remembered his lies." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — The empty field
- 배경: bg-02
- 등장: wolf prowl [0.2, 0.7]; sheep scatter [0.8, 0.75]; boy weep [0.5, 0.6]
- 연출:
  - c1: move wolf to [0.3, 0.7], pose prowl
  - c2: move sheep to [0.9, 0.75], pose scatter
  - c3: pose boy weep
  - c4: fx distant bleating fades away
- 문장 (Int1):
  1. "The wolf came to the field while the villagers ignored the cries." — c1, c2
  2. "The sheep were gone and the boy wept." — c2, c3
  3. "He learned that no one believes a liar." — c3, c4
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the boy cry wolf again?' · 선택지: Yes, No · 정답: Yes · 힌트: His eyes glitter with mischief.
- i2: tap, after s2 — 'Tap the boy to hear his shout.' · 대상: boy · 반응: shout react
- i3: quiz, after s4 — 'Why did the villagers come up the hill?' · 선택지: They heard the shout, They wanted to play, They lost their sheep · 정답: They heard the shout · 힌트: The boy shouted loudly.
- i4: tap, after s6 — 'Tap the sheep to see them scatter.' · 대상: sheep · 반응: scatter react

## 오디오
- 내레이션: 영국식 영어, 분명하고 표현력 있는 목소리
- 효과음: s2 메아리치는 외침, s6 멀리서 사라지는 양 울음소리

## 일러스트 명세
- 배경 (2장): bg-01 green hill in daylight; bg-02 green hill at dusk
- 인물 포즈: boy idle, shout, laugh, mischief, weep; wolf lurk, prowl; villagers run, warn; sheep graze, scatter
- 핵심 사물: 없음
- 총 파일 수: 13개 (상한 24개)
