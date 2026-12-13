# sower-and-the-seeds — The Sower and the Seeds — 연출 가이드

*교훈: Listen to God's word and grow. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리의 남자, 단순한 옷 · 포즈: idle, teach, smile
- sower — 외형: 씨앗 주머니를 멘 농부 · 포즈: walk, scatter
- crowd — 외형: 모여 앉은 사람들 · 포즈: listen, idle
- bird — 외형: 작은 새 · 포즈: fly, eat

## 사물 시트
- seeds — 상태: scattered → eaten → growing
- plant — 상태: sprout → wilted → tall

## s1 — Jesus tells of a sower
- 배경: bg-01
- 등장: jesus teach [0.35, 0.7]; crowd listen [0.65, 0.8]; sower scatter [0.5, 0.6]; seeds scattered [0.12, 0.8]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose jesus teach
  - c2: pose crowd listen
  - c3: enter sower from left, pose scatter
  - c4: emphasise seeds scattered
  - c5: enter seeds from fade
- 문장 (Int1):
  1. "Jesus sat by the lake, teaching a big crowd." — c1, k1
  2. "'A sower went out to sow seeds,' he said." — c2, c5
  3. "He scattered seeds across his field." — c4
- Starter 연결: 1→c1, k1 · 2→c4, c5
- Easy 연결: 1→c1, k1 · 2→c4, c5
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4, c5

## s2 — Seeds on the path
- 배경: bg-02
- 등장: bird fly [0.4, 0.35]; seeds scattered [0.5, 0.85]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: emphasise seeds scattered
  - c2: enter bird from top, pose fly
  - c3: pose bird eat
  - c4: emphasise seeds eaten
- 문장 (Int1):
  1. "Some seeds fell on the hard path." — c1
  2. "People walked there, and birds ate them." — c2, k1
  3. "Those seeds could not grow at all." — c4
- Starter 연결: 1→c1, k1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c4

## s3 — Seeds on rocky ground
- 배경: bg-02
- 등장: plant sprout [0.5, 0.8]; seeds scattered [0.12, 0.8]
- 카메라: k1 zoom-in plant 1.0x → 1.2x 1500ms
- 연출:
  - c1: emphasise seeds scattered
  - c2: emphasise plant sprout
  - c3: emphasise plant wilted
  - c4: enter seeds from fade
- 문장 (Int1):
  1. "Some seeds fell on rocky ground." — c1, c4
  2. "They sprouted quickly in the shallow soil." — c2
  3. "But the hot sun dried them up." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, k1

## s4 — Seeds among thorns
- 배경: bg-02
- 등장: plant sprout [0.5, 0.8]; seeds scattered [0.12, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: emphasise seeds scattered
  - c2: fx thorns rustling in the wind
  - c3: emphasise plant wilted
  - c4: enter seeds from fade
- 문장 (Int1):
  1. "Other seeds fell among sharp thorns." — c1, c4, k1
  2. "The thorns grew up around them." — c2
  3. "They choked the young plants, stopping growth." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, c4, k1 · 2→c3
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s5 — Seeds on good soil
- 배경: bg-03
- 등장: plant tall [0.5, 0.7]; seeds scattered [0.12, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise seeds growing
  - c2: emphasise plant tall
  - c3: fx gentle breeze through the grain
  - c4: enter seeds from fade
- 문장 (Int1):
  1. "But some seeds fell on good soil." — c1, c4
  2. "They grew tall, strong, and healthy." — c2
  3. "They gave a wonderful harvest of grain." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, k1

## s6 — A listening heart
- 배경: bg-01
- 등장: jesus smile [0.4, 0.75]; crowd listen [0.65, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus teach
  - c2: pose crowd listen
  - c3: pose jesus smile
- 문장 (Int1):
  1. "'The seed is God's word,' said Jesus." — c1
  2. "'Good soil means a listening heart.'" — c2, k1
  3. "'Listen, obey, and you will grow.'" — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the sower.' · 대상: sower · 반응: scatter react
- i2: predict, after s4 — 'Where will seeds grow best?' · 선택지: good soil / hard path · 정답: good soil · 힌트: Think about roots and water.
- i3: tap, after s5 — 'Tap the tall plant.' · 대상: plant · 반응: tall react
- i4: quiz, after s6 — 'What is the seed?' · 선택지: God's word / a stone · 정답: God's word · 힌트: Remember what Jesus explained.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 새소리, s5 곡식이 흔들리는 소리

## 일러스트 명세
- 배경 (3장): bg-01 호숫가 빈 장소; bg-02 길과 바위와 가시덤불이 있는 밭; bg-03 좋은 흙의 밭
- 인물 포즈: jesus idle, teach, smile; sower walk, scatter; crowd listen, idle; bird fly, eat
- 핵심 사물: seeds scattered; seeds eaten; seeds growing; plant sprout; plant wilted; plant tall
- 총 파일 수: 18개 (상한 24개)
