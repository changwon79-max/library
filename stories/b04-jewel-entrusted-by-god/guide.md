# jewel-entrusted-by-god — The Jewel Entrusted by God — 연출 가이드

*교훈: Be honest with what others entrust to you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷을 입은 남자 · 포즈: idle, worried, travelling, sigh, happy, hugging
- friend — 외형: 평범한 옷을 입은 남자 · 포즈: idle, smiling, promising, hiding, poor, returning, explaining

## 사물 시트
- jewel — 상태: with-man → entrusted → hidden → returned

## s1 — The man and his jewel
- 배경: bg-01
- 등장: man idle [0.3, 0.7]; jewel with-man [0.5, 0.5]
- 카메라: k1 zoom-in jewel 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: enter jewel from pop, pose with-man
  - c3: pose man worried
  - c4: move man to [0.7, 0.7], pose travelling
  - c5: pose man sigh
- 문장 (Int1):
  1. "Long ago, a man owned one beautiful jewel." — c1, c2
  2. "He had to go travelling for many years." — c3, c4
  3. "'I cannot keep it safe,' he said with a sigh." — c3, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c3, c5

## s2 — The friend agrees
- 배경: bg-02
- 등장: man travelling [0.2, 0.7]; friend idle [0.7, 0.7]; jewel with-man [0.3, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move man to [0.5, 0.7], pose travelling
  - c2: enter friend from right, pose idle
  - c3: pose man worried
  - c4: pose friend smiling
  - c5: react friend promising
  - c6: pose jewel entrusted
- 문장 (Int1):
  1. "He went to his best friend's little house." — c1, c2, k1
  2. "'Please keep my jewel safe for me,' he asked." — c3, c6
  3. "His friend smiled and held out his hand." — c4, c5
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c6
- Int2 연결: 1→c1, c2, k1 · 2→c3, c6 · 3→c4, c5

## s3 — The jewel is hidden
- 배경: bg-02
- 등장: friend promising [0.5, 0.7]; jewel entrusted [0.5, 0.5]
- 연출:
  - c1: pose friend promising
  - c2: move jewel to [0.3, 0.8], pose hidden
  - c3: fx soft click of a floorboard
- 문장 (Int1):
  1. "'I promise to guard it with my life,' said the friend." — c1
  2. "He hid the jewel in a secret place under the floor." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s4 — Years of poverty
- 배경: bg-02
- 등장: friend poor [0.5, 0.7]; jewel hidden [0.3, 0.8]
- 연출:
  - c1: pose friend poor
  - c2: emphasise jewel hidden
  - c3: pose friend promising
- 문장 (Int1):
  1. "Many years passed, but the friend stayed very poor." — c1
  2. "Sometimes he had no bread, but he never sold the jewel." — c1, c2
  3. "He remembered his promise every single day." — c3
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3 · 4→c3

## s5 — The man returns
- 배경: bg-02
- 등장: man happy [0.3, 0.7]; friend idle [0.7, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose happy
  - c2: pose man worried
  - c3: enter friend from right, pose idle
  - c4: move friend to [0.5, 0.7], pose returning
  - c5: exit friend to right
- 문장 (Int1):
  1. "At last the man came home from his long journey." — c1, k1
  2. "'Friend, may I have my jewel back?' he asked." — c2
  3. "The friend ran inside at once." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4, c5

## s6 — The jewel returned
- 배경: bg-02
- 등장: friend returning [0.5, 0.7]; man happy [0.3, 0.7]; jewel returned [0.5, 0.5]
- 연출:
  - c1: enter friend from right, pose returning
  - c2: pose jewel returned
  - c3: pose friend explaining
  - c4: pose man happy
  - c5: react man hugging
  - c6: fx warm chime
- 문장 (Int1):
  1. "He returned the jewel, still bright and whole." — c1, c2
  2. "'Even when I was hungry, I never sold it,' he said." — c3
  3. "'God trusted me with it, so I stayed honest and kept my promise.'" — c3, c4, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, c4 · 4→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the friend keep the jewel safe?' · 선택지: Yes, No · 정답: Yes · 힌트: He promised to guard it with his life.
- i2: tap, after s3 — 'Tap the friend to see him hide the jewel.' · 대상: friend · 반응: hiding react
- i3: tap, after s4 — 'Tap the friend to see he remembers his promise.' · 대상: friend · 반응: promising react
- i4: quiz, after s5 — 'What did the friend promise to do?' · 선택지: Sell the jewel, Guard the jewel, Lose the jewel · 정답: Guard the jewel · 힌트: He said he would guard it with his life.
- i5: tap, after s6 — 'Tap the man to see him hug his friend.' · 대상: man · 반응: hugging react

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s3 soft click of a floorboard, s6 warm chime

## 일러스트 명세
- 배경 (2장): bg-01 man's home; bg-02 friend's house
- 인물 포즈: man idle, worried, travelling, sigh, happy, hugging; friend idle, smiling, promising, hiding, poor, returning, explaining
- 핵심 사물: jewel with-man; jewel entrusted; jewel hidden; jewel returned
- 총 파일 수: 19개 (상한 24개)
