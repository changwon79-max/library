# imani-impala-and-the-insects — Imani Impala and the Insects — 연출 가이드

*교훈: Do not judge others by how they look. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Insects, insects, in the grass!"이 나올 때마다 풀 속 벌레들이 꼬물꼬물 통통 뜀(insects crawl), 글자 배지 fx "I i — insect!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). I로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- imani — 외형: 가늘고 긴 다리의 임팔라, 반짝이는 갈색 털, 굽은 뿔 · 포즈: idle, scared, hide, watch, happy, cheer
- insects — 외형: 벌·딱정벌레·무당벌레 작은 무리 (귀엽고 무섭지 않게) · 포즈: crawl, help

## 사물 시트
- ink — 찾기 장면 그림: ink · 상태: shown
- igloo — 찾기 장면 그림: igloo · 상태: shown
- iguana — 찾기 장면 그림: iguana · 상태: shown

## s1 — Imani the impala
- 배경: bg-01
- 등장: imani idle [0.45, 0.76]
- 카메라: k1 zoom-in imani 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter imani from right, pose idle
  - c2: pose imani scared
- 문장 (Int1):
  1. "Imani is an impala with long, thin legs." — c1, k1
  2. "She is afraid of insects." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — Insects in the grass
- 배경: bg-02
- 등장: imani scared [0.3, 0.76]; insects crawl [0.66, 0.86]
- 카메라: k1 zoom-in insects 1.0x → 1.4x 1500ms
- 연출:
  - c1: emphasise insects crawl
  - c2: react imani scared
  - c3: react insects crawl
  - c4: fx I i — insect!
- 문장 (Int1):
  1. "One day, there are insects in the long grass." — c1, k1
  2. "'They will make me itchy!' cries Imani." — c2
  3. "Insects, insects, in the grass!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3, c4

## s3 — Hiding inside
- 배경: bg-03
- 등장: imani hide [0.36, 0.74]; insects crawl [0.72, 0.86]
- 카메라: k1 zoom-in imani 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose imani hide
  - c2: react imani hide
  - c3: react insects crawl
  - c4: fx I i — insect!
- 문장 (Int1):
  1. "Imani runs and hides inside a hollow tree." — c1, k1
  2. "Insects, insects, in the grass!" — c3, c4
  3. "She will not come out." — c2
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c2

## s4 — Busy insects
- 배경: bg-04
- 등장: imani watch [0.2, 0.74]; insects help [0.6, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose imani watch
  - c2: emphasise insects help
  - c3: fx Buzz, buzz!
  - c4: react insects crawl
  - c5: fx I i — insect!
- 문장 (Int1):
  1. "From inside the tree, Imani watches the insects." — c1
  2. "The bees visit the flowers, and the ladybirds clean the leaves." — c2, c3, k1
  3. "Insects, insects, in the grass!" — c4, c5
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c2 · 4→c4, c5

## s5 — Insects are important
- 배경: bg-02
- 등장: imani happy [0.38, 0.76]; insects help [0.66, 0.82]
- 카메라: k1 zoom-out imani 1.3x → 1.0x 2000ms
- 연출:
  - c1: move imani to [0.48, 0.76], pose happy
  - c2: react imani happy
- 문장 (Int1):
  1. "Imani comes out of the tree." — c1
  2. "'Insects are important,' she says." — c2
  3. "Now Imani is not afraid of insects." — c2, k1
- Starter 연결: 1→c2 · 2→c2, k1
- Easy 연결: 1→c2 · 2→c2, k1
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s6 — Find the i things
- 배경: bg-05
- 등장: ink shown [0.18, 0.82]; igloo shown [0.36, 0.62]; iguana shown [0.55, 0.82]; imani idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise ink shown
  - c2: emphasise igloo shown
  - c3: emphasise iguana shown
  - c4: react imani idle
  - c5: fx Find the i things!
- 문장 (Int1):
  1. "Look around and find things that begin with i." — c4, c5
  2. "There are insects, ink, an igloo and an iguana." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c4, c5 · 2→c1, c2, k1

## s7 — Ii Cheer
- 배경: bg-02
- 등장: imani cheer [0.4, 0.78]; insects help [0.68, 0.82]; ink shown [0.12, 0.2]; igloo shown [0.5, 0.2]; iguana shown [0.88, 0.2]
- 카메라: k1 zoom-out imani 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx I i!
  - c2: pose imani cheer
  - c3: emphasise ink shown
  - c4: emphasise igloo shown
  - c5: emphasise iguana shown
  - c6: react insects help
- 문장 (Int1):
  1. "I is for Imani, the impala." — c1, c2
  2. "I is for insect and itchy." — c1
  3. "I is for ink and igloo." — c1, c3, c4
  4. "Clap for I and i!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1, c3, c4 · 4→c1, c5 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the insects.' · 대상: insects · 반응: crawl react
- i2: predict, after s3 — 'Are the insects bad?' · 선택지: No, they help / Yes, they are bad · 정답: No, they help · 힌트: Watch the bees.
- i3: tap, after s6 — 'Tap the ink.' · 대상: ink · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with i?' · 선택지: insect / bus / cat · 정답: insect · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Insects, insects, in the grass!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- I로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 풀 바스락, s4 윙윙, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 넓은 풀밭 평원; bg-02 긴 풀숲; bg-03 속이 빈 나무 안쪽에서 본 밖; bg-04 꽃이 핀 정원; bg-05 i로 시작하는 물건이 있는 장면
- 인물 포즈: imani idle, scared, hide, watch, happy, cheer; insects crawl, help
- 핵심 사물: ink shown; igloo shown; iguana shown
- s6 찾기 장면: ink, igloo, iguana — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 16개 (상한 24개)
