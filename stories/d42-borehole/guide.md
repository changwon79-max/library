# borehole — The Borehole — 연출 가이드

*교훈: Water is life; share it. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 작은 천 가방과 노란 양동이를 든 소녀 · 포즈: walk, carry-bucket, fill-bucket, happy, hug, wait
- Jajja — 외형: 차와 물이 필요한 할머니 · 포즈: sit, tell, drink, smile, tell-story
- Opolot — 외형: 줄을 서 있는 소년 · 포즈: wait, talk
- Auma — 외형: 줄을 서 있는 소녀 · 포즈: wait, talk
- Etop — 외형: 망고 나무 아래 놀고 있는 아이 · 포즈: play
- Simba — 외형: 아켈로 발치에서 자는 개 · 포즈: sleep
- Nono — 외형: 에톱과 노는 염소 · 포즈: play
- kind man — 외형: 연장 상자를 든 친절한 남자 · 포즈: carry-tools, work, announce

## 사물 시트
- borehole — 상태: broken → fixed
- pump — 상태: broken → fixed
- bucket — 상태: empty → full
- water — 상태: not-flowing → flowing
- tools — 상태: in-box → in-use

## s1 — Morning request
- 배경: bg-01
- 등장: Jajja sit [0.3, 0.6]; Akello walk [0.7, 0.6]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Jajja from left, pose sit
  - c2: pose Jajja tell
  - c3: enter Akello from right, pose walk
  - c4: pose Akello carry-bucket
  - c5: exit Akello to right
- 문장 (Int1):
  1. "One morning, Jajja needed water for her tea." — c1
  2. "'Akello, please fetch some water,' Jajja said." — c2, c3, k1
  3. "Akello took her small cloth bag and a yellow bucket." — c4, c5
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5

## s2 — Queue at borehole
- 배경: bg-02
- 등장: Akello wait [0.2, 0.7]; Opolot wait [0.35, 0.7]; Auma wait [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose wait
  - c2: enter Opolot from left, pose wait
  - c3: enter Auma from right, pose wait
  - c4: emphasise pump broken
- 문장 (Int1):
  1. "At the borehole, a long queue waited." — c1, c2, c3
  2. "'The borehole is broken,' a man told everyone." — c4
  3. "Opolot and Auma stood in the queue with Akello." — c2, c3
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4 · 3→c2, c3
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c2, c3

## s3 — Repair
- 배경: bg-02
- 등장: kind man carry-tools [0.2, 0.65]; Akello wait [0.4, 0.7]; Opolot wait [0.5, 0.7]; Auma wait [0.6, 0.7]
- 카메라: k1 zoom-in pump 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter kind man from left, pose carry-tools
  - c2: pose kind man work
  - c3: pose pump fixed
  - c4: pose kind man announce
  - c5: react Opolot talk
  - c6: react Auma talk
- 문장 (Int1):
  1. "Then a kind man came with his tools." — c1
  2. "He worked on the broken pump for a long time." — c2, c3, k1
  3. "'Now the borehole is fixed,' the kind man said." — c4, c5, c6
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5, c6

## s4 — Water flows
- 배경: bg-02
- 등장: Akello fill-bucket [0.5, 0.7]; kind man announce [0.3, 0.7]; Opolot wait [0.4, 0.75]; Auma wait [0.6, 0.75]
- 카메라: k1 zoom-in bucket 1.0x → 1.3x 1500ms
- 연출:
  - c1: fx water gushing
  - c2: pose Akello fill-bucket
  - c3: move Akello to [0.2, 0.7], pose carry-bucket
  - c4: move Akello to [0.5, 0.7], pose walk
- 문장 (Int1):
  1. "Cool water flowed into the bucket." — c1, c2, k1
  2. "Akello filled her bucket to carry home." — c3
  3. "She came back again for Jajja's water." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s5 — Jajja drinks
- 배경: bg-01
- 등장: Jajja drink [0.5, 0.7]; Akello happy [0.3, 0.7]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Jajja drink
  - c2: pose Jajja smile
  - c3: pose Jajja tell
  - c4: pose Akello happy
  - c5: pose Akello hug
- 문장 (Int1):
  1. "'Thank you, my dear Akello,' Jajja said." — c3
  2. "Jajja drank the cool, clean water." — c1, c2, k1
  3. "Akello felt happy and hugged her grandmother." — c4, c5
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s6 — Evening moral
- 배경: bg-03
- 등장: Jajja tell-story [0.5, 0.7]; Akello happy [0.3, 0.7]; Etop play [0.7, 0.7]; Simba sleep [0.6, 0.6]; Nono play [0.8, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Jajja tell-story
  - c2: pose Etop play
  - c3: pose Nono play
  - c4: pose Simba sleep
  - c5: pose Akello happy
  - c6: emphasise Jajja tell-story
- 문장 (Int1):
  1. "In the evening, Jajja told stories under the mango tree." — c1
  2. "Etop and Simba sat with them." — c2, c4
  3. "'Water is life; share it,' Jajja said." — c6, c5
- Starter 연결: 1→c5 · 2→c6
- Easy 연결: 1→c1 · 2→c5 · 3→c6
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c6, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the kind man fix the borehole?' · 선택지: Yes, No · 정답: Yes · 힌트: The kind man has a box of tools.
- i2: quiz, after s4 — 'What did Akello carry home in her bucket?' · 선택지: Water, Stones, Sand · 정답: Water · 힌트: Cool water flowed from the borehole.
- i3: tap, after s3 — 'Tap the kind man to see him work.' · 대상: kind man · 반응: work react
- i4: tap, after s5 — 'Tap Akello to see her hug Jajja.' · 대상: Akello · 반응: hug react
- i5: tap, after s6 — 'Tap Jajja to hear her story.' · 대상: Jajja · 반응: tell-story react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 도구 소리, s4 물 흐르는 소리, s6 저녁 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 home interior; bg-02 borehole; bg-03 mango tree
- 인물 포즈: Akello walk, carry-bucket, fill-bucket, happy, hug, wait; Jajja sit, tell, drink, smile, tell-story; Opolot wait, talk; Auma wait, talk; Etop play; Simba sleep; Nono play; kind man carry-tools, work, announce
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)