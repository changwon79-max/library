# baby-moses — Baby Moses — 연출 가이드

*교훈: God protects his people. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- mother — 외형: 긴 머리의 어머니, 붉은 옷 · 포즈: idle, sad, smile, hold-baby
- miriam — 외형: 갈색 머리의 소녀 · 포즈: idle, watch, smile, walk
- princess — 외형: 긴 드레스의 공주 · 포즈: idle, smile, point
- baby — 외형: 포대기에 싸인 아기 · 포즈: sleep
- pharaoh — 외형: 왕관을 쓴 바로 왕 · 포즈: idle, point

## 사물 시트
- basket — 상태: floating → opened
- reeds — 상태: tall
- light — 상태: glow

## s1 — A baby is born
- 배경: bg-01
- 등장: mother hold-baby [0.45, 0.75]; baby sleep [0.55, 0.65]; pharaoh point [0.8, 0.75]
- 카메라: k1 zoom-in mother 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose pharaoh point
  - c2: pose mother hold-baby
  - c3: idle baby sleep
- 문장 (Int1):
  1. "Pharaoh was cruel to God's people in Egypt." — c1
  2. "A Hebrew mother had a beautiful baby boy." — c2, c3
  3. "She hid him at home for three months." — c2
- Starter 연결: 1→c2, c3 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2

## s2 — A basket on the river
- 배경: bg-02
- 등장: mother sad [0.35, 0.75]; basket floating [0.55, 0.72]; reeds tall [0.7, 0.7]; miriam watch [0.85, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose mother sad
  - c2: move basket to [0.6, 0.72]
  - c3: pose miriam watch
  - c4: emphasise reeds tall
- 문장 (Int1):
  1. "When he grew bigger, she made a basket." — c1
  2. "She sealed it well so water stayed out." — c2
  3. "She placed it among the reeds by the river." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c4

## s3 — The princess finds him
- 배경: bg-03
- 등장: princess idle [0.4, 0.75]; basket floating [0.6, 0.72]; miriam watch [0.85, 0.75]; baby sleep [0.12, 0.75]; pharaoh idle [0.5, 0.75]
- 카메라: k1 zoom-in basket 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter princess from left, pose idle
  - c2: pose basket opened
  - c3: fx baby crying softly
  - c4: pose miriam watch
  - c5: enter baby from left, pose sleep
  - c6: enter pharaoh from right, pose idle
- 문장 (Int1):
  1. "His sister Miriam watched from far away." — c4
  2. "Pharaoh's daughter came to wash in the river." — c1, c6
  3. "She saw the basket and heard the baby crying." — c2, c3, c5
- Starter 연결: 1→c1, c2 · 2→c3, c5
- Easy 연결: 1→c1, c6 · 2→c2, c3
- Int2 연결: 1→c4 · 2→c1, c6 · 3→c2, c3, c5

## s4 — Miriam helps
- 배경: bg-03
- 등장: princess smile [0.4, 0.75]; miriam walk [0.6, 0.75]; mother idle [0.8, 0.75]; baby sleep [0.12, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose princess smile
  - c2: move miriam to [0.7, 0.75], pose walk
  - c3: enter mother from right, pose idle
  - c4: enter baby from left, pose sleep
- 문장 (Int1):
  1. "The princess felt sorry for the little baby." — c1, c4
  2. "Miriam asked, 'Shall I find a nurse for him?'" — c2
  3. "She brought the baby's own mother to the princess." — c3
- Starter 연결: 1→c3, c4 · 2→c1
- Easy 연결: 1→c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s5 — Safe at home
- 배경: bg-05
- 등장: mother hold-baby [0.45, 0.75]; baby sleep [0.55, 0.65]; princess point [0.75, 0.75]; light glow [0.12, 0.8]
- 카메라: k1 zoom-in baby 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose princess point
  - c2: pose mother hold-baby
  - c3: idle baby sleep
  - c4: fx gentle lullaby
  - c5: enter light from fade
- 문장 (Int1):
  1. "'Take this baby and care for him,' said the princess." — c1
  2. "So Moses' mother cared for him safely at home." — c2, c3
  3. "God's light was protecting his people in a wonderful way." — c4, c5
- Starter 연결: 1→c2, c3 · 2→c4
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s6 — Named Moses
- 배경: bg-04
- 등장: princess smile [0.45, 0.75]; mother smile [0.65, 0.75]; baby sleep [0.55, 0.65]; light glow [0.8, 0.35]
- 카메라: k1 zoom-out princess 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose princess smile
  - c2: pose mother smile
  - c3: emphasise light glow
- 문장 (Int1):
  1. "When Moses grew older, he went to the princess." — c1
  2. "She named him Moses, because she drew him out." — c1
  3. "God had a great plan for Moses." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the basket.' · 대상: basket · 반응: floating react
- i2: predict, after s3 — 'Will the princess help the baby?' · 선택지: Yes, she will / No, she will not · 정답: Yes, she will · 힌트: She feels sorry for him.
- i3: tap, after s5 — 'Tap the baby.' · 대상: baby · 반응: sleep react
- i4: quiz, after s6 — 'Who cared for baby Moses?' · 선택지: His own mother / The princess · 정답: His own mother · 힌트: Miriam fetched her.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 아기 울음소리, s5 자장가

## 일러스트 명세
- 배경 (5장): bg-01 히브리인 집; bg-02 강가 갈대; bg-03 강가 돌계단; bg-04 궁전 강가; bg-05 어머니 집 안
- 인물 포즈: mother idle, sad, smile, hold-baby; miriam idle, watch, smile, walk; princess idle, smile, point; baby sleep; pharaoh idle, point
- 핵심 사물: basket floating; basket opened; reeds tall; light glow
- 총 파일 수: 23개 (상한 24개)
