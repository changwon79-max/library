# blind-mans-lantern — The Blind Man's Lantern — 연출 가이드

*교훈: Helping others helps yourself too. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- blind man — 외형: 지팡이를 짚고 등불을 든 노인 · 포즈: idle, walk, carry, raise, smile, explain
- neighbour — 외형: 길에서 마주친 이웃 사람 · 포즈: stop, question, smile, walk
- traveller — 외형: 밤길을 급히 가는 나그네 · 포즈: walk, step-aside, thank

## 사물 시트
- lantern — 상태: carried → raised

## s1 — The dark road
- 배경: bg-01
- 등장: blind man walk [0.3, 0.7]
- 카메라: k1 zoom-in lantern 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter blind man from left, pose walk
  - c2: pose blind man carry
  - c3: fx night-dark atmosphere
- 문장 (Int1):
  1. "One dark night, a blind man walked along the village road." — c1
  2. "He carried a small lantern, and it shone brightly in the dark." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s2 — The neighbour questions
- 배경: bg-01
- 등장: blind man carry [0.3, 0.7]; neighbour stop [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter neighbour from right, pose stop
  - c2: pose neighbour question
  - c3: pose blind man raise
  - c4: pose lantern raised
- 문장 (Int1):
  1. "A neighbour saw him and stopped on the road." — c1, k1
  2. "'Why do you carry a lantern?' he asked." — c2
  3. "'You cannot see, so it is no use to you.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2 · 4→c3, c4

## s3 — The explanation
- 배경: bg-01
- 등장: blind man raise [0.3, 0.7]; neighbour stop [0.7, 0.7]
- 카메라: k1 focus blind man 1.2x 1200ms
- 연출:
  - c1: pose blind man smile
  - c2: pose blind man explain
  - c3: pose neighbour stop
- 문장 (Int1):
  1. "'This lantern is not for me,' the blind man said." — c1
  2. "'It is for people who can see.'" — c2
  3. "'In the dark, they might bump into me and fall down.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c2, k1

## s4 — The traveller passes
- 배경: bg-01
- 등장: blind man raise [0.3, 0.7]; neighbour stop [0.7, 0.7]; traveller walk [0.1, 0.5]
- 카메라: k1 pan left 0.2; k2 zoom-in traveller 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter traveller from left, pose walk
  - c2: move traveller to [0.5, 0.5], pose step-aside
  - c3: pose traveller thank
  - c4: pose blind man smile
- 문장 (Int1):
  1. "'My light shows them where I am,' he said." — c4
  2. "Just then a traveller hurried past, saw the lantern and stepped aside." — c1, c2, k2
  3. "'You see? My lantern keeps us both safe,' said the blind man." — c4
- Starter 연결: 1→c4 · 2→c2
- Easy 연결: 1→c4 · 2→c4
- Int2 연결: 1→c1, k1 · 2→c2, c3, k2 · 3→c4 · 4→c4

## s5 — The neighbour learns
- 배경: bg-01
- 등장: neighbour smile [0.7, 0.7]; blind man raise [0.3, 0.7]
- 카메라: k1 zoom-out blind man 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose neighbour smile
  - c2: move neighbour to [0.9, 0.7], pose walk
  - c3: pose blind man idle
- 문장 (Int1):
  1. "'How clever you are!' said the neighbour." — c1
  2. "He walked on, smiling in the lantern light." — c1, c2
  3. "Helping others helps yourself too." — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the blind man to see him walk.' · 대상: blind man · 반응: walk react
- i2: predict, after s2 — 'Will the neighbour understand the blind man?' · 선택지: Yes, No · 정답: Yes · 힌트: The blind man explains kindly.
- i3: tap, after s4 — 'Tap the traveller to hear him thank.' · 대상: traveller · 반응: thank react
- i4: quiz, after s5 — 'Why does the blind man carry a lantern?' · 선택지: To see the road, To help others see him, To light his home · 정답: To help others see him · 힌트: The blind man explained it in the story.

## 오디오
- 내레이션: 영국식 영어, gentle and warm voice
- 효과음: s1 night ambience, s4 footsteps, s5 peaceful ending

## 일러스트 명세
- 배경 (1장): bg-01 dark village road at night
- 인물 포즈: blind man idle, walk, carry, raise, smile, explain; neighbour stop, question, smile, walk; traveller walk, step-aside, thank
- 핵심 사물: lantern carried; lantern raised
- 총 파일 수: 16개 (상한 24개)
