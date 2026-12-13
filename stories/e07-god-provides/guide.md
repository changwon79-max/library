# god-provides — God Provides — 연출 가이드

*교훈: God provides what we need. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- abraham — 외형: 흰 수염의 노인, 갈색 옷 · 포즈: idle, walk, kneel, smile
- isaac — 외형: 갈색 머리의 소년, 밝은 옷 · 포즈: idle, walk, carry-wood, smile
- ram — 외형: 큰 뿔의 숫양 · 포즈: idle, graze
- donkey — 외형: 회색 나귀 · 포즈: idle, walk

## 사물 시트
- wood — 상태: bundle
- altar — 상태: stones
- light — 상태: glow
- bush — 상태: thick

## s1 — God tests Abraham
- 배경: bg-01
- 등장: abraham kneel [0.45, 0.75]; light glow [0.65, 0.35]; isaac idle [0.12, 0.75]
- 카메라: k1 zoom-in abraham 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from fade
  - c2: pose abraham kneel
  - c3: emphasise light glow
  - c4: enter isaac from left, pose idle
- 문장 (Int1):
  1. "God wanted to test Abraham's trust and love." — c1
  2. "'Take Isaac, your only son, to the mountain,' God said." — c3, c4
  3. "Abraham's heart was heavy, but he obeyed God." — c2
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1, c3, c4 · 2→c2 · 3→c2

## s2 — The long journey
- 배경: bg-02
- 등장: abraham walk [0.35, 0.75]; isaac carry-wood [0.55, 0.75]; donkey walk [0.2, 0.8]; wood bundle [0.65, 0.65]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move abraham to [0.5, 0.75], pose walk
  - c2: move isaac to [0.65, 0.75], pose carry-wood
  - c3: idle donkey walk
  - c4: emphasise wood bundle
- 문장 (Int1):
  1. "Early next morning, Abraham saddled his donkey." — c3
  2. "He took wood, fire and his son Isaac." — c4
  3. "They walked together for three long days." — c1, c2, k1
- Starter 연결: 1→c1, c2 · 2→c2, c4
- Easy 연결: 1→c1, c2 · 2→c2, c4
- Int2 연결: 1→c3, c4 · 2→c1, c2 · 3→c1, k1

## s3 — Where is the lamb?
- 배경: bg-03
- 등장: isaac carry-wood [0.45, 0.75]; abraham walk [0.65, 0.75]; wood bundle [0.55, 0.65]
- 카메라: k1 zoom-in isaac 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose isaac carry-wood
  - c2: pose abraham idle
  - c3: fx mountain wind
- 문장 (Int1):
  1. "Isaac carried the wood up the mountain." — c1
  2. "'Father, where is the lamb?' Isaac asked." — c1
  3. "Abraham said, 'God will provide the lamb, my son.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2

## s4 — The altar
- 배경: bg-04
- 등장: abraham kneel [0.45, 0.75]; altar stones [0.6, 0.72]; wood bundle [0.6, 0.62]; light glow [0.75, 0.3]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise altar stones
  - c2: pose abraham kneel
  - c3: enter light from top
  - c4: emphasise light glow
- 문장 (Int1):
  1. "Abraham built an altar and laid the wood." — c1
  2. "He prayed and trusted God with all his heart." — c2
  3. "Then God's light shone and a voice called out." — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s5 — A ram in the bush
- 배경: bg-05
- 등장: ram graze [0.65, 0.78]; bush thick [0.75, 0.7]; abraham idle [0.35, 0.75]; isaac smile [0.5, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter ram from right, pose graze
  - c2: emphasise bush thick
  - c3: pose abraham smile
  - c4: pose isaac smile
- 문장 (Int1):
  1. "'Abraham, do not hurt the boy,' God said." — c3
  2. "Abraham looked up and saw a ram nearby." — c1
  3. "Its horns were caught in a thick bush." — c2
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c3 · 2→c1, c2 · 3→c3, c4

## s6 — God provides
- 배경: bg-04
- 등장: abraham smile [0.4, 0.75]; isaac smile [0.55, 0.75]; altar stones [0.7, 0.72]; ram idle [0.12, 0.75]
- 카메라: k1 zoom-out abraham 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose abraham kneel
  - c2: pose isaac smile
  - c3: move abraham to [0.7, 0.75], pose walk
  - c4: move isaac to [0.82, 0.75], pose walk
  - c5: enter ram from left, pose idle
- 문장 (Int1):
  1. "Abraham offered the ram instead of Isaac." — c1, c5
  2. "He named the place 'The Lord Will Provide.'" — c1
  3. "Father and son walked home together with joy." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c5 · 2→c1
- Int2 연결: 1→c1, c5 · 2→c1 · 3→c3, c4, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the donkey.' · 대상: donkey · 반응: walk react
- i2: predict, after s3 — 'Will God provide a lamb?' · 선택지: Yes, he will / No, he will not · 정답: Yes, he will · 힌트: Abraham trusts God.
- i3: tap, after s5 — 'Tap the ram.' · 대상: ram · 반응: graze react
- i4: quiz, after s6 — 'What was caught in the bush?' · 선택지: A ram / A lamb · 정답: A ram · 힌트: It had horns.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 산바람 소리, s6 새소리

## 일러스트 명세
- 배경 (5장): bg-01 천막 앞 새벽; bg-02 산길; bg-03 산 오르는 길; bg-04 산꼭대기 제단 터; bg-05 덤불 있는 산꼭대기
- 인물 포즈: abraham idle, walk, kneel, smile; isaac idle, walk, carry-wood, smile; ram idle, graze; donkey idle, walk
- 핵심 사물: wood bundle; altar stones; light glow; bush thick
- 총 파일 수: 21개 (상한 24개)
