# sun-and-moon-in-sky — Why the Sun and the Moon Live in the Sky — 연출 가이드

*교훈: Know your limits, even when you welcome a guest. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- sun — 외형: 밝게 빛나는 해 · 포즈: idle, invite, worried, climb, shine
- moon — 외형: 은은하게 빛나는 달 · 포즈: idle, listen, worried, climb, shine
- water — 외형: 파란 물결 모양의 정령 · 포즈: arrive, rise, recede
- fish — 외형: 여러 마리의 작은 물고기 떼 · 포즈: swim

## 사물 시트
- water-level — 상태: low → rising → high
- house — 상태: normal → filled

## s1 — The small house
- 배경: bg-01
- 등장: sun idle [0.3, 0.6]; moon idle [0.7, 0.6]
- 카메라: k1 zoom-in sun 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter sun from left, pose idle
  - c2: enter moon from right, pose idle
  - c3: pose sun idle
  - c4: pose moon idle
- 문장 (Int1):
  1. "Long ago, Sun and Moon lived on the earth in a small house." — c1, c2
  2. "Their friend Water lived close by, and they often talked together." — c3, c4, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1

## s2 — The invitation
- 배경: bg-01
- 등장: sun invite [0.3, 0.6]; moon listen [0.7, 0.6]; water arrive [0.5, 0.8]
- 카메라: k1 zoom-in water 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sun invite
  - c2: enter water from bottom, pose arrive
  - c3: pose water arrive
  - c4: pose sun idle
  - c5: pose moon listen
- 문장 (Int1):
  1. "One day Sun said, 'Water, please come and visit our house.'" — c1
  2. "Water replied, 'My people are many. Is your house big enough?'" — c2, c3, k1
  3. "Sun smiled and said, 'Yes, come soon with all your people.'" — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5 · 4→c4, c5

## s3 — Water arrives and rises
- 배경: bg-02
- 등장: water rise [0.5, 0.5]; fish swim [0.3, 0.7]; fish swim [0.7, 0.7]; sun worried [0.3, 0.5]; moon worried [0.7, 0.5]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: enter water from bottom, pose rise
  - c2: enter fish from left, pose swim
  - c3: enter fish from right, pose swim
  - c4: pose sun worried
  - c5: pose moon worried
  - c6: fx water rising sound
- 문장 (Int1):
  1. "Water came with all the fish and his people." — c1, c2, c3
  2. "The water rose higher and higher until it reached Sun's knees." — c1, c6, k1
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c1, c6
- Int2 연결: 1→c1, c2, c3 · 2→c1, c6, k1 · 3→c4, c5

## s4 — Climb to roof
- 배경: bg-03
- 등장: sun climb [0.3, 0.4]; moon climb [0.7, 0.4]; water rise [0.5, 0.8]; fish swim [0.3, 0.6]; fish swim [0.7, 0.6]
- 카메라: k1 zoom-out water 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose sun worried
  - c2: move sun to [0.3, 0.3], pose climb
  - c3: move moon to [0.7, 0.3], pose climb
  - c4: pose water rise
  - c5: fx water rising sound
- 문장 (Int1):
  1. "'The water is too deep!' cried Sun." — c1
  2. "So Sun and Moon had to climb onto the roof." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, c4 · 3→c2, c3, c5

## s5 — Climb to sky
- 배경: bg-03
- 등장: sun climb [0.3, 0.5]; moon climb [0.7, 0.5]; water rise [0.5, 0.8]; fish swim [0.3, 0.6]; fish swim [0.7, 0.6]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: pose water rise
  - c2: move sun to [0.3, 0.2], pose climb
  - c3: move moon to [0.7, 0.2], pose climb
  - c4: exit sun to top
  - c5: exit moon to top
- 문장 (Int1):
  1. "But the water kept rising and reached the roof too." — c1
  2. "'We must go higher,' said Moon, so they climbed into the sky." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, c4 · 3→c4, c5, k1

## s6 — In the sky
- 배경: bg-04
- 등장: sun shine [0.3, 0.4]; moon shine [0.7, 0.4]
- 카메라: k1 zoom-in sun 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter sun from top, pose shine
  - c2: enter moon from top, pose shine
  - c3: pose sun shine
  - c4: pose moon shine
  - c5: fx gentle shine sound
- 문장 (Int1):
  1. "The water went down at last, but Sun and Moon stayed in the sky." — c1, c2
  2. "They shine there to this day, high above the earth." — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c3, c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Water fit in the house?' · 선택지: Yes, No · 정답: No · 힌트: Water says his people are many.
- i2: tap, after s3 — 'Tap the water to see it rise.' · 대상: water · 반응: rise react
- i3: tap, after s4 — 'Tap Sun and Moon to help them climb.' · 대상: sun · 반응: climb react
- i4: quiz, after s5 — 'Where do Sun and Moon live now?' · 선택지: On the roof, In the sky, In the house · 정답: In the sky · 힌트: They climbed into the sky.
- i5: tap, after s6 — 'Tap the sun to see it shine.' · 대상: sun · 반응: shine react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 이야기하는 목소리
- 효과음: s3 물 소리, s4 물 소리, s5 물 소리, s6 부드러운 빛 소리

## 일러스트 명세
- 배경 (4장): bg-01 sun and moon's house exterior; bg-02 house interior near water; bg-03 house roof; bg-04 sky
- 인물 포즈: sun idle, invite, worried, climb, shine; moon idle, listen, worried, climb, shine; water arrive, rise, recede; fish swim
- 핵심 사물: water-level low; water-level rising; water-level high; house normal; house filled
- 총 파일 수: 23개 (상한 24개)
