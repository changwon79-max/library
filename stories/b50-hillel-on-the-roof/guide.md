# hillel-on-the-roof — Hillel on the Roof — 연출 가이드

*교훈: A love of learning never gives up. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Hillel — 외형: young man in simple worn clothes · 포즈: idle, work, climb, lie-listen, cold-still, warm, teach
- guard — 외형: sturdy man in gatekeeper robe · 포즈: idle, block
- teachers — 외형: two elder scholars in traditional robes · 포즈: teach, look-up, concerned, welcome

## 사물 시트
- 없음

## s1 — Hillel works and enters
- 배경: bg-01
- 등장: Hillel work [0.3, 0.7]; guard idle [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Hillel from left, pose work
  - c2: enter guard from right, pose idle
  - c3: pose Hillel idle
  - c4: move Hillel to [0.6, 0.6], pose idle
- 문장 (Int1):
  1. "Long ago, a poor young man named Hillel worked hard each day." — c1, k1
  2. "He spent half his pay to enter the study house and learn Torah." — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c1 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c3, c4

## s2 — Guard blocks Hillel
- 배경: bg-01
- 등장: Hillel idle [0.3, 0.7]; guard block [0.7, 0.7]
- 카메라: k1 zoom-in guard 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Hillel idle
  - c2: pose guard block
  - c3: emphasise Hillel cold-still
  - c4: fx cold wind sound
- 문장 (Int1):
  1. "One cold day, Hillel found no work at all." — c1
  2. "With no money to pay, the guard would not let him in." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s3 — Hillel climbs roof and listens
- 배경: bg-02
- 등장: Hillel climb [0.3, 0.5]
- 카메라: k1 zoom-in Hillel 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Hillel from bottom, pose climb
  - c2: pose Hillel lie-listen
  - c3: fx muffled teaching sound
- 문장 (Int1):
  1. "At last Hillel climbed up on the roof of the study house." — c1, c2, k1
  2. "He lay by the skylight and listened to the Torah teaching." — c2, c3
- Starter 연결: 1→c1, c2 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2 · 3→c2, c3
- Int2 연결: 1→c1, c2, k1 · 2→c2, c3

## s4 — Rain soaks Hillel
- 배경: bg-02
- 등장: Hillel cold-still [0.3, 0.5]
- 카메라: k1 pan down 0.2
- 연출:
  - c1: fx heavy rain sound
  - c2: pose Hillel cold-still
  - c3: emphasise Hillel cold-still
  - c4: fx thunder sound
- 문장 (Int1):
  1. "As night fell, rain began to fall on the roof." — c1, k1
  2. "All night the rain fell, and soon it soaked Hillel." — c2
  3. "He grew cold and still, but he did not move." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s5 — Teachers find Hillel
- 배경: bg-03
- 등장: teachers look-up [0.5, 0.6]; Hillel cold-still [0.5, 0.2]
- 카메라: k1 focus teachers 1.2x 1200ms; k2 focus Hillel 1.3x 1500ms
- 연출:
  - c1: pose teachers look-up
  - c2: emphasise teachers concerned
  - c3: pose Hillel cold-still
- 문장 (Int1):
  1. "In the morning the teachers saw that the room was dark." — c1, k1
  2. "'Why is it so dark today?' asked the teachers." — c1, c2, k1
  3. "They looked up and saw Hillel, wet and still." — c3, k2
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1, k1 · 2→c3, k2
- Int2 연결: 1→c1, k1 · 2→c1, c2, k1 · 3→c3, k2

## s6 — Hillel warmed and welcomed
- 배경: bg-04
- 등장: Hillel warm [0.4, 0.7]; teachers welcome [0.6, 0.7]
- 카메라: k1 zoom-out teachers 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Hillel warm
  - c2: pose teachers welcome
  - c3: fx fire crackling sound
  - c4: pose Hillel teach
- 문장 (Int1):
  1. "Quickly they brought Hillel down and warmed him by the fire." — c1, c3
  2. "Then they welcomed him into the study house to learn with them." — c2
  3. "Hillel grew up to teach people to love learning." — c4
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c2 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Hillel stay on the roof through the night?' · 선택지: Yes, No · 정답: Yes · 힌트: He loves learning so much he will not leave.
- i2: quiz, after s5 — 'Why was the study house darker than usual?' · 선택지: The lamp went out, Hillel blocked the skylight, A cloud covered the sun · 정답: Hillel blocked the skylight · 힌트: The teachers looked up and saw him.
- i3: tap, after s2 — 'Tap Hillel to see him climb.' · 대상: Hillel · 반응: climb react
- i4: tap, after s4 — 'Tap the teachers to hear them teach.' · 대상: teachers · 반응: teach react
- i5: tap, after s6 — 'Tap Hillel to see him teach.' · 대상: Hillel · 반응: teach react

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s2 cold wind, s3 muffled teaching, s4 heavy rain and thunder, s6 fire crackling

## 일러스트 명세
- 배경 (4장): bg-01 Jerusalem street near study house entrance; bg-02 roof of study house with skylight; bg-03 study house interior main room; bg-04 study house interior with fire
- 인물 포즈: Hillel idle, work, climb, lie-listen, cold-still, warm, teach; guard idle, block; teachers teach, look-up, concerned, welcome
- 핵심 사물: 없음
- 총 파일 수: 17개 (상한 24개)
