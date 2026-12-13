# in-the-beginning — In the Beginning — 연출 가이드

*교훈: God made everything, and it was very good. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- adam — 외형: 갈색 머리의 남자, 단순한 옷 · 포즈: idle, smile
- eve — 외형: 긴 갈색 머리의 여자, 단순한 옷 · 포즈: idle, smile, wave
- lion — 외형: 갈기 있는 사자 · 포즈: idle, walk
- bird — 외형: 작은 파란 새 · 포즈: fly, sing
- fish — 외형: 주황색 물고기 · 포즈: swim, jump

## 사물 시트
- light — 상태: glow
- sun — 상태: shine
- moon — 상태: shine
- stars — 상태: twinkle
- tree — 상태: fruit

## s1 — Light in the darkness
- 배경: bg-01
- 등장: light glow [0.5, 0.4]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: fx complete darkness, quiet
  - c2: enter light from fade
  - c3: emphasise light glow
- 문장 (Int1):
  1. "In the beginning, God made the heavens and the earth." — c1
  2. "Everything was dark, and there was no light at all." — c1
  3. "God said, 'Let there be light,' and light shone brightly." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1

## s2 — Sky, sea and land
- 배경: bg-02
- 등장: tree fruit [0.7, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter tree from bottom
  - c2: emphasise tree fruit
  - c3: fx gentle breeze, leaves rustle
- 문장 (Int1):
  1. "God made the sky above and the sea below." — c3, k1
  2. "Then dry land appeared, with green grass everywhere." — c3, k1
  3. "Trees and flowers grew, full of fruit and colour." — c1, c2
- Starter 연결: 1→c3, k1 · 2→c1, c2
- Easy 연결: 1→c3, k1 · 2→c1, c2
- Int2 연결: 1→c3, k1 · 2→c3, k1 · 3→c1, c2

## s3 — Sun, moon and stars
- 배경: bg-03
- 등장: sun shine [0.3, 0.35]; moon shine [0.7, 0.3]; stars twinkle [0.5, 0.25]; light glow [0.88, 0.8]
- 카메라: k1 zoom-out sun 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter sun from top
  - c2: enter moon from fade
  - c3: enter stars from fade
  - c4: emphasise stars twinkle
  - c5: enter light from fade
- 문장 (Int1):
  1. "God put the sun in the sky for the day." — c1
  2. "He made the moon to shine at night." — c2
  3. "Millions of stars twinkled all around the moon." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2, c3, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1
- Int2 연결: 1→c1 · 2→c2, c5 · 3→c3, c4, k1

## s4 — Birds and fish
- 배경: bg-04
- 등장: bird fly [0.3, 0.35]; fish swim [0.6, 0.8]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter bird from left, pose fly
  - c2: pose bird sing
  - c3: enter fish from bottom, pose swim
  - c4: pose fish jump
- 문장 (Int1):
  1. "God made birds with wings to fly high." — c1, k1
  2. "He made fish of every colour for the sea." — c3
  3. "The birds sang, and the fish jumped happily." — c2, c4
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2, c4

## s5 — Animals on the land
- 배경: bg-05
- 등장: lion idle [0.4, 0.75]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter lion from left, pose walk
  - c2: pose lion idle
  - c3: fx soft animal sounds in the distance
- 문장 (Int1):
  1. "God made animals to walk on the land." — c1, k1
  2. "There were lions, elephants, sheep and many more." — c1, c3
  3. "Every animal was good in God's eyes." — c2
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c1, c3 · 3→c2

## s6 — Adam and Eve
- 배경: bg-06
- 등장: adam idle [0.4, 0.75]; eve idle [0.6, 0.75]; lion idle [0.8, 0.8]; bird sing [0.2, 0.35]
- 카메라: k1 zoom-out adam 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter adam from fade, pose idle
  - c2: enter eve from fade, pose idle
  - c3: pose adam smile
  - c4: pose eve wave
  - c5: idle bird sing
- 문장 (Int1):
  1. "At last, God made people like himself." — c1, c2
  2. "He made Adam, and then he made Eve." — c3, c4
  3. "God looked at everything and saw it was very good." — c5, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4, k1
- Easy 연결: 1→c1, c2 · 2→c3, c4, k1
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c4, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the light.' · 대상: light · 반응: glow react
- i2: predict, after s3 — 'What will God make next?' · 선택지: birds and fish / houses and cars · 정답: birds and fish · 힌트: Look at the sky and the sea.
- i3: tap, after s4 — 'Tap the bird.' · 대상: bird · 반응: sing react
- i4: quiz, after s6 — 'What did God say first?' · 선택지: Let there be light / Let there be rain · 정답: Let there be light · 힌트: Think about the dark beginning.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 빛이 번지는 부드러운 소리, s4 새소리

## 일러스트 명세
- 배경 (6장): bg-01 어두운 하늘과 바다, 빛이 번지는 빈 장소; bg-02 하늘과 바다, 초록 땅과 나무가 있는 빈 풍경; bg-03 해와 달과 별이 있는 하늘; bg-04 하늘과 바다; bg-05 초록 초원과 나무; bg-06 아름다운 동산
- 인물 포즈: adam idle, smile; eve idle, smile, wave; lion idle, walk; bird fly, sing; fish swim, jump
- 핵심 사물: light glow; sun shine; moon shine; stars twinkle; tree fruit
- 총 파일 수: 22개 (상한 24개)
