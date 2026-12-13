# joseph-in-egypt — Joseph in Egypt — 연출 가이드

*교훈: God can turn bad things into good. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- joseph — 외형: 갈색 머리의 청년, 밝은 옷 · 포즈: idle, smile, sad, kneel, walk
- brothers — 외형: 형들 무리 · 포즈: idle, bow, sad, smile
- pharaoh — 외형: 왕관을 쓴 바로 왕 · 포즈: idle, point, smile
- jacob — 외형: 흰 수염의 노인 · 포즈: idle, sad, smile

## 사물 시트
- coat — 상태: colourful
- grain — 상태: sacks
- light — 상태: glow

## s1 — A colourful coat
- 배경: bg-01
- 등장: joseph smile [0.45, 0.75]; coat colourful [0.45, 0.65]; brothers idle [0.7, 0.75]; jacob smile [0.25, 0.75]
- 카메라: k1 zoom-in joseph 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose joseph smile
  - c2: emphasise coat colourful
  - c3: pose brothers sad
- 문장 (Int1):
  1. "Jacob loved Joseph and gave him a colourful coat." — c1, c2
  2. "Joseph dreamed that his brothers would bow to him." — c1
  3. "His brothers became jealous and angry with Joseph." — c3
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3

## s2 — Sent to Egypt
- 배경: bg-02
- 등장: brothers idle [0.35, 0.75]; joseph sad [0.55, 0.75]; jacob sad [0.15, 0.75]; coat colourful [0.88, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move joseph to [0.85, 0.75], pose walk
  - c2: pose jacob sad
  - c3: pose brothers sad
  - c4: enter coat from fade
- 문장 (Int1):
  1. "One day the brothers sent Joseph away to Egypt." — c1, k1
  2. "They told their father a wild animal hurt him." — c3
  3. "Jacob cried and cried for his lost son." — c2
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c2

## s3 — God in prison
- 배경: bg-03
- 등장: joseph kneel [0.45, 0.75]; light glow [0.65, 0.35]; pharaoh idle [0.12, 0.75]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose joseph sad
  - c2: enter light from fade
  - c3: emphasise light glow
  - c4: pose joseph kneel
  - c5: enter pharaoh from left, pose idle
- 문장 (Int1):
  1. "In Egypt, Joseph was put in prison." — c1
  2. "But God's light was with Joseph and helped him." — c2, c3
  3. "Joseph explained dreams for people in prison." — c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5

## s4 — Pharaoh's dreams
- 배경: bg-04
- 등장: pharaoh point [0.65, 0.75]; joseph idle [0.4, 0.75]; grain sacks [0.85, 0.8]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose pharaoh point
  - c2: pose joseph idle
  - c3: emphasise grain sacks
  - c4: pose pharaoh smile
- 문장 (Int1):
  1. "Pharaoh dreamed about cows and grain." — c1
  2. "Joseph said, 'Seven good years are coming.'" — c2
  3. "Pharaoh made Joseph ruler to store grain." — c3, c4
- Starter 연결: 1→c2 · 2→c4
- Easy 연결: 1→c2 · 2→c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s5 — Brothers come for grain
- 배경: bg-05
- 등장: brothers bow [0.4, 0.75]; joseph idle [0.65, 0.75]; grain sacks [0.85, 0.8]
- 카메라: k1 zoom-in brothers 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter brothers from left, pose idle
  - c2: pose brothers bow
  - c3: emphasise grain sacks
- 문장 (Int1):
  1. "Then famine came, and people needed food." — c3
  2. "Joseph's brothers travelled to Egypt for grain." — c1
  3. "They bowed before Joseph, not knowing him." — c2
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c3 · 2→c1 · 3→c2

## s6 — Forgiveness
- 배경: bg-04
- 등장: joseph smile [0.45, 0.75]; brothers smile [0.65, 0.75]; jacob smile [0.25, 0.75]
- 카메라: k1 zoom-out joseph 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose joseph smile
  - c2: pose brothers smile
  - c3: pose jacob smile
  - c4: fx joyful reunion sounds
- 문장 (Int1):
  1. "At last Joseph said, 'I am your brother.'" — c1
  2. "He forgave them and brought his family near." — c2, c3
  3. "God turned bad things into good." — c4
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the coat.' · 대상: coat · 반응: colourful react
- i2: predict, after s3 — 'Will Joseph stay in prison forever?' · 선택지: Yes, he will / No, he will not · 정답: No, he will not · 힌트: God is with Joseph.
- i3: tap, after s5 — 'Tap the grain.' · 대상: grain · 반응: sacks react
- i4: quiz, after s6 — 'What did Joseph do to his brothers?' · 선택지: He forgave them / He sent them away · 정답: He forgave them · 힌트: God turned bad into good.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 조용한 감옥 소리, s6 기쁜 재회 소리

## 일러스트 명세
- 배경 (5장): bg-01 집 앞 들판; bg-02 이집트 가는 길; bg-03 감옥 안; bg-04 궁전; bg-05 곡식 창고 앞
- 인물 포즈: joseph idle, smile, sad, kneel, walk; brothers idle, bow, sad, smile; pharaoh idle, point, smile; jacob idle, sad, smile
- 핵심 사물: coat colourful; grain sacks; light glow
- 총 파일 수: 23개 (상한 24개)
