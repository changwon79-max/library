# jacobs-dream — Jacob's Dream — 연출 가이드

*교훈: God is with us wherever we go. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jacob — 외형: 갈색 머리의 청년, 밝은 옷 · 포즈: idle, walk, sleep, kneel, smile, sad
- angels — 외형: 날개 있는 천사들 · 포즈: fly, idle

## 사물 시트
- ladder — 상태: standing
- stone — 상태: pillow → pillar
- light — 상태: glow
- stars — 상태: twinkle

## s1 — Leaving home
- 배경: bg-01
- 등장: jacob walk [0.4, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move jacob to [0.6, 0.75], pose walk
  - c2: pose jacob sad
- 문장 (Int1):
  1. "Jacob left home because Esau was angry." — c1
  2. "He walked alone towards a far country." — c1, k1
  3. "His heart was sad and full of fear." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## s2 — A stone pillow
- 배경: bg-02
- 등장: jacob sleep [0.5, 0.8]; stone pillow [0.42, 0.78]; stars twinkle [0.6, 0.3]
- 카메라: k1 zoom-in jacob 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose jacob sleep
  - c2: emphasise stars twinkle
  - c3: fx quiet night sounds
- 문장 (Int1):
  1. "When the sun set, Jacob stopped for the night." — c3
  2. "He took a stone and put it under his head." — c1
  3. "Under the twinkling stars, Jacob fell asleep." — c2
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3 · 2→c1
- Int2 연결: 1→c3 · 2→c1 · 3→c2

## s3 — The ladder dream
- 배경: bg-03
- 등장: ladder standing [0.55, 0.55]; angels fly [0.45, 0.5]; jacob sleep [0.3, 0.85]; light glow [0.65, 0.25]
- 카메라: k1 zoom-out ladder 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter ladder from fade
  - c2: move angels to [0.55, 0.4], pose fly
  - c3: emphasise light glow
- 문장 (Int1):
  1. "Jacob dreamed of a ladder reaching to heaven." — c1, k1
  2. "Angels of God climbed up and down the ladder." — c2
  3. "Bright light shone from the top of the ladder." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s4 — God speaks
- 배경: bg-03
- 등장: ladder standing [0.55, 0.55]; angels idle [0.45, 0.5]; light glow [0.65, 0.25]; jacob sleep [0.3, 0.85]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise light glow
  - c2: idle angels idle
  - c3: fx gentle voice from above
- 문장 (Int1):
  1. "God spoke to Jacob in the dream." — c3
  2. "'I will give you this land,' God promised." — c1
  3. "'I am with you and will keep you safe.'" — c1, c2
- Starter 연결: 1→c1, c3 · 2→c1
- Easy 연결: 1→c1, c3 · 2→c1
- Int2 연결: 1→c3 · 2→c1 · 3→c1, c2

## s5 — God is here
- 배경: bg-04
- 등장: jacob kneel [0.5, 0.75]; stone pillar [0.65, 0.72]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose jacob idle
  - c2: pose stone pillar
  - c3: pose jacob kneel
- 문장 (Int1):
  1. "Jacob woke early and felt amazed." — c1
  2. "'Surely God is in this place!' he said." — c1
  3. "He set the stone up as a pillar." — c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## s6 — Walking with God
- 배경: bg-01
- 등장: jacob walk [0.4, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move jacob to [0.8, 0.75], pose walk
  - c2: pose jacob smile
  - c3: fx morning birds
- 문장 (Int1):
  1. "Jacob named the place Bethel, house of God." — c2
  2. "Then he walked on with a brave heart." — c1, k1
  3. "God was with him wherever he went." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the stars.' · 대상: stars · 반응: twinkle react
- i2: predict, after s3 — 'Will God speak to Jacob?' · 선택지: Yes, he will / No, he will not · 정답: Yes, he will · 힌트: The ladder reaches heaven.
- i3: tap, after s4 — 'Tap the angels.' · 대상: angels · 반응: idle react
- i4: quiz, after s6 — 'What did Jacob use as a pillow?' · 선택지: A stone / A bag · 정답: A stone · 힌트: He set it up later.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 밤 소리, s6 아침 새소리

## 일러스트 명세
- 배경 (4장): bg-01 길과 언덕 노을; bg-02 밤의 빈터; bg-03 하늘과 사다리 꿈; bg-04 아침 언덕
- 인물 포즈: jacob idle, walk, sleep, kneel, smile, sad; angels fly, idle
- 핵심 사물: ladder standing; stone pillow; stone pillar; light glow; stars twinkle
- 총 파일 수: 17개 (상한 24개)
