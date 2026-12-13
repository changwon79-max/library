# robi-rhino-waits-for-rain — Robi Rhino Waits for Rain — 연출 가이드

*교훈: Use water carefully and share it. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Rain, rain, will you come?"이 나올 때마다 Robi가 하늘을 올려다보는 포즈(look)로 통통, 글자 배지 fx "R r — rain!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). R로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- robi — 외형: 둥글고 큰 회색 코뿔소, 거친 뿔 · 포즈: idle, look, drink, share, happy, cheer
- rat — 외형: 작은 갈색 쥐 · 포즈: thirsty, happy
- roan — 외형: 로안 영양(roan antelope) · 포즈: thirsty, happy

## 사물 시트
- rockpool — 바위틈 작은 물웅덩이 · 상태: water
- rain — 쏟아지는 빗줄기 · 상태: fall
- rope — 찾기 장면 그림: rope · 상태: shown
- radio — 찾기 장면 그림: radio · 상태: shown
- rose — 찾기 장면 그림: rose · 상태: shown
- ruler — 찾기 장면 그림: ruler · 상태: shown
- rocket — 찾기 장면 그림: rocket · 상태: shown

## s1 — Robi the rhino
- 배경: bg-01
- 등장: robi idle [0.45, 0.76]
- 카메라: k1 zoom-in robi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter robi from right, pose idle
  - c2: fx Splash, splash!
- 문장 (Int1):
  1. "Robi is a big grey rhino." — c1, k1
  2. "He lives in a rhino sanctuary by a river." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — No rain
- 배경: bg-02
- 등장: robi look [0.45, 0.76]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: pose robi look
  - c2: fx Hot, hot, hot!
  - c3: react robi look
  - c4: fx R r — rain!
- 문장 (Int1):
  1. "For many days, there is no rain at all." — c1, k1
  2. "The river gets lower, and the red ground cracks." — c2
  3. "Rain, rain, will you come?" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — A rock pool
- 배경: bg-03
- 등장: robi look [0.3, 0.76]; rockpool water [0.6, 0.84]
- 카메라: k1 zoom-in rockpool 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise rockpool water
  - c2: pose robi drink
  - c3: react robi look
  - c4: fx R r — rain!
- 문장 (Int1):
  1. "Robi finds a rock pool with a little water." — c1, k1
  2. "He drinks only a little and saves the rest." — c2
  3. "Rain, rain, will you come?" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s4 — Sharing the water
- 배경: bg-03
- 등장: robi share [0.3, 0.76]; rockpool water [0.5, 0.84]; rat thirsty [0.7, 0.86]; roan thirsty [0.86, 0.74]
- 카메라: k1 zoom-out rockpool 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter rat from right, pose thirsty
  - c2: enter roan from right, pose thirsty
  - c3: pose robi share
  - c4: pose rat happy
  - c5: react robi look
  - c6: fx R r — rain!
- 문장 (Int1):
  1. "Rat and Roan run to Robi." — c1, c2
  2. "'We are so thirsty,' they say." — c3
  3. "Robi shares the water with them." — c3, k1
- Starter 연결: 1→c1, c2, c3 · 2→c5, c6, k1
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, c4, k1 · 4→c5, c6

## s5 — The rain comes!
- 배경: bg-04
- 등장: robi happy [0.4, 0.76]; rat happy [0.62, 0.86]; roan happy [0.78, 0.74]; rain fall [0.5, 0.3]
- 카메라: k1 zoom-out robi 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter rain from top
  - c2: fx Splash! Splash!
  - c3: react robi happy
  - c4: react robi look
  - c5: fx R r — rain!
- 문장 (Int1):
  1. "Then, at last, the rain comes roaring down!" — c1
  2. "The river rises, and Robi, Rat and Roan rejoice." — c2, c3, k1
  3. "Rain, rain, will you come?" — c4, c5
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c3

## s6 — Find the r things
- 배경: bg-05
- 등장: rope shown [0.18, 0.82]; radio shown [0.36, 0.62]; rose shown [0.55, 0.82]; ruler shown [0.72, 0.62]; rocket shown [0.88, 0.82]; robi idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise rope shown
  - c2: emphasise radio shown
  - c3: emphasise rose shown
  - c4: emphasise ruler shown
  - c5: emphasise rocket shown
  - c6: react robi idle
  - c7: fx Find the r things!
- 문장 (Int1):
  1. "Look around and find things that begin with r." — c6, c7
  2. "There is a rope, a radio, a rose and a ruler." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Rr Cheer
- 배경: bg-04
- 등장: robi cheer [0.4, 0.78]; rat happy [0.66, 0.86]; roan happy [0.8, 0.74]; rain fall [0.5, 0.3]; rope shown [0.12, 0.2]; radio shown [0.5, 0.2]; ruler shown [0.88, 0.2]
- 카메라: k1 zoom-out robi 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx R r!
  - c2: pose robi cheer
  - c3: emphasise rope shown
  - c4: emphasise radio shown
  - c5: emphasise ruler shown
  - c6: react roan happy
- 문장 (Int1):
  1. "R is for Robi, the rhino." — c1, c2
  2. "R is for rain, river and rock." — c1
  3. "R is for Rat and Roan." — c1
  4. "Clap for R and r!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Robi do with the water?' · 선택지: Share it / Waste it · 정답: Share it · 힌트: His friends are thirsty too.
- i2: tap, after s3 — 'Tap the rock pool.' · 대상: rockpool · 반응: water react
- i3: tap, after s6 — 'Tap the rope.' · 대상: rope · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with r?' · 선택지: rain / cup / bed · 정답: rain · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Rain, rain, will you come?"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- R로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s1 강물 소리, s2 바람만 쌩, s4 꿀꺽, s5 쏴아 빗소리·첨벙, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 넓은 강가 코뿔소 보호구역; bg-02 말라 가는 강, 갈라진 붉은 땅; bg-03 바위와 작은 물웅덩이; bg-04 비 오는 강; bg-05 r로 시작하는 물건이 가득한 강가
- 인물 포즈: robi idle, look, drink, share, happy, cheer; rat thirsty, happy; roan thirsty, happy
- 핵심 사물: rockpool water; rain fall; rope shown; radio shown; rose shown; ruler shown; rocket shown
- s6 찾기 장면: rope, radio, rose, ruler, rocket — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 22개 (상한 24개)
