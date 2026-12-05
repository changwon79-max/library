# hare-and-hyena — Hare and Hyena — 연출 가이드

*교훈: Wit is stronger than strength. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hare — 외형: 작은 토끼 · 포즈: idle, graze, run, whisper, slip, hide
- hyena — 외형: 굶주린 하이에나 · 포즈: idle, hungry, chase, freeze, wait, sniff, lick-lips, listen, call

## 사물 시트
- 없음

## s1 — Hyena spots Hare
- 배경: bg-01
- 등장: hyena hungry [0.2, 0.7]; hare graze [0.7, 0.75]
- 카메라: k1 zoom-in hare 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hyena from left, pose hungry
  - c2: enter hare from right, pose graze
  - c3: pose hyena lick-lips
  - c4: fx bright sunlight
- 문장 (Int1):
  1. "A hungry hyena saw a small hare on the wide plain." — c1, c2, k1
  2. "The hyena wanted to eat the tasty hare." — c3
  3. "The bright sun shone high over the land." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s2 — Hyena chases Hare
- 배경: bg-01
- 등장: hyena chase [0.3, 0.7]; hare run [0.6, 0.75]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move hyena to [0.8, 0.7], pose chase
  - c2: move hare to [0.9, 0.75], pose run
  - c3: fx dust rising
- 문장 (Int1):
  1. "The swift hyena chased the quick hare across the green grass." — c1, c2, k1
  2. "The hare ran fast to get far away." — c2
  3. "Dust rose high as they ran swiftly." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — Hare tricks Hyena
- 배경: bg-02
- 등장: hare whisper [0.4, 0.6]; hyena freeze [0.6, 0.6]
- 카메라: k1 focus hare 1.2x 1200ms
- 연출:
  - c1: pose hare whisper
  - c2: pose hyena freeze
  - c3: pose hyena listen
  - c4: fx wind whispering
- 문장 (Int1):
  1. "The clever hare said a great spirit watches us." — c1, k1
  2. "The hyena stopped and listened with fear." — c2, c3
  3. "The wind whispered softly through the tall grass." — c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s4 — Hyena pauses
- 배경: bg-02
- 등장: hyena wait [0.5, 0.6]; hare slip [0.8, 0.5]
- 카메라: k1 zoom-out hyena 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose hyena wait
  - c2: pose hyena call
  - c3: move hare to [0.9, 0.5], pose slip
  - c4: fx night falling
- 문장 (Int1):
  1. "The hyena believed the hare's clever words." — c1
  2. "He waited for the spirit to appear soon." — c2
  3. "Night fell slowly while they waited quietly." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s5 — Hare escapes
- 배경: bg-03
- 등장: hare hide [0.7, 0.6]; hyena sniff [0.4, 0.6]
- 카메라: k1 focus hare 1.2x 1200ms
- 연출:
  - c1: move hare to [0.8, 0.6], pose hide
  - c2: pose hyena sniff
  - c3: fx stars glittering
- 문장 (Int1):
  1. "The quick hare slipped into the dense bush." — c1, k1
  2. "The hyena could not follow the hare." — c2
  3. "Stars glittered bright above the quiet bush." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Lesson learned
- 배경: bg-01
- 등장: hare idle [0.3, 0.7]; hyena idle [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose hare idle
  - c2: pose hyena idle
  - c3: fx morning peace
- 문장 (Int1):
  1. "All the animals learned that wit wins." — c1, c2
  2. "Strength alone cannot catch the clever hare." — c2
  3. "Morning brought fresh peace to the whole plain." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, k1
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the hare trick the hyena?' · 선택지: Yes, No · 정답: Yes · 힌트: The hare is clever.
- i2: tap, after s3 — 'Tap the hare to hear the whisper.' · 대상: hare · 반응: whisper react
- i3: tap, after s4 — 'Tap the hyena to see him wait.' · 대상: hyena · 반응: wait react
- i4: quiz, after s5 — 'What did the hare claim to be?' · 선택지: A spirit, A king, A ghost · 정답: A spirit · 힌트: The hare spoke of a great spirit.
- i5: tap, after s6 — 'Tap the hare to celebrate.' · 대상: hare · 반응: idle react

## 오디오
- 내레이션: 영국식 영어, 차분하고 분명한 목소리
- 효과음: s3 바람 속삭임, s4 밤이 내리는 소리, s5 별빛 반짝임, s6 아침 평화

## 일러스트 명세
- 배경 (3장): bg-01 wide plain; bg-02 tall grass area; bg-03 dense bush
- 인물 포즈: hare idle, graze, run, whisper, slip, hide; hyena idle, hungry, chase, freeze, wait, sniff, lick-lips, listen, call
- 핵심 사물: 없음
- 총 파일 수: 18개 (상한 24개)
