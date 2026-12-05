# wise-verdict — The Wise Verdict — 연출 가이드

*교훈: Listen well before you judge. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- judge — 외형: 수염을 기른 지혜로운 판사 · 포즈: idle, listen, look, speak, gesture, think, stroke-beard
- men — 외형: two men arguing over a purse · 포즈: idle, speak, hold-purse, count, argue

## 사물 시트
- purse — 상태: on-road → held → kept

## s1 — The court
- 배경: bg-01
- 등장: judge idle [0.5, 0.6]; men idle [0.3, 0.7]; men idle [0.7, 0.7]
- 카메라: k1 zoom-in judge 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter judge from left, pose idle
  - c2: enter men from right, pose idle
  - c3: enter men from right, pose idle
  - c4: pose men argue
- 문장 (Int1):
  1. "One morning, a wise judge sat in his quiet court." — c1, k1
  2. "Two men walked in, arguing about a small purse." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c4

## s2 — First man speaks
- 배경: bg-01
- 등장: judge listen [0.5, 0.6]; men hold-purse [0.3, 0.7]; men idle [0.7, 0.7]; purse held [0.3, 0.65]
- 카메라: k1 focus men 1.2x 1200ms
- 연출:
  - c1: pose men speak
  - c2: emphasise purse held
  - c3: pose judge listen
- 문장 (Int1):
  1. "'Judge, I found a purse full of coins,' said the first man." — c1, c3, k1
  2. "'It lay on the road.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s3 — Second man claims
- 배경: bg-01
- 등장: judge listen [0.5, 0.6]; men hold-purse [0.3, 0.7]; men speak [0.7, 0.7]; purse held [0.3, 0.65]
- 카메라: k1 focus men 1.2x 1200ms
- 연출:
  - c1: pose men speak
  - c2: emphasise purse held
  - c3: pose men argue
  - c4: pose judge listen
- 문장 (Int1):
  1. "'That purse is mine,' said the second man." — c1, c4, k1
  2. "'I lost it on the road today.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c4

## s4 — Judge asks
- 배경: bg-01
- 등장: judge gesture [0.5, 0.6]; men hold-purse [0.3, 0.7]; men idle [0.7, 0.7]; purse held [0.3, 0.65]
- 카메라: k1 zoom-in judge 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose judge look
  - c2: move judge to [0.55, 0.6]
  - c3: pose judge speak
  - c4: pose judge gesture
  - c5: pose men idle
- 문장 (Int1):
  1. "The judge looked at the second man." — c1, k1
  2. "'How many coins are in the purse?' he asked." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c5

## s5 — Different numbers
- 배경: bg-01
- 등장: judge listen [0.5, 0.6]; men count [0.3, 0.7]; men speak [0.7, 0.7]; purse held [0.3, 0.65]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose men speak
  - c2: emphasise purse held
  - c3: pose men count
  - c4: react men count
  - c5: pose judge listen
- 문장 (Int1):
  1. "'There are forty coins in it,' said the second man." — c1, c5, k1
  2. "'No, there are only thirty,' said the first man." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c5 · 2→c3, c5
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c5

## s6 — Judge thinks
- 배경: bg-01
- 등장: judge think [0.5, 0.6]; men idle [0.3, 0.7]; men idle [0.7, 0.7]; purse held [0.3, 0.65]
- 카메라: k1 focus judge 1.2x 1500ms
- 연출:
  - c1: pose judge think
  - c2: pose judge stroke-beard
  - c3: fx thoughtful pause
  - c4: pose men idle
- 문장 (Int1):
  1. "The judge thought hard and long." — c1, c2, k1
  2. "The two numbers did not match." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c3, c4

## s7 — Verdict
- 배경: bg-01
- 등장: judge speak [0.5, 0.6]; men idle [0.3, 0.7]; men idle [0.7, 0.7]; purse kept [0.3, 0.65]
- 카메라: k1 zoom-out judge 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose judge speak
  - c2: pose judge gesture
  - c3: emphasise purse kept
  - c4: pose judge idle
  - c5: fx gavel strike
  - c6: pose men idle
- 문장 (Int1):
  1. "'This purse is not yours,' the judge said to the second man." — c1, c2, k1
  2. "'You may keep it,' he told the first man, 'until the true owner comes.'" — c3, c6
  3. "The judge had listened well before he judged." — c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c6
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c4, c5 · 4→c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'How many coins will the second man say?' · 선택지: Thirty, Forty, Fifty · 정답: Forty · 힌트: He claims he lost it today.
- i2: tap, after s1 — 'Tap the judge to hear him speak.' · 대상: judge · 반응: speak react
- i3: tap, after s6 — 'Tap the purse to see it.' · 대상: purse · 반응: held react
- i4: quiz, after s7 — 'How many coins did the first man count?' · 선택지: Thirty, Forty, Twenty · 정답: Thirty · 힌트: He counted carefully.

## 오디오
- 내레이션: 영국식 영어, calm and wise voice
- 효과음: s1 door creak, s6 thoughtful pause, s7 gavel strike

## 일러스트 명세
- 배경 (1장): bg-01 court room
- 인물 포즈: judge idle, listen, look, speak, gesture, think, stroke-beard; men idle, speak, hold-purse, count, argue
- 핵심 사물: purse on-road; purse held; purse kept
- 총 파일 수: 16개 (상한 24개)
