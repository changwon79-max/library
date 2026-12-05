# monyohe — Monyohe — 연출 가이드

*교훈: Travel and trials help us grow. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Monyohe — 외형: young boy from Lesotho · 포즈: idle, walk, pack, help, drink, speak
- mum — 외형: Monyohe's mother · 포즈: idle, wave
- old woman — 외형: kind elderly woman · 포즈: idle, share
- little bird — 외형: small bird · 포즈: caught, freed, guide
- herd boy — 외형: friendly boy with gourd · 포즈: idle, share

## 사물 시트
- 없음

## s1 — Leaving the village
- 배경: bg-01
- 등장: Monyohe idle [0.3, 0.7]; mum idle [0.7, 0.7]
- 카메라: k1 zoom-in Monyohe 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Monyohe from left, pose idle
  - c2: enter mum from right, pose idle
  - c3: pose Monyohe pack
  - c4: move Monyohe to [0.8, 0.7], pose walk
  - c5: pose mum wave
- 문장 (Int1):
  1. "Monyohe lived in a small village in Lesotho." — c1, c2
  2. "'I want to see the wide world,' he said." — c3
  3. "So he packed his bag and set off." — c4, c5, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c3 · 3→c4, c5, k1

## s2 — The old woman's bread
- 배경: bg-02
- 등장: Monyohe walk [0.2, 0.7]; old woman idle [0.7, 0.7]
- 카메라: k1 focus old woman 1.2x 1200ms
- 연출:
  - c1: enter Monyohe from left, pose walk
  - c2: enter old woman from right, pose idle
  - c3: pose old woman share
  - c4: pose old woman share
  - c5: react Monyohe idle
- 문장 (Int1):
  1. "On the road, Monyohe met a kind old woman." — c1, c2
  2. "'You look hungry,' she said, sharing her bread." — c3, k1
  3. "'Be kind to everyone you meet,' she smiled." — c4, c5
- Starter 연결: 1→c3 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5

## s3 — The bird in the bush
- 배경: bg-02
- 등장: Monyohe walk [0.3, 0.7]; little bird caught [0.6, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Monyohe from left, pose walk
  - c2: enter little bird from top, pose caught
  - c3: pose Monyohe help
  - c4: pose little bird freed
  - c5: move little bird to [0.8, 0.4], pose guide
- 문장 (Int1):
  1. "Soon Monyohe heard a little bird crying in a bush." — c1, c2
  2. "He gently freed it, and it flew ahead to guide him." — c3, c4, c5
- Starter 연결: 1→c3, c4
- Easy 연결: 1→c1, c2, c3 · 2→c5, k1
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, k1

## s4 — Water on the hot road
- 배경: bg-02
- 등장: Monyohe walk [0.2, 0.7]; herd boy idle [0.7, 0.7]
- 카메라: k1 zoom-in herd boy 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Monyohe from left, pose walk
  - c2: enter herd boy from right, pose idle
  - c3: pose herd boy share
  - c4: pose Monyohe drink
  - c5: react herd boy share
  - c6: react Monyohe speak
- 문장 (Int1):
  1. "The sun grew hot, and Monyohe became thirsty." — c1
  2. "A friendly herd boy shared his cool water." — c2, c3, k1
  3. "'Thank you,' said Monyohe. 'Kindness makes the road short.'" — c4, c5, c6
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3, c4
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5, c6

## s5 — The far village welcome
- 배경: bg-03
- 등장: Monyohe walk [0.2, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Monyohe from left, pose walk
  - c4: pose Monyohe speak
- 문장 (Int1):
  1. "At last Monyohe reached a far village beyond the hills." — c1, k1
  2. "The people welcomed him warmly and shared their evening meal." — c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1, k1 · 2→c4 · 3→c4

## s6 — Homecoming
- 배경: bg-01
- 등장: Monyohe walk [0.3, 0.7]; mum idle [0.7, 0.7]
- 카메라: k1 zoom-out Monyohe 1.3x → 1.0x 2000ms; k2 focus mum 1.2x 1200ms
- 연출:
  - c1: enter Monyohe from left, pose walk
  - c2: enter mum from right, pose idle
  - c3: pose mum wave
  - c4: pose Monyohe speak
  - c5: react Monyohe speak
- 문장 (Int1):
  1. "Monyohe travelled home, helped by friends along the way." — c1, k1
  2. "His mum saw he had grown tall and strong." — c2, c3, k2
  3. "'The journey taught me so much,' he said proudly." — c4, c5
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1, k1 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c3, c4 · 3→c4, c5 · 4→c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Monyohe help the bird he hears?' · 선택지: Yes, No · 정답: Yes · 힌트: The old woman told him to be kind.
- i2: tap, after s3 — 'Tap the bird to see it fly.' · 대상: little bird · 반응: guide react
- i3: tap, after s4 — 'Tap the herd boy to see him laugh.' · 대상: herd boy · 반응: share react
- i4: quiz, after s5 — 'Who gave Monyohe bread on the road?' · 선택지: The old woman, The herd boy, The bird · 정답: The old woman · 힌트: She met him when the sun climbed high.
- i5: tap, after s6 — 'Tap Monyohe to hear him speak.' · 대상: Monyohe · 반응: speak react

## 오디오
- 내레이션: 영국식 영어, warm gentle voice
- 효과음: s3 bird chirp, s4 water pour, s6 welcome cheer

## 일러스트 명세
- 배경 (3장): bg-01 lesotho village; bg-02 dusty road; bg-03 far village
- 인물 포즈: Monyohe idle, walk, pack, help, drink, speak; mum idle, wave; old woman idle, share; little bird caught, freed, guide; herd boy idle, share
- 핵심 사물: 없음
- 총 파일 수: 18개 (상한 24개)