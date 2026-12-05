# town-visit — The Town Visit — 연출 가이드

*교훈: If you are lost, ask a trusted adult. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 작은 소녀, 천 가방을 멘 모습 · 포즈: idle, walk, scared, hug, polite, happy
- Apio — 외형: 어머니, 토마토와 양파 바구니를 든 모습 · 포즈: idle, sell, call, hug, walk
- Jajja — 외형: 할머니, 저녁 시간에 조언을 주는 모습 · 포즈: idle, advise
- Madam Rose — 외형: 선생님, 예절을 가르치는 모습 · 포즈: idle
- Policeman — 외형: 경찰관, 시장 게이트 근처에 선 모습 · 포즈: idle, smile, hold-hand
- Crowd — 외형: 시장에 모인 사람들 · 포즈: busy, cheer

## 사물 시트
- 없음

## s1 — The boda boda ride
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Apio idle [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Apio from left, pose idle
  - c3: move Akello to [0.4, 0.7], pose walk
  - c4: move Apio to [0.6, 0.7], pose walk
  - c5: pose Akello idle
  - c6: pose Apio call
- 문장 (Int1):
  1. "It was market day in the dry season." — c1, c2
  2. "Akello and Apio climbed onto a boda boda and rode to Soroti town." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c3 · 2→c5 · 3→c6

## s2 — At the market stall
- 배경: bg-02
- 등장: Apio sell [0.5, 0.7]; Akello idle [0.3, 0.7]; Crowd busy [0.7, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Apio from left, pose sell
  - c2: enter Akello from right, pose idle
  - c3: enter Crowd from top, pose busy
  - c4: pose Apio sell
  - c5: pose Akello idle
  - c6: pose Apio call
- 문장 (Int1):
  1. "The market in Soroti town was very busy." — c3, k1
  2. "Apio sold red tomatoes and onions at her stall." — c1, c4
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c3, k1 · 2→c1, c4 · 3→c2
- Int2 연결: 1→c3, k1 · 2→c1, c4 · 3→c6

## s3 — Lost at mango stall
- 배경: bg-03
- 등장: Akello walk [0.3, 0.7]; Crowd busy [0.5, 0.5]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Crowd from right, pose busy
  - c3: move Akello to [0.6, 0.7], pose walk
  - c4: pose Akello idle
  - c5: pose Akello scared
  - c6: fx crowd noise
- 문장 (Int1):
  1. "Akello walked to a stall full of sweet mangoes." — c1, c3
  2. "When she turned round, she could not see Apio." — c4
  3. "The crowd was too big, and Akello felt alone." — c2, c5, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c3 · 2→c4, c5
- Int2 연결: 1→c1, c3 · 2→c4 · 3→c5, c6, k1

## s4 — Finding the policeman
- 배경: bg-04
- 등장: Akello scared [0.3, 0.7]; Policeman idle [0.7, 0.7]; Crowd busy [0.5, 0.5]; Jajja advise [0.2, 0.3]
- 카메라: k1 focus Policeman 1.2x 1200ms
- 연출:
  - c1: enter Akello from left, pose scared
  - c2: enter Policeman from right, pose idle
  - c3: enter Crowd from top, pose busy
  - c4: enter Jajja from fade, pose advise
  - c5: pose Akello scared
  - c6: emphasise Policeman idle
- 문장 (Int1):
  1. "Akello felt scared." — c1, c5
  2. "'If you are lost, ask a trusted adult,' Jajja always said." — c4
  3. "She saw a policeman standing near the gate." — c2, c6, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c5 · 2→c4 · 3→c2, c6
- Int2 연결: 1→c1, c5 · 2→c4 · 3→c2, c6, k1

## s5 — Asking for help
- 배경: bg-04
- 등장: Akello polite [0.3, 0.7]; Policeman smile [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello polite
  - c2: pose Policeman smile
  - c3: move Policeman to [0.5, 0.7], pose hold-hand
  - c4: move Akello to [0.5, 0.7], pose idle
- 문장 (Int1):
  1. "'Please, sir, I am lost,' said Akello politely." — c1
  2. "'Can you help me find my mum, Apio?'" — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c4

## s6 — Reunited
- 배경: bg-02
- 등장: Akello happy [0.4, 0.7]; Apio hug [0.6, 0.7]; Policeman hold-hand [0.5, 0.7]; Crowd cheer [0.5, 0.5]
- 카메라: k1 zoom-out Policeman 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Policeman from left, pose hold-hand
  - c2: enter Akello from left, pose idle
  - c3: enter Apio from right, pose hug
  - c4: enter Crowd from top, pose cheer
  - c5: move Akello to [0.5, 0.7], pose hug
  - c6: react Crowd cheer
  - c7: fx cheering sound
- 문장 (Int1):
  1. "The policeman took Akello's hand and walked with her." — c1, c2
  2. "Soon Apio saw them and ran to hug her daughter." — c3, c5
  3. "'Thank you, kind sir,' said Apio happily." — c3, c6, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c5 · 3→c6
- Int2 연결: 1→c1, c2 · 2→c3, c5 · 3→c3, c6 · 4→c7, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Who will help Akello?' · 선택지: Policeman, Jajja, Madam Rose · 정답: Policeman · 힌트: She spots a uniform near the gate.
- i2: tap, after s2 — 'Tap Apio to see her sell.' · 대상: Apio · 반응: sell react
- i3: tap, after s6 — 'Tap Akello to celebrate.' · 대상: Akello · 반응: idle react
- i4: quiz, after s5 — 'What is Jajja's advice?' · 선택지: Ask a trusted adult, Stay where you are, Call home · 정답: Ask a trusted adult · 힌트: Jajja said it in the market.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 boda boda engine sound, s2 market chatter, s3 crowd noise, s4 heartbeat sound, s6 happy reunion sound

## 일러스트 명세
- 배경 (4장): bg-01 dusty road to Soroti town; bg-02 Soroti market stall area; bg-03 mango stall in market; bg-04 market gate area
- 인물 포즈: Akello idle, walk, scared, hug, polite, happy; Apio idle, sell, call, hug, walk; Jajja idle, advise; Madam Rose idle; Policeman idle, smile, hold-hand; Crowd busy, cheer
- 핵심 사물: 없음
- 총 파일 수: 23개 (상한 24개)
