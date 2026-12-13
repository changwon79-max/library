# three-friends-in-the-fire — Three Friends in the Fire — 연출 가이드

*교훈: God is with us in trouble. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- shadrach — 외형: 단순한 옷의 사드락 · 포즈: idle, stand, walk
- meshach — 외형: 단순한 옷의 메삭 · 포즈: idle, stand, walk
- abednego — 외형: 단순한 옷의 아벳느고 · 포즈: idle, stand, walk
- king — 외형: 왕관과 화려한 옷의 느부갓네살 왕 · 포즈: idle, angry, amazed
- fourth-man — 외형: 밝은 옷의 네 번째 사람 · 포즈: idle, walk

## 사물 시트
- statue — 상태: gold
- furnace — 상태: hot → open

## s1 — A statue of gold
- 배경: bg-01
- 등장: king idle [0.3, 0.75]; statue gold [0.65, 0.55]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose king idle
  - c2: emphasise statue gold
  - c3: fx trumpet and harp music
- 문장 (Int1):
  1. "King Nebuchadnezzar built a huge statue of gold." — c1
  2. "When music played, everyone had to bow down." — c2
  3. "Whoever did not bow would face the furnace." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Three friends stand
- 배경: bg-01
- 등장: shadrach stand [0.4, 0.75]; meshach stand [0.52, 0.75]; abednego stand [0.64, 0.75]; statue gold [0.82, 0.55]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose shadrach stand
  - c2: pose meshach stand
  - c3: pose abednego stand
- 문장 (Int1):
  1. "But three friends did not bow down." — c1
  2. "Shadrach, Meshach and Abednego stood up straight." — c2, k1
  3. "They would worship only the true God." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — The king is angry
- 배경: bg-03
- 등장: king angry [0.35, 0.75]; shadrach idle [0.58, 0.75]; meshach idle [0.68, 0.75]; abednego idle [0.78, 0.75]; statue gold [0.12, 0.8]
- 카메라: k1 zoom-out king 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose king angry
  - c2: idle shadrach idle
  - c3: idle meshach idle
  - c4: enter statue from fade
- 문장 (Int1):
  1. "The king was furious and called the friends." — c1
  2. "'Is it true you will not bow?' he asked." — c2
  3. "'Our God is able to save us,' they answered." — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3, k1

## s4 — Into the furnace
- 배경: bg-04
- 등장: furnace hot [0.55, 0.6]; shadrach idle [0.35, 0.75]; meshach idle [0.45, 0.75]; abednego idle [0.65, 0.75]; king idle [0.12, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: emphasise furnace hot
  - c2: move shadrach to [0.5, 0.75], pose idle
  - c3: fx roaring fire sound
  - c4: enter king from left, pose idle
- 문장 (Int1):
  1. "The king ordered the furnace seven times hotter." — c1, c4, k1
  2. "The friends were tied and thrown inside." — c2
  3. "The flames roared up around them." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s5 — Four men in the fire
- 배경: bg-04
- 등장: shadrach walk [0.35, 0.75]; meshach walk [0.47, 0.75]; abednego walk [0.59, 0.75]; fourth-man walk [0.72, 0.75]; king amazed [0.15, 0.75]
- 카메라: k1 zoom-in fourth-man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose shadrach walk
  - c2: pose fourth-man walk
  - c3: pose king amazed
- 문장 (Int1):
  1. "Suddenly the king jumped up in amazement." — c1
  2. "'I see four men walking in the fire!' he cried." — c2
  3. "'The fourth looks like a son of the gods.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — Not even smelling of smoke
- 배경: bg-04
- 등장: shadrach idle [0.4, 0.75]; meshach idle [0.52, 0.75]; abednego idle [0.64, 0.75]; king amazed [0.25, 0.75]; furnace open [0.82, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter shadrach from right, pose idle
  - c2: pose king amazed
  - c3: emphasise furnace open
- 문장 (Int1):
  1. "The king called them out of the furnace." — c1
  2. "Their clothes were not burned at all." — c2, k1
  3. "They did not even smell of smoke." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the statue.' · 대상: statue · 반응: gold react
- i2: predict, after s3 — 'Will God save the friends?' · 선택지: yes / no · 정답: yes · 힌트: They trust God.
- i3: tap, after s5 — 'Tap the fourth man.' · 대상: fourth-man · 반응: walk react
- i4: quiz, after s6 — 'How many men did the king see?' · 선택지: four / two · 정답: four · 힌트: Three friends and one more.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 나팔 소리, s4 불 타오르는 소리

## 일러스트 명세
- 배경 (3장): bg-01 높은 금신상이 있는 평지; bg-03 왕궁 대청; bg-04 타오르는 풀무불 앞
- 인물 포즈: shadrach idle, stand, walk; meshach idle, stand, walk; abednego idle, stand, walk; king idle, angry, amazed; fourth-man idle, walk
- 핵심 사물: statue gold; furnace hot; furnace open
- 총 파일 수: 20개 (상한 24개)
