# cain-and-abel — Cain and Abel — 연출 가이드

*교훈: Jealousy hurts others; God sees our hearts. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- cain — 외형: 검은 머리의 형, 갈색 옷 · 포즈: idle, angry, sad, walk
- abel — 외형: 갈색 머리의 동생, 밝은 옷 · 포즈: idle, smile, kneel
- sheep — 외형: 흰 양 · 포즈: idle, graze

## 사물 시트
- altar — 상태: stones → burning
- light — 상태: glow

## s1 — Two brothers
- 배경: bg-01
- 등장: cain idle [0.35, 0.75]; abel idle [0.65, 0.75]; sheep graze [0.8, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter cain from left, pose idle
  - c2: enter abel from right, pose idle
  - c3: idle sheep graze
- 문장 (Int1):
  1. "Adam and Eve had two sons, Cain and Abel." — c1, c2
  2. "Cain worked the ground and grew good fruit." — c1
  3. "Abel kept sheep and loved the quiet hills." — c2, c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c1, c2

## s2 — Gifts to God
- 배경: bg-02
- 등장: abel kneel [0.4, 0.75]; cain idle [0.65, 0.75]; altar stones [0.5, 0.7]
- 카메라: k1 zoom-in altar 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose abel kneel
  - c2: pose altar burning
  - c3: pose cain angry
  - c4: fx soft wind
- 문장 (Int1):
  1. "One day both brothers brought gifts to God's altar." — c1, c2
  2. "Abel brought the best lamb from his flock." — c1
  3. "God was pleased with Abel, and Cain grew angry." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c2 · 2→c1 · 3→c3

## s3 — God warns Cain
- 배경: bg-03
- 등장: cain angry [0.45, 0.75]; light glow [0.65, 0.35]
- 카메라: k1 zoom-in cain 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from fade
  - c2: emphasise light glow
  - c3: pose cain angry
  - c4: fx gentle voice in the quiet
- 문장 (Int1):
  1. "God spoke to Cain in a gentle voice." — c1
  2. "'If you do right, you will be happy,' God said." — c2
  3. "But jealousy filled Cain's heart like a dark cloud." — c3
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3

## s4 — In the field
- 배경: bg-04
- 등장: cain walk [0.4, 0.75]; abel idle [0.65, 0.75]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move cain to [0.5, 0.75], pose walk
  - c2: pose abel idle
  - c3: fx long silence
  - c4: exit cain to right
- 문장 (Int1):
  1. "Cain said, 'Abel, come with me to the field.'" — c1, c2
  2. "Far from home, Cain hurt his brother badly." — c3
  3. "Abel died, and the field was very quiet." — c3, c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s5 — God asks Cain
- 배경: bg-05
- 등장: cain sad [0.45, 0.75]; light glow [0.65, 0.35]; abel idle [0.12, 0.75]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from fade
  - c2: emphasise light glow
  - c3: pose cain sad
  - c4: enter abel from left, pose idle
- 문장 (Int1):
  1. "God's light came, and God asked, 'Where is Abel?'" — c1, c2, c4
  2. "Cain said he did not know where Abel was." — c3
  3. "But God knew everything Cain had done." — c2
- Starter 연결: 1→c1, c2, c4 · 2→c3
- Easy 연결: 1→c1, c2, c4 · 2→c3
- Int2 연결: 1→c1, c2, c4 · 2→c3 · 3→c2

## s6 — God protects Cain
- 배경: bg-06
- 등장: cain walk [0.4, 0.75]; light glow [0.65, 0.35]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose cain sad
  - c2: emphasise light glow
  - c3: move cain to [0.8, 0.75], pose walk
- 문장 (Int1):
  1. "Cain cried, 'Everyone will hurt me now.'" — c1
  2. "God promised, 'I will protect you, Cain.'" — c2
  3. "So Cain travelled far away, watched over by God." — c3, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the sheep.' · 대상: sheep · 반응: graze react
- i2: predict, after s2 — 'Will Cain listen to God?' · 선택지: Yes, he will / No, he will not · 정답: No, he will not · 힌트: Cain is very angry.
- i3: tap, after s5 — 'Tap the light.' · 대상: light · 반응: glow react
- i4: quiz, after s6 — 'What did God promise Cain?' · 선택지: To protect him / To give him sheep · 정답: To protect him · 힌트: God put a sign on Cain.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 부드러운 바람 소리, s4 긴 침묵

## 일러스트 명세
- 배경 (6장): bg-01 밭과 양 언덕; bg-02 제단이 있는 빈터; bg-03 밭길; bg-04 저녁의 빈 들판; bg-05 먼 땅으로 가는 길; bg-06 먼 땅의 언덕
- 인물 포즈: cain idle, angry, sad, walk; abel idle, smile, kneel; sheep idle, graze
- 핵심 사물: altar stones; altar burning; light glow
- 총 파일 수: 18개 (상한 24개)
