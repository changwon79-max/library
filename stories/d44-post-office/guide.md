# post-office — The Post Office — 연출 가이드

*교훈: A letter carries love far away. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, think, write, ride, post, wait, read, happy
- Apio — 외형: 어머니 · 포즈: idle, give, ride
- Etop — 외형: 소년 · 포즈: watch, read
- Jajja — 외형: 할머니 · 포즈: speak
- Simba — 외형: 개 · 포즈: wag-tail, sleep
- Nono — 외형: 염소 · 포즈: wait
- Opolot — 외형: 남자 · 포즈: wave
- Auma — 외형: 여자 · 포즈: wave

## 사물 시트
- letter — 상태: blank → written → posted → arrived
- stamp — 상태: unused → used
- coin — 상태: in-purse → paid

## s1 — The mango tree
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Simba wag-tail [0.6, 0.75]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose Akello think
  - c3: enter Simba from right, pose wag-tail
  - c4: react Simba wag-tail
- 문장 (Int1):
  1. "One afternoon, Akello sat under the big mango tree at home." — c1
  2. "She thought of her cousin far away in Kampala." — c2, k1
  3. "'I miss my cousin,' she told Simba the dog." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s2 — Writing the letter
- 배경: bg-02
- 등장: Akello write [0.4, 0.7]; Apio give [0.2, 0.7]; Etop watch [0.7, 0.7]; Simba sleep [0.5, 0.8]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: enter Apio from left, pose give
  - c2: pose Akello write
  - c3: enter Etop from right, pose watch
  - c4: pose Simba sleep
  - c5: fx writing sound
- 문장 (Int1):
  1. "Akello asked her mum Apio for paper and a pen." — c1
  2. "She wrote, 'Dear Cousin, I miss you very much.'" — c2, k1, c5
  3. "Etop watched her write while Simba slept at her feet." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c5 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s3 — Market day ride
- 배경: bg-03
- 등장: Apio ride [0.3, 0.6]; Akello ride [0.4, 0.6]; Opolot wave [0.7, 0.5]; Auma wave [0.8, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Apio from left, pose ride
  - c2: enter Akello from left, pose ride
  - c3: move Apio to [0.6, 0.6], pose ride
  - c4: move Akello to [0.7, 0.6], pose ride
  - c5: enter Opolot from right, pose wave
  - c6: enter Auma from right, pose wave
  - c7: fx boda engine
- 문장 (Int1):
  1. "On market day, Apio sold tomatoes in Soroti." — c1, c7
  2. "Akello rode a boda boda with Apio on the dusty road." — c2, c4, k1
  3. "'Hold on tight,' Apio said as they passed the borehole." — c1, c5, c6
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c7 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c1, c5, c6

## s4 — Posting the letter
- 배경: bg-04
- 등장: Akello post [0.5, 0.7]; Apio idle [0.3, 0.7]
- 카메라: k1 zoom-in letter 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose Akello post
  - c3: pose letter posted
  - c4: pose stamp used
  - c5: pose coin paid
- 문장 (Int1):
  1. "At the post office, Akello bought one small stamp." — c1, c4
  2. "She pushed her letter into the big red post box." — c2, c3
  3. "'Now my letter will go to Kampala,' she said." — c2
- Starter 연결: 1→c1, c4 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2, c3
- Int2 연결: 1→c1, c4 · 2→c2, c3 · 3→c2 · 4→c5

## s5 — Waiting for reply
- 배경: bg-01
- 등장: Akello wait [0.5, 0.7]; Jajja speak [0.3, 0.7]; Nono wait [0.7, 0.75]; Simba sleep [0.2, 0.8]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello wait
  - c2: pose Jajja speak
  - c3: pose Nono wait
  - c4: fx heavy rain on tin roof
  - c5: emphasise Akello wait
- 문장 (Int1):
  1. "Rain fell on the tin roof for many days." — c4
  2. "Akello waited and waited, but no letter came." — c1
  3. "'Do not worry,' said Jajja, 'a letter travels slowly.'" — c2, k1
- Starter 연결: 1→c1, c4 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2, k1
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c1, c3, c5

## s6 — Letter arrives
- 배경: bg-01
- 등장: Akello read [0.5, 0.7]; Etop read [0.3, 0.7]; Nono wait [0.7, 0.75]; Simba wag-tail [0.2, 0.8]
- 카메라: k1 zoom-in letter 1.0x → 1.3x 1500ms; k2 zoom-out letter 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter letter from top, pose arrived
  - c2: pose Akello read
  - c3: pose Etop read
  - c4: pose Akello happy
  - c5: fx joyful chime
- 문장 (Int1):
  1. "One sunny morning, a letter came from Kampala." — c1, k1
  2. "Akello read it under the mango tree with Etop." — c2, c3
  3. "Her cousin wrote, 'I love you and will visit soon.'" — c2, c3
- Starter 연결: 1→c1, c2 · 2→c2
- Easy 연결: 1→c1, c2, k1 · 2→c2, c3 · 3→c2, c3
- Int2 연결: 1→c1, c2, k1 · 2→c2, c3 · 3→c2, c3 · 4→c4, c5, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello receive a reply from her cousin?' · 선택지: Yes, No · 정답: Yes · 힌트: She posted the letter at the post office in Soroti.
- i2: tap, after s4 — 'Tap the stamp to see it used.' · 대상: stamp · 반응: used react
- i3: tap, after s6 — 'Tap the letter to read it again.' · 대상: letter · 반응: arrived react
- i4: quiz, after s5 — 'Where did Akello post her letter?' · 선택지: At the market, At the post office, Under the mango tree · 정답: At the post office · 힌트: She went to Soroti on market day.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 우표 찍는 소리, s5 양철 지붕에 빗소리, s6 기쁜 종소리

## 일러스트 명세
- 배경 (4장): bg-01 mango tree at home; bg-02 inside home; bg-03 dusty road to market; bg-04 post office interior
- 인물 포즈: Akello idle, think, write, ride, post, wait, read, happy; Apio idle, give, ride; Etop watch, read; Jajja speak; Simba wag-tail, sleep; Nono wait; Opolot wave; Auma wave
- 핵심 사물: letter posted
- 총 파일 수: 24개 (상한 24개)