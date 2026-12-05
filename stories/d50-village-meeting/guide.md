# village-meeting — The Village Meeting — 연출 가이드

*교훈: Even a child's voice can help. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, watch, raise-hand, speak, happy
- Okello — 외형: 아버지 · 포즈: idle, call-meeting, proud
- Apio — 외형: 토마토를 가진 여성 · 포즈: ride-boda, cry, happy
- Jajja — 외형: 지팡이를 든 할머니 · 포즈: walk-stick, sit, speak
- Etop — 외형: 마을 사람 · 포즈: work-hoe
- Madam Rose — 외형: 여성 장로 · 포즈: sit-front
- Opolot — 외형: 소년 · 포즈: work
- Auma — 외형: 소녀 · 포즈: work

## 사물 시트
- road — 상태: muddy-broken → being-mended → dry-strong
- tomatoes — 상태: on-bike → fallen-mud → picked-up
- boda-boda — 상태: moving → stuck → freed
- stones — 상태: in-garden → carried → filling-holes
- hoes — 상태: resting → working → resting

## s1 — Rainy season arrives
- 배경: bg-01
- 등장: Akello watch [0.3, 0.6]; Okello idle [0.7, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Akello from left, pose watch
  - c2: enter Okello from right, pose idle
  - c3: fx rain sound
- 문장 (Int1):
  1. "The rainy season came to Akello's village near Soroti." — c1
  2. "The road to the market turned muddy and broken." — c2, k1
  3. "Akello watched the rain from under the tin roof." — c1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c1

## s2 — Boda boda stuck
- 배경: bg-02
- 등장: Apio ride-boda [0.3, 0.7]; boda-boda moving [0.3, 0.7]; tomatoes on-bike [0.35, 0.65]
- 카메라: k1 zoom-in Apio 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Apio from left, pose ride-boda
  - c2: move boda-boda to [0.5, 0.7], pose stuck
  - c3: pose tomatoes fallen-mud
  - c4: pose Apio cry
  - c5: fx splash sound
- 문장 (Int1):
  1. "One morning Apio rode a boda boda to the market." — c1
  2. "The wheels stuck in the mud and her tomatoes fell off." — c2, c3, k1
  3. "'Oh no, my tomatoes!' cried Apio." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4

## s3 — Meeting under mango tree
- 배경: bg-03
- 등장: Okello call-meeting [0.5, 0.5]; Jajja walk-stick [0.3, 0.6]; Madam Rose sit-front [0.7, 0.5]; Akello idle [0.4, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter Okello from left, pose call-meeting
  - c2: enter Jajja from right, pose walk-stick
  - c3: enter Madam Rose from right, pose sit-front
  - c4: enter Akello from left, pose idle
- 문장 (Int1):
  1. "Her father Okello called a big village meeting." — c1
  2. "Everyone sat under the mango tree near the house." — c2, c3, c4
  3. "Madam Rose sat near the front." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3, c4 · 3→c3
- Int2 연결: 1→c1 · 2→c2, c3

## s4 — Akello raises hand
- 배경: bg-03
- 등장: Okello idle [0.5, 0.5]; Jajja sit [0.3, 0.6]; Madam Rose sit-front [0.7, 0.5]; Akello raise-hand [0.4, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose Okello idle
  - c3: pose Akello raise-hand
  - c4: pose Jajja speak
  - c5: fx quiet murmur
- 문장 (Int1):
  1. "The elders talked and talked about the bad road." — c1
  2. "Akello raised her hand high." — c3, k1
  3. "'Let her speak,' said Jajja." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3, k1 · 3→c4

## s5 — Akello speaks
- 배경: bg-03
- 등장: Akello speak [0.4, 0.6]; Okello idle [0.5, 0.5]; Jajja sit [0.3, 0.6]; Madam Rose sit-front [0.7, 0.5]
- 카메라: k1 focus Akello 1.3x 1200ms
- 연출:
  - c1: pose Akello speak
  - c2: emphasise Akello speak
- 문장 (Int1):
  1. "'Please, can we mend the road?' asked Akello." — c1, k1
  2. "'Then our mothers will not fall in the mud.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c1
- Int2 연결: 1→c1, k1 · 2→c2

## s6 — Village agrees
- 배경: bg-03
- 등장: Okello proud [0.5, 0.5]; Akello happy [0.4, 0.6]; Jajja sit [0.3, 0.6]; Madam Rose sit-front [0.7, 0.5]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Okello proud
  - c2: pose Akello happy
  - c4: fx clapping sound
- 문장 (Int1):
  1. "The village listened to Akello." — c1, c2
  2. "Everyone clapped and agreed to help her." — c2, c4
- Starter 연결: 1→c4
- Easy 연결: 1→c4 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c2, c4 · 3→c1, k1
## s7 — Road mended
- 배경: bg-04
- 등장: Etop work-hoe [0.2, 0.7]; Opolot work [0.4, 0.7]; Auma work [0.6, 0.7]; Akello happy [0.5, 0.6]; Apio happy [0.7, 0.6]; road dry-strong [0.5, 0.5]; stones filling-holes [0.5, 0.55]; hoes working [0.3, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Etop from left, pose work-hoe
  - c2: enter Opolot from left, pose work
  - c3: enter Auma from left, pose work
  - c4: pose road dry-strong
  - c5: pose stones filling-holes
  - c6: pose hoes working
  - c7: enter Apio from right, pose happy
  - c8: fx work sounds
- 문장 (Int1):
  1. "The next day the people worked together with hoes and stones." — c1, c2, c3
  2. "Soon the road was dry and strong." — c4, c5, k1
  3. "'Thank you, Akello!' the village cheered." — c7
- Starter 연결: 1→c1, c2, c3 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c7
- Int2 연결: 1→c1, c2, c3 · 2→c5 · 3→c4, c5 · 4→c7

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello speak at the meeting?' · 선택지: Yes, No · 정답: Yes · 힌트: She watches and listens carefully.
- i2: tap, after s2 — 'Tap the tomatoes to see them picked up.' · 대상: tomatoes · 반응: picked-up react
- i3: quiz, after s5 — 'What did Akello ask the village to do?' · 선택지: Mend the road, Build a bridge, Buy a new bike · 정답: Mend the road · 힌트: She spoke about the muddy road.
- i4: tap, after s7 — 'Tap the road to see it dry and strong.' · 대상: road · 반응: dry-strong react
- i5: choose-path, after s4 — 'What should the elders do?' · 선택지: Listen to Akello, Keep talking · 합류: s5

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 빗소리, s2 물 튀는 소리, s4 조용한 웅성거림, s6 박수 소리, s7 일하는 소리

## 일러스트 명세
- 배경 (4장): bg-01 village path with tin roof; bg-02 muddy road with deep hole; bg-03 mango tree clearing; bg-04 village road mended
- 인물 포즈: Akello idle, watch, raise-hand, speak, happy; Okello idle, call-meeting, proud; Apio ride-boda, cry, happy; Jajja walk-stick, sit, speak; Etop work-hoe; Madam Rose sit-front; Opolot work; Auma work
- 핵심 사물: 없음
- 총 파일 수: 22개 (상한 24개)