# solomon-asks-for-wisdom — Solomon Asks for Wisdom — 연출 가이드

*교훈: Ask God for wisdom. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- solomon — 외형: 왕관 쓴 젊은 솔로몬 왕 · 포즈: idle, pray, smile, listen
- mother-one — 외형: 아기를 안은 어머니 · 포즈: idle, cry, hold-baby
- mother-two — 외형: 빈손의 다른 어머니 · 포즈: idle, argue
- baby — 외형: 작은 아기 · 포즈: sleep, smile

## 사물 시트
- light — 상태: glow
- crown — 상태: worn

## s1 — A young king
- 배경: bg-01
- 등장: solomon idle [0.5, 0.75]; crown worn [0.5, 0.45]
- 카메라: k1 zoom-in solomon 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter solomon from left, pose idle
  - c2: emphasise crown worn
  - c3: fx soft palace music
  - c4: react solomon
- 문장 (Int1):
  1. "Solomon became king of Israel after David." — c1, k1
  2. "He was young, but he loved God." — c2
  3. "He wanted to lead God's people well." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s2 — God speaks in a dream
- 배경: bg-02
- 등장: solomon pray [0.45, 0.75]; light glow [0.65, 0.35]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose solomon pray
  - c2: enter light from fade
  - c3: emphasise light glow
- 문장 (Int1):
  1. "One night God appeared to Solomon in a dream." — c1
  2. "'Ask me for whatever you want,' God said kindly." — c2
  3. "Solomon thought carefully before he answered God." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Solomon asks for wisdom
- 배경: bg-02
- 등장: solomon pray [0.45, 0.75]; light glow [0.65, 0.35]
- 카메라: k1 zoom-out solomon 1.3x → 1.0x 2000ms
- 연출:
  - c1: idle solomon pray
  - c2: emphasise light glow
  - c3: fx gentle night sounds
- 문장 (Int1):
  1. "'Give me a wise heart to judge your people,' Solomon asked." — c1
  2. "He did not ask for riches or long life." — c2
  3. "God was very pleased with his answer." — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Two mothers come
- 배경: bg-04
- 등장: solomon listen [0.3, 0.75]; mother-one hold-baby [0.55, 0.75]; mother-two argue [0.75, 0.75]; baby sleep [0.55, 0.6]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose solomon listen
  - c2: enter mother-one from right, pose hold-baby
  - c3: pose mother-two argue
- 문장 (Int1):
  1. "One day two mothers came before King Solomon." — c1, k1
  2. "Each woman said, 'The living baby is mine.'" — c2
  3. "Solomon listened carefully to both of them." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — A wise test
- 배경: bg-04
- 등장: solomon idle [0.3, 0.75]; mother-one cry [0.55, 0.75]; mother-two idle [0.75, 0.75]; baby sleep [0.12, 0.75]
- 카메라: k1 zoom-in mother-one 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose solomon idle
  - c2: pose mother-one cry
  - c3: idle mother-two idle
  - c4: enter baby from left, pose sleep
- 문장 (Int1):
  1. "Solomon said, 'We will share the baby between you.'" — c1, c4
  2. "One mother cried, 'No! Give her the baby alive.'" — c2
  3. "The other mother did not care at all." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3

## s6 — The true mother
- 배경: bg-04
- 등장: solomon smile [0.3, 0.75]; mother-one hold-baby [0.55, 0.75]; baby smile [0.55, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose solomon smile
  - c2: pose mother-one hold-baby
  - c3: pose baby smile
- 문장 (Int1):
  1. "'Give the baby to the first mother,' Solomon said." — c1
  2. "'She is his true mother, because she loves him.'" — c2, k1
  3. "All Israel heard and respected the king." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Solomon.' · 대상: solomon · 반응: idle react
- i2: predict, after s2 — 'What will Solomon ask for?' · 선택지: riches / wisdom · 정답: wisdom · 힌트: He loves God's people.
- i3: tap, after s4 — 'Tap the baby.' · 대상: baby · 반응: smile react
- i4: quiz, after s6 — 'Who was the true mother?' · 선택지: the loving mother / the cold mother · 정답: the loving mother · 힌트: She cried out.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 궁전 음악, s4 아기 소리

## 일러스트 명세
- 배경 (3장): bg-01 예루살렘 왕궁; bg-02 밤의 조용한 예배 장소; bg-04 왕의 재판 대청
- 인물 포즈: solomon idle, pray, smile, listen; mother-one idle, cry, hold-baby; mother-two idle, argue; baby sleep, smile
- 핵심 사물: light glow; crown worn
- 총 파일 수: 16개 (상한 24개)
