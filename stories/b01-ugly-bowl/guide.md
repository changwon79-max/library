# ugly-bowl — The Ugly Bowl — 연출 가이드

*교훈: Do not judge by appearance. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: plain-faced old man in simple robes · 포즈: idle, listen, speak, smile, explain
- princess — 외형: young woman in fine clothes · 포즈: idle, laugh, speak, bow, run
- emperor — 외형: regal man in imperial robes · 포즈: idle, angry, speak, agree
- servants — 외형: palace servants in livery · 포즈: idle, pour, carry

## 사물 시트
- wine — 상태: in-clay-jars → in-gold-silver → spoiled

## s1 — The wise rabbi
- 배경: bg-01
- 등장: rabbi idle [0.5, 0.7]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rabbi from left, pose idle
  - c2: pose rabbi speak
- 문장 (Int1):
  1. "A wise rabbi lived in a great city." — c1
  2. "Many people came to hear his wise words." — c2
  3. "The princess heard of his great wisdom." — c2, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s2 — The princess laughs
- 배경: bg-02
- 등장: rabbi idle [0.4, 0.7]; princess idle [0.6, 0.7]
- 카메라: k1 focus princess 1.2x 1200ms
- 연출:
  - c1: enter rabbi from left, pose idle
  - c2: enter princess from right, pose idle
  - c3: pose princess laugh
  - c4: pose princess speak
  - c5: pose rabbi listen
- 문장 (Int1):
  1. "The princess looked at the plain old rabbi and laughed." — c3
  2. "'Such great wisdom in such an ugly vessel!' she said." — c4
  3. "The rabbi did not answer her at once." — c5
- Starter 연결: 1→c3
- Easy 연결: 1→c3 · 2→c4
- Int2 연결: 1→c3 · 2→c4 · 3→c5

## s3 — The wine question
- 배경: bg-02
- 등장: rabbi idle [0.4, 0.7]; princess idle [0.6, 0.7]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rabbi speak
  - c2: pose princess speak
  - c3: pose rabbi smile
  - c4: pose princess idle
- 문장 (Int1):
  1. "'Tell me, where does your father keep his fine wine?' asked the rabbi." — c1
  2. "'In clay jars, of course,' the princess said." — c2
  3. "'Gold and silver vessels would suit an emperor far better,' said the rabbi." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — The wine is moved
- 배경: bg-03
- 등장: princess run [0.3, 0.7]; emperor idle [0.7, 0.7]; servants idle [0.5, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter princess from left, pose run
  - c2: pose princess speak
  - c3: pose emperor agree
  - c4: pose servants pour
  - c5: pose wine in-gold-silver
- 문장 (Int1):
  1. "The princess told the emperor what the rabbi had said." — c1, c2
  2. "The emperor agreed at once." — c3
  3. "Servants moved all the wine into gold and silver vessels." — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5

## s5 — The wine spoils
- 배경: bg-03
- 등장: emperor angry [0.5, 0.7]; servants idle [0.3, 0.6]; servants idle [0.7, 0.6]
- 카메라: k1 zoom-in wine 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wine spoiled
  - c2: pose emperor angry
  - c3: pose emperor speak
  - c4: pose servants carry
- 문장 (Int1):
  1. "Soon the wine in the gold and silver vessels spoiled." — c1, k1
  2. "The emperor was angry and sent for the rabbi." — c2, c3
  3. "'Who told my daughter to do this?' he cried." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s6 — The lesson
- 배경: bg-03
- 등장: rabbi explain [0.4, 0.7]; emperor idle [0.6, 0.7]; princess bow [0.5, 0.6]
- 카메라: k1 focus rabbi 1.2x 1200ms
- 연출:
  - c1: enter rabbi from left, pose explain
  - c2: pose rabbi speak
  - c3: pose princess bow
  - c4: pose emperor idle
  - c5: pose rabbi smile
- 문장 (Int1):
  1. "'Fine wine keeps best in plain clay jars,' said the rabbi." — c1, c2
  2. "'My wisdom also lives best in a plain body,' he said." — c2, c5
  3. "The princess learned never to judge by appearance." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c2, c5 · 3→c3 · 4→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will happen to the wine in gold vessels?' · 선택지: It will improve, It will spoil, It will stay the same · 정답: It will spoil · 힌트: The rabbi said fine wine keeps best in plain clay jars.
- i2: quiz, after s5 — 'Why did the wine spoil?' · 선택지: The vessels were too shiny, The rabbi cursed it, Gold and silver are not good for wine · 정답: Gold and silver are not good for wine · 힌트: The rabbi explained that fine wine keeps best in plain clay jars.
- i3: tap, after s2 — 'Tap the princess to see her laugh.' · 대상: princess · 반응: laugh react
- i4: tap, after s6 — 'Tap the rabbi to hear his wisdom.' · 대상: rabbi · 반응: explain react

## 오디오
- 내레이션: 영국식 영어, gentle and wise voice
- 효과음: s4 pouring sound, s5 spoil sound, s6 thoughtful chime

## 일러스트 명세
- 배경 (3장): bg-01 great city street; bg-02 rabbi's humble room; bg-03 emperor's palace hall
- 인물 포즈: rabbi idle, listen, speak, smile, explain; princess idle, laugh, speak, bow, run; emperor idle, angry, speak, agree; servants idle, pour, carry
- 핵심 사물: wine in-clay-jars; wine in-gold-silver; wine spoiled
- 총 파일 수: 23개 (상한 24개)
