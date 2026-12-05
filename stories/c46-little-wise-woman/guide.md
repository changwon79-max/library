# little-wise-woman — The Little Wise Woman — 연출 가이드

*교훈: Wisdom is in the heart, not in size. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wise woman — 외형: 매우 작고 지혜로운 여성 · 포즈: idle, walk, point, speak, listen, happy
- villagers — 외형: 마을 사람들 무리 · 포즈: idle, afraid, beg, cheer, speak
- lion — 외형: 크고 굶주린 사자 · 포즈: idle, roar, peer, scared, flee

## 사물 시트
- 없음
## s1 — The wise woman
- 배경: bg-01
- 등장: wise woman idle [0.3, 0.7]; villagers idle [0.7, 0.7]
- 연출:
  - c1: enter wise woman from left, pose idle
  - c2: enter villagers from right, pose idle
  - c3: emphasise wise woman speak
- 문장 (Int1):
  1. "Long ago, a wise woman lived in a Khoikhoi village." — c1, c2
  2. "She was very small, but her clever mind was famous." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3

## s2 — The lion arrives
- 배경: bg-02
- 등장: lion idle [0.2, 0.6]; villagers afraid [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter lion from left, pose idle
  - c2: pose lion roar
  - c3: react villagers afraid
  - c4: move villagers to [0.8, 0.3], pose afraid
- 문장 (Int1):
  1. "One day, a big hungry lion arrived at the village." — c1, k1
  2. "It roared so loudly that the ground seemed to shake." — c2
  3. "The people hid inside their huts." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — Seeking help
- 배경: bg-03
- 등장: villagers beg [0.4, 0.7]; wise woman listen [0.6, 0.7]
- 연출:
  - c1: move villagers to [0.4, 0.7], pose beg
  - c2: pose wise woman listen
  - c3: emphasise villagers speak
- 문장 (Int1):
  1. "The frightened villagers ran to the wise woman for help." — c1
  2. "'Please help us, wise woman,' they begged." — c1, c2
  3. "'That lion is bigger than ten men!'" — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — The water hole trick
- 배경: bg-04
- 등장: wise woman walk [0.3, 0.6]; lion idle [0.7, 0.6]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: move wise woman to [0.5, 0.6], pose walk
  - c2: pose wise woman point
  - c3: pose wise woman speak
- 문장 (Int1):
  1. "The brave wise woman walked up to the lion." — c1
  2. "'Look into the water hole,' she said quietly." — c2, k1
  3. "'A huge lion is hiding there, and he wants your dinner.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s5 — The lion flees
- 배경: bg-04
- 등장: lion peer [0.5, 0.5]
- 카메라: k1 zoom-in lion 1.0x → 1.4x 1500ms
- 연출:
  - c1: move lion to [0.5, 0.5], pose peer
  - c3: pose lion scared
  - c4: move lion to [0.9, 0.5], pose flee
- 문장 (Int1):
  1. "The hungry lion peered into the water." — c1, k1
  2. "He saw his own face and thought it was another lion." — c3
  3. "He roared in fear and ran far away." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c3, c4

## s6 — Celebration
- 배경: bg-01
- 등장: villagers cheer [0.4, 0.7]; wise woman happy [0.6, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter villagers from left, pose cheer
  - c2: pose wise woman happy
  - c3: fx celebration sound
- 문장 (Int1):
  1. "The villagers came out and danced with joy." — c1, k1
  2. "'Our small friend saved us all,' they cheered." — c1, c2
  3. "Wisdom is in the heart, not in size." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c3 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c2, c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'What will the lion see in the water hole?' · 선택지: His own face, A rival lion, A fish · 정답: A rival lion · 힌트: The wise woman said a huge lion is hiding there.
- i2: quiz, after s5 — 'Why did the lion run away?' · 선택지: He was full, He saw a rival lion, He was tired · 정답: He saw a rival lion · 힌트: He thought his reflection was another lion.
- i3: tap, after s1 — 'Tap the wise woman to hear her speak.' · 대상: wise woman · 반응: speak react
- i4: tap, after s6 — 'Tap the villagers to celebrate.' · 대상: villagers · 반응: cheer react

## 오디오
- 내레이션: 영국식 영어, 차분하고 지혜로운 목소리
- 효과음: s2 사자 울음소리, s5 물 소리, s6 환호 소리

## 일러스트 명세
- 배경 (4장): bg-01 Khoikhoi village; bg-02 village edge; bg-03 wise woman hut; bg-04 water hole
- 인물 포즈: wise woman idle, walk, point, speak, listen, happy; villagers idle, afraid, beg, cheer, speak; lion idle, roar, peer, scared, flee
- 핵심 사물: 없음
- 총 파일 수: 20개 (상한 24개)