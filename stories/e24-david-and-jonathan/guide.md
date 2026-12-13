# david-and-jonathan — David and Jonathan — 연출 가이드

*교훈: True friends love and protect each other. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- david — 외형: 붉은 볼의 어린 목동 소년 · 포즈: idle, smile, hide, sad
- jonathan — 외형: 왕자 옷을 입은 젊은 남자 · 포즈: idle, smile, shoot, sad
- saul — 외형: 왕관 쓴 사울 왕 · 포즈: idle, angry

## 사물 시트
- robe — 상태: worn → given
- bow — 상태: held → shooting
- arrow — 상태: flying → landed

## s1 — Best friends
- 배경: bg-01
- 등장: david smile [0.4, 0.75]; jonathan smile [0.6, 0.75]
- 카메라: k1 zoom-in david 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter david from left, pose smile
  - c2: enter jonathan from right, pose smile
  - c3: fx birds singing softly
  - c4: react david
- 문장 (Int1):
  1. "After the giant fell, David met Prince Jonathan." — c1, k1
  2. "They became the best of friends at once." — c2
  3. "Jonathan loved David like his own brother." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s2 — Jonathan gives his robe
- 배경: bg-01
- 등장: jonathan idle [0.55, 0.75]; david idle [0.4, 0.75]; robe given [0.48, 0.6]; bow held [0.88, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jonathan idle
  - c2: emphasise robe given
  - c3: pose david smile
  - c4: enter bow from fade
- 문장 (Int1):
  1. "Jonathan took off his royal robe for David." — c1
  2. "He gave David his sword, bow and belt." — c2, c4, k1
  3. "It was a gift of true friendship." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c3

## s3 — Saul is jealous
- 배경: bg-03
- 등장: saul angry [0.55, 0.75]; jonathan idle [0.3, 0.75]; david idle [0.88, 0.75]
- 카메라: k1 zoom-out saul 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose saul angry
  - c2: idle jonathan idle
  - c3: fx quiet, tense room
  - c4: enter david from right, pose idle
- 문장 (Int1):
  1. "King Saul grew jealous because people praised David." — c1, c4
  2. "His heart turned against his faithful helper." — c2
  3. "Jonathan warned David to hide and stay safe." — c3, k1
- Starter 연결: 1→c1 · 2→c2, c4, k1
- Easy 연결: 1→c1, c4 · 2→c3, k1
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, k1

## s4 — The arrow plan
- 배경: bg-04
- 등장: jonathan idle [0.4, 0.75]; david idle [0.6, 0.75]; bow held [0.35, 0.6]; arrow flying [0.88, 0.8]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: enter jonathan from left, pose idle
  - c2: enter david from right, pose idle
  - c3: emphasise bow held
  - c4: enter arrow from fade
  - c5: react jonathan
- 문장 (Int1):
  1. "Jonathan made a clever plan to keep David safe." — c1, k1
  2. "'I will shoot three arrows in the field,' he said." — c2, c4
  3. "'If they land far away, you must run.'" — c3, c5
- Starter 연결: 1→c1, k1 · 2→c2, c4, c5
- Easy 연결: 1→c1, k1 · 2→c3, c4, c5
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3, c5

## s5 — Arrows fly far
- 배경: bg-05
- 등장: jonathan shoot [0.3, 0.75]; arrow landed [0.75, 0.8]; david hide [0.6, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose jonathan shoot
  - c2: enter arrow from left
  - c3: idle david hide
- 문장 (Int1):
  1. "Next day Jonathan shot arrows in the field." — c1
  2. "'The arrows are beyond you!' he called loudly." — c2
  3. "David understood: he had to run away." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — A promise between friends
- 배경: bg-04
- 등장: david sad [0.42, 0.75]; jonathan sad [0.58, 0.75]
- 카메라: k1 zoom-in jonathan 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter david from right, pose sad
  - c2: pose jonathan sad
  - c3: fx soft evening wind
- 문장 (Int1):
  1. "David came out, and the friends hugged and wept." — c1
  2. "'Go in peace,' Jonathan said to David." — c2
  3. "They promised to care for each other's families." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Jonathan.' · 대상: jonathan · 반응: smile react
- i2: predict, after s3 — 'How will Jonathan warn David?' · 선택지: with arrows / with a letter · 정답: with arrows · 힌트: Jonathan has a bow.
- i3: tap, after s5 — 'Tap the arrow.' · 대상: arrow · 반응: landed react
- i4: quiz, after s6 — 'What did Jonathan give David?' · 선택지: his robe / his crown · 정답: his robe · 힌트: Think about the garden.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 새소리, s5 화살 날아가는 소리

## 일러스트 명세
- 배경 (4장): bg-01 왕궁 정원; bg-03 왕궁 대청; bg-04 마을 밖 들판; bg-05 큰 돌이 있는 들판
- 인물 포즈: david idle, smile, hide, sad; jonathan idle, smile, shoot, sad; saul idle, angry
- 핵심 사물: robe worn; robe given; bow held; bow shooting; arrow flying; arrow landed
- 총 파일 수: 20개 (상한 24개)
