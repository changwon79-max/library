# wolf-in-sheeps-clothing — The Wolf in Sheep's Clothing — 연출 가이드

*교훈: Appearances can be deceiving. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wolf — 외형: 회색 털과 날카로운 이빨을 가진 늑대 · 포즈: idle, plotting, wearing-coat, stalking, running, exposed
- sheep — 외형: 흰 털을 가진 양 떼 · 포즈: grazing, unaware
- lamb — 외형: 작고 하얀 어린 양 · 포즈: curious, questioning
- shepherd — 외형: 지팡이를 든 목동 · 포즈: examining, chasing, protective

## 사물 시트
- wool-coat — 상태: discarded → worn → lifted

## s1 — The wolf watches
- 배경: bg-01
- 등장: wolf idle [0.3, 0.7]; sheep grazing [0.7, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose idle
  - c2: enter sheep from right, pose grazing
  - c3: pose wolf plotting
  - c4: emphasise wolf plotting
- 문장 (Int1):
  1. "A wolf watches a flock of sheep in a green field." — c1, c2
  2. "The wolf feels very hungry and thinks of a trick." — c3, k1
  3. "He decides to wear a sheep's coat." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c4

## s2 — The wolf finds a coat
- 배경: bg-02
- 등장: wolf idle [0.3, 0.7]; wool-coat discarded [0.6, 0.7]
- 카메라: k1 zoom-in wool-coat 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose idle
  - c2: enter wool-coat from fade, pose discarded
  - c3: move wolf to [0.55, 0.7], pose idle
  - c4: pose wolf wearing-coat
  - c5: emphasise wolf wearing-coat
- 문장 (Int1):
  1. "The wolf finds a wool coat on the ground." — c1, c2, k1
  2. "He puts the coat on and looks like a sheep." — c3, c4
  3. "Now he looks like a fluffy sheep." — c5
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c4 · 3→c5

## s3 — Among the flock
- 배경: bg-03
- 등장: wolf wearing-coat [0.2, 0.7]; sheep unaware [0.6, 0.7]; lamb curious [0.8, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter wolf from left, pose wearing-coat
  - c2: enter sheep from right, pose unaware
  - c3: move wolf to [0.5, 0.7], pose stalking
  - c4: enter lamb from right, pose curious
  - c5: move wolf to [0.7, 0.7], pose stalking
- 문장 (Int1):
  1. "Dressed as a sheep the wolf walks among the flock." — c1, c3, k1
  2. "The sheep do not notice the stranger." — c2
  3. "He moves closer to a tiny lamb." — c4, c5
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1, c3, k1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c4, c5

## s4 — The lamb notices
- 배경: bg-03
- 등장: wolf stalking [0.5, 0.7]; sheep unaware [0.6, 0.7]; lamb questioning [0.7, 0.75]
- 연출:
  - c1: pose wolf stalking
  - c2: move lamb to [0.6, 0.75], pose questioning
  - c3: react lamb questioning
  - c4: pose wolf stalking
- 문장 (Int1):
  1. "The wolf stood with the sheep." — c1
  2. "A little lamb came near him." — c2, c3
  3. "'You look different,' said the lamb." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s5 — The shepherd sees
- 배경: bg-03
- 등장: shepherd examining [0.3, 0.7]; wolf wearing-coat [0.5, 0.7]; sheep unaware [0.7, 0.7]; wool-coat lifted [0.5, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter shepherd from left, pose examining
  - c2: move shepherd to [0.5, 0.7], pose examining
  - c3: pose shepherd examining
  - c4: pose wolf exposed
  - c5: emphasise wool-coat lifted
- 문장 (Int1):
  1. "The shepherd looked closely at the strange sheep." — c1, c2, k1
  2. "'Come here, my friend,' he said." — c3
  3. "He saw sharp teeth under the wool." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5

## s6 — The wolf flees
- 배경: bg-01
- 등장: shepherd chasing [0.3, 0.7]; wolf running [0.5, 0.7]; sheep grazing [0.7, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move shepherd to [0.5, 0.7], pose chasing
  - c2: move wolf to [0.9, 0.7], pose running
  - c3: exit wolf to right
  - c4: pose sheep grazing
  - c5: react shepherd protective
- 문장 (Int1):
  1. "The shepherd chases the wolf away." — c1, c2, k1
  2. "The sheep are safe again." — c4
  3. "The wolf runs fast and disappears into the trees." — c3, c5
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c4 · 3→c3, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the wolf do next?' · 선택지: Hunt the sheep, Wear the coat, Run away · 정답: Wear the coat · 힌트: He thinks of a trick.
- i2: tap, after s3 — 'Tap the wolf to see him stalk among the flock.' · 대상: wolf · 반응: stalking react
- i3: tap, after s5 — 'Tap the coat to see the truth.' · 대상: wool-coat · 반응: lifted react
- i4: quiz, after s6 — 'Who chased the wolf away?' · 선택지: The shepherd, The lamb, The sheep · 정답: The shepherd · 힌트: The shepherd protects the flock.

## 오디오
- 내레이션: 영국식 영어, 긴장감 있고 명확한 목소리
- 효과음: s2 옷 입는 소리, s4 양 울음소리, s5 바람 소리, s6 쫓는 소리

## 일러스트 명세
- 배경 (3장): bg-01 green field; bg-02 field with discarded coat; bg-03 flock grazing area
- 인물 포즈: wolf idle, plotting, wearing-coat, stalking, running, exposed; sheep grazing, unaware; lamb curious, questioning; shepherd examining, chasing, protective
- 핵심 사물: wool-coat discarded; wool-coat worn; wool-coat lifted
- 총 파일 수: 19개 (상한 24개)
