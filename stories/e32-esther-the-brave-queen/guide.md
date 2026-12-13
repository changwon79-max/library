# esther-the-brave-queen — Esther the Brave Queen — 연출 가이드

*교훈: Be brave to help others. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- esther — 외형: 긴 검은 머리, 왕후의 옷 · 포즈: idle, pray, brave, smile
- king — 외형: 왕관과 화려한 옷을 입은 왕 · 포즈: idle, smile, angry
- mordecai — 외형: 회색 수염의 노인 · 포즈: idle, smile
- haman — 외형: 높은 모자와 화려한 옷을 입은 남자 · 포즈: idle, angry, plead

## 사물 시트
- sceptre — 상태: held → pointed
- scroll — 상태: rolled

## s1 — Esther becomes queen
- 배경: bg-01
- 등장: esther idle [0.4, 0.75]; king idle [0.65, 0.75]
- 카메라: k1 zoom-in esther 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter esther from left, pose idle
  - c2: enter king from right, pose idle
  - c3: pose esther smile
  - c4: pose king smile
- 문장 (Int1):
  1. "Esther was a young woman who loved God." — c1
  2. "She lived in the king's palace in a far land." — c1, k1
  3. "The king chose Esther to be his queen." — c2, c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c4

## s2 — Haman's bad plan
- 배경: bg-02
- 등장: haman idle [0.35, 0.75]; mordecai idle [0.65, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter haman from left, pose idle
  - c2: enter mordecai from right, pose idle
  - c3: pose haman angry
  - c4: fx angry muttering
- 문장 (Int1):
  1. "Haman was a proud man in the palace." — c1
  2. "He was angry because Mordecai would not bow to him." — c2, c3, k1
  3. "So he made a bad plan against God's people." — c3, c4
- Starter 연결: 1→c3, k1 · 2→c3, c4
- Easy 연결: 1→c2, c3, k1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c3, c4

## s3 — Esther prays
- 배경: bg-03
- 등장: esther pray [0.5, 0.75]; scroll rolled [0.3, 0.6]; mordecai idle [0.88, 0.75]
- 카메라: k1 zoom-out esther 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter scroll from left
  - c2: pose esther idle
  - c3: pose esther pray
  - c4: fx quiet prayer
  - c5: enter mordecai from right, pose idle
- 문장 (Int1):
  1. "Mordecai sent Esther a message about the plan." — c1, c2, c5
  2. "'You must help your people,' he said." — c1
  3. "Esther prayed to God for three days." — c3, c4, k1
- Starter 연결: 1→c1, c5 · 2→c3, c4, k1
- Easy 연결: 1→c1, c2, c5 · 2→c3, c4, k1
- Int2 연결: 1→c1, c2, c5 · 2→c1 · 3→c3, c4, k1

## s4 — Esther goes to the king
- 배경: bg-04
- 등장: esther brave [0.35, 0.75]; king idle [0.65, 0.75]; sceptre held [0.58, 0.6]
- 카메라: k1 zoom-in esther 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter esther from left, pose brave
  - c2: pose king smile
  - c3: emphasise sceptre pointed
- 문장 (Int1):
  1. "Then Esther put on her queen's clothes." — c1
  2. "She walked bravely to see the king." — c1, k1
  3. "The king smiled and held out his golden sceptre." — c2, c3
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s5 — The dinner with the king
- 배경: bg-05
- 등장: esther idle [0.4, 0.75]; king idle [0.6, 0.75]; haman idle [0.8, 0.75]
- 카메라: k1 zoom-in esther 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose esther brave
  - c2: pose king angry
  - c3: pose haman plead
  - c4: fx surprised gasps
- 문장 (Int1):
  1. "Esther invited the king and Haman to dinner." — c1, k1
  2. "At dinner, she told the king Haman's plan." — c1
  3. "The king was angry, and Haman's plan was stopped." — c2, c3, c4
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3, c4

## s6 — God's people are safe
- 배경: bg-06
- 등장: esther smile [0.35, 0.75]; mordecai smile [0.55, 0.75]; king smile [0.75, 0.75]; haman idle [0.12, 0.75]
- 카메라: k1 zoom-out esther 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose esther smile
  - c2: pose mordecai smile
  - c3: fx joyful music and cheering
  - c4: enter haman from left, pose idle
- 문장 (Int1):
  1. "God's people were safe, and they were full of joy." — c3, k1
  2. "Mordecai was honoured by the king." — c2
  3. "Esther was brave, and God helped his people." — c1
- Starter 연결: 1→c3 · 2→c1, c3
- Easy 연결: 1→c3, k1 · 2→c1, c3
- Int2 연결: 1→c3, k1 · 2→c2, c4 · 3→c1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Queen Esther.' · 대상: esther · 반응: smile react
- i2: predict, after s3 — 'What will Esther do?' · 선택지: go to the king bravely / hide in her room · 정답: go to the king bravely · 힌트: Esther prayed to God for help.
- i3: tap, after s4 — 'Tap the golden sceptre.' · 대상: sceptre · 반응: pointed react
- i4: quiz, after s6 — 'Who made a bad plan?' · 선택지: Haman / Mordecai · 정답: Haman · 힌트: He was angry and proud.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 조용한 기도 소리, s6 기쁜 음악

## 일러스트 명세
- 배경 (6장): bg-01 궁전 안 화려한 방; bg-02 궁전 문 앞 거리; bg-03 왕후의 방; bg-04 왕의 방; bg-05 잔치 방; bg-06 궁전 앞 광장
- 인물 포즈: esther idle, pray, brave, smile; king idle, smile, angry; mordecai idle, smile; haman idle, angry, plead
- 핵심 사물: sceptre held; sceptre pointed; scroll rolled
- 총 파일 수: 21개 (상한 24개)
