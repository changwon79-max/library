# hospital-visit — The Hospital Visit — 연출 가이드

*교훈: Clean hands keep us healthy. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, touch-forehead, hold-bag, wash-hands, happy, sit-behind
- Etop — 외형: 아픈 어린 소년 · 포즈: sick, sleep, swallow-medicine, run
- Apio — 외형: 어머니 · 포즈: idle, hold-etop, wrap-etop
- Simba — 외형: 개 · 포즈: chase
- nurse — 외형: 간호사 · 포즈: examine, give-medicine, show-wash

## 사물 시트
- medicine — 상태: in-bottle → given → swallowed
- boda-boda — 상태: stopped → moving → arrived
- cloth-bag — 상태: held → carried
- hands — 상태: dirty → soapy → clean

## s1 — Etop falls ill
- 배경: bg-01
- 등장: Etop sick [0.5, 0.6]; Akello idle [0.3, 0.6]
- 카메라: k1 zoom-in Etop 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Etop from fade, pose sick
  - c3: enter Akello from left, pose idle
  - c4: pose Akello touch-forehead
  - c5: enter Apio from right, pose idle
- 문장 (Int1):
  1. "One rainy morning, Etop woke up feeling unwell." — c1
  2. "'My head hurts,' Etop said weakly." — c1
  3. "Akello touched Etop's forehead and it was very hot." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c1 · 3→c3, c4, c5

## s2 — Journey to the health centre
- 배경: bg-02
- 등장: Apio wrap-etop [0.4, 0.7]; Etop sleep [0.4, 0.65]; Akello hold-bag [0.6, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Apio from left, pose wrap-etop
  - c2: enter Etop from fade, pose sleep
  - c3: enter Akello from right, pose hold-bag
  - c4: pose Apio idle
- 문장 (Int1):
  1. "Apio decided to take Etop to the health centre." — c1, c2, k1
  2. "'Akello, come with us,' Apio said." — c3, c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4

## s3 — Riding the boda boda
- 배경: bg-02
- 등장: Apio hold-etop [0.3, 0.7]; Akello sit-behind [0.5, 0.65]; Etop sleep [0.3, 0.65]
- 카메라: k1 pan right 0.4; k2 zoom-in Apio 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter boda-boda from left, pose stopped
  - c3: move Apio to [0.3, 0.7], pose hold-etop
  - c4: move Akello to [0.5, 0.65], pose sit-behind
  - c5: move boda-boda to [0.8, 0.7], pose moving
  - c6: pose Etop sleep
- 문장 (Int1):
  1. "A boda boda stopped outside their mud-brick house." — c1, k1
  2. "Apio held Etop and Akello sat behind." — c3, c4, k2
  3. "They travelled fast along the dusty road to Soroti." — c5, c6, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c3, c4
## s4 — Nurse examines Etop
- 배경: bg-04
- 등장: nurse examine [0.3, 0.5]; Etop sick [0.5, 0.6]; Apio hold-etop [0.7, 0.5]; Akello idle [0.8, 0.5]
- 카메라: k1 zoom-in nurse 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose nurse examine
  - c2: pose nurse give-medicine
  - c3: pose Etop swallow-medicine
- 문장 (Int1):
  1. "At the health centre, a kind nurse examined Etop." — c1, k1
  2. "'It is a fever,' the nurse said gently." — c1
  3. "The nurse gave Etop sweet medicine." — c2, c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s5 — Handwashing lesson
- 배경: bg-04
- 등장: nurse show-wash [0.3, 0.5]; Akello wash-hands [0.5, 0.6]; Apio idle [0.7, 0.5]; Etop sleep [0.8, 0.4]
- 카메라: k1 focus hands 1.2x 1500ms
- 연출:
  - c1: pose nurse show-wash
  - c2: pose Akello wash-hands
  - c3: emphasise hands soapy
  - c4: emphasise hands clean
  - c6: pose Akello happy
- 문장 (Int1):
  1. "The nurse showed Akello how to wash her hands with soap and water." — c1, c2, k1
  2. "'Germs on dirty hands can make us sick,' the nurse explained." — c1
  3. "Akello practised until her hands were clean." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c1 · 3→c1, c2
- Int2 연결: 1→c1 · 2→c1 · 3→c1, c2, k1 · 4→c2, c3, c4

## s6 — Recovery at home
- 배경: bg-01
- 등장: Etop run [0.3, 0.6]; Akello wash-hands [0.5, 0.6]; Apio idle [0.7, 0.5]; Simba chase [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: pose Etop run
  - c3: pose Akello wash-hands
  - c4: pose Akello happy
- 문장 (Int1):
  1. "Back at home, Etop grew strong again in a few days." — c1
  2. "Akello washed her hands with soap every day." — c3, c4
  3. "'Clean hands keep us healthy,' Akello told Etop happily." — c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c3, c4 · 3→c4
- Int2 연결: 1→c1 · 2→c3, c4 · 3→c4
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the nurse give Etop medicine to help his fever?' · 선택지: Yes, No · 정답: Yes · 힌트: The nurse has sweet medicine for fever.
- i2: quiz, after s5 — 'What must Akello do to keep germs away?' · 선택지: Wash hands with soap, Eat mangoes, Ride boda boda · 정답: Wash hands with soap · 힌트: The nurse showed her at the tap.
- i3: tap, after s4 — 'Tap Etop to see him take medicine.' · 대상: Etop · 반응: swallow-medicine react
- i4: tap, after s6 — 'Tap Akello to hear her lesson.' · 대상: Akello · 반응: happy react
- i5: tap, after s6 — 'Tap Simba to see him chase.' · 대상: Simba · 반응: chase react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 느린 목소리
- 효과음: s3 모터바이크 소리, s4 약 삼키는 소리, s5 물 흐르는 소리, s6 기쁜 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 home interior; bg-02 dusty road; bg-04 health centre
- 인물 포즈: Akello idle, touch-forehead, hold-bag, wash-hands, happy, sit-behind; Etop sick, sleep, swallow-medicine, run; Apio idle, hold-etop, wrap-etop; Simba chase; nurse examine, give-medicine, show-wash
- 핵심 사물: boda-boda stopped; boda-boda moving; hands soapy; hands clean
- 총 파일 수: 24개 (상한 24개)