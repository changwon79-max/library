# hare-bat-and-farm-animals — Hare, Bat and the Farm Animals — 연출 가이드

*교훈: Keep your place and help one another. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hare — 외형: 긴 귀와 강한 뒷다리를 가진 토끼 · 포즈: idle, walk, fly-attempt, sleep, share, happy
- bat — 외형: 날개 달린 작은 박쥐 · 포즈: idle, fly, dig-attempt, rest, catch, happy
- farm animals — 외형: 소, 닭, 염소, 양, 암탉, 농부가 함께 있는 무리 · 포즈: welcome-smile, clap-cheer, goat-nod, hen-cluck
- cow — 외형: 소 · 포즈: guide
- rooster — 외형: 수탉 · 포즈: guide

## 사물 시트
- carrots — 상태: shared
- moths — 상태: offered
## s1 — Arrival at the farm
- 배경: bg-01
- 등장: hare walk [0.2, 0.7]; bat fly [0.3, 0.6]; farm animals welcome-smile [0.7, 0.6]
- 카메라: k1 zoom-in farm animals 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hare from left, pose walk
  - c2: enter bat from left, pose fly
  - c3: enter farm animals from right, pose welcome-smile
  - c4: pose hare idle
  - c5: pose bat idle
- 문장 (Int1):
  1. "Hare and bat walked to the farm together." — c1, c2
  2. "The animals welcomed them with friendly smiles." — c3, k1
  3. "They felt excited about the new home." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5

## s2 — Trying each other's tasks
- 배경: bg-02
- 등장: hare fly-attempt [0.4, 0.5]; bat dig-attempt [0.6, 0.7]; farm animals welcome-smile [0.5, 0.4]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose hare fly-attempt
  - c2: pose bat dig-attempt
  - c3: pose hare idle
  - c4: pose bat idle
- 문장 (Int1):
  1. "Hare tried to fly like the bat at night." — c1, k1
  2. "Bat tried to dig a burrow like the hare." — c2
  3. "Both friends laughed at their silly attempts." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — Finding proper places
- 배경: bg-01
- 등장: hare idle [0.3, 0.7]; bat idle [0.6, 0.5]; cow guide [0.5, 0.6]; rooster guide [0.75, 0.5]
- 카메라: k1 focus hare 1.2x 1200ms; k2 focus bat 1.2x 1200ms
- 연출:
  - c1: pose cow guide
  - c2: move hare to [0.3, 0.7], pose sleep
  - c3: pose rooster guide
  - c4: move bat to [0.7, 0.5], pose rest
  - c5: react farm animals clap-cheer
- 문장 (Int1):
  1. "The cow showed hare where to sleep." — c1, c2, k1
  2. "The rooster showed bat where to rest." — c3, c4, k2
  3. "The animals clapped and cheered for them." — c5
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4, k2
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, k2 · 3→c5
## s4 — Hare rests, bat flies
- 배경: bg-03
- 등장: hare sleep [0.3, 0.7]; bat fly [0.7, 0.3]; farm animals clap-cheer [0.5, 0.5]
- 카메라: k1 pan right 0.4; k2 zoom-in bat 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose hare sleep
  - c2: pose bat fly
  - c3: fx night falls and stars twinkle
  - c4: react farm animals clap-cheer
- 문장 (Int1):
  1. "Hare stayed in his burrow during the day." — c1, k1
  2. "Bat flew out when the sun set." — c2, k1, k2
  3. "Night fell and stars twinkled above them." — c3, k2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Helping each other
- 배경: bg-01
- 등장: hare share [0.3, 0.7]; bat catch [0.7, 0.7]; farm animals welcome-smile [0.5, 0.5]
- 카메라: k1 focus hare 1.2x 1000ms; k2 focus bat 1.2x 1000ms
- 연출:
  - c1: pose hare share
  - c2: emphasise carrots shared
  - c3: react farm animals goat-nod
  - c4: pose bat catch
  - c5: emphasise moths offered
  - c6: react farm animals hen-cluck
  - c7: react farm animals clap-cheer
  - c8: pose hare happy
  - c9: pose bat happy
- 문장 (Int1):
  1. "Hare shared carrots with the hungry goat." — c1, c2, c3
  2. "Bat caught moths for the hungry hens." — c4, c5, c6
  3. "Everyone smiled because the work was shared." — c7, c8, c9
- Starter 연결: 1→c4
- Easy 연결: 1→c1, c2 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, c6 · 3→c7, c8, c9

## s6 — Peace returns
- 배경: bg-01
- 등장: hare happy [0.3, 0.7]; bat happy [0.7, 0.7]; farm animals clap-cheer [0.5, 0.5]
- 카메라: k1 pan left 0.3; k2 zoom-out farm animals 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose farm animals clap-cheer
  - c2: fx peaceful ambience
  - c3: pose hare happy
  - c4: pose bat happy
  - c5: fx lullaby music
- 문장 (Int1):
  1. "Peace returned to the farm at last." — c1, c2, k1
  2. "All the animals lived together happily ever after." — c3, c4, c1
  3. "The farm sang a quiet lullaby tonight." — c5, k2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the hare and bat stay in their proper places?' · 선택지: Yes, No · 정답: Yes · 힌트: The farm animals showed them where they belong.
- i2: tap, after s4 — 'Tap the hare to see him sleep.' · 대상: hare · 반응: sleep react
- i3: tap, after s5 — 'Tap the bat to see him catch moths.' · 대상: bat · 반응: catch react
- i4: quiz, after s6 — 'Who did the hare share carrots with?' · 선택지: The goat, The hen, The cow · 정답: The goat · 힌트: The hungry goat nodded thanks.
- i5: tap, after s6 — 'Tap the farm animals to hear the lullaby.' · 대상: farm animals · 반응: clap-cheer react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 밤 분위기 소리, s5 나누는 소리, s6 자장가 음악

## 일러스트 명세
- 배경 (3장): bg-01 farm entrance; bg-02 farm yard; bg-03 burrow and perch area
- 인물 포즈: hare idle, walk, fly-attempt, sleep, share, happy; bat idle, fly, dig-attempt, rest, catch, happy; farm animals welcome-smile, clap-cheer, goat-nod, hen-cluck; cow guide; rooster guide
- 핵심 사물: carrots shared; moths offered
- 총 파일 수: 23개 (상한 24개)
