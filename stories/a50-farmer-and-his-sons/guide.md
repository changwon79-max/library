# farmer-and-his-sons — The Farmer and His Sons — 연출 가이드

*교훈: Hard work brings its own reward. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- farmer — 외형: 나이 든 농부, 수염 있음 · 포즈: lie-ill, whisper, cough
- sons — 외형: 세 형제, 작업복 차림 · 포즈: stand-worried, nod, dig, stand-tired, celebrate, farm

## 사물 시트
- vineyard-soil — 상태: untilled → dug → fertile
- treasure — 상태: hidden → sought → absent
- vines — 상태: dormant → growing → bountiful

## s1 — The sick farmer
- 배경: bg-01
- 등장: farmer lie-ill [0.5, 0.6]; sons stand-worried [0.3, 0.7]
- 카메라: k1 zoom-in farmer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter farmer from fade, pose lie-ill
  - c2: pose farmer cough
  - c3: enter sons from left, pose stand-worried
- 문장 (Int1):
  1. "The old farmer lay weak in his bed." — c1
  2. "He coughed and could not rise." — c2
  3. "His three sons stood nearby, worried." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — The secret treasure
- 배경: bg-01
- 등장: farmer whisper [0.5, 0.6]; sons nod [0.3, 0.7]
- 카메라: k1 focus farmer 1.2x 1200ms
- 연출:
  - c1: pose farmer whisper
  - c2: emphasise treasure sought
  - c3: pose sons nod
- 문장 (Int1):
  1. "He whispered of gold buried deep." — c1
  2. "'Dig the vineyard and you will find it,' he said." — c1, k1
  3. "The brothers nodded and promised to try." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c3

## s3 — Digging the vineyard
- 배경: bg-02
- 등장: sons dig [0.4, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter sons from left, pose dig
  - c2: pose sons dig
  - c3: fx dust rising
- 문장 (Int1):
  1. "At dawn they took spades and began." — c1
  2. "The earth turned dark under their blades." — c2, k1
  3. "They worked all day without rest." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c2 · 4→c2

## s4 — No gold but ready soil
- 배경: bg-02
- 등장: sons stand-tired [0.5, 0.65]
- 카메라: k1 zoom-out vineyard-soil 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose sons stand-tired
  - c2: emphasise vineyard-soil fertile
  - c3: fx evening atmosphere
- 문장 (Int1):
  1. "No chest appeared despite their effort." — c1
  2. "Yet the ground was loose and ready." — c2, k1
  3. "They felt tired but hopeful." — c1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c1, c3

## s5 — The bountiful harvest
- 배경: bg-02
- 등장: sons celebrate [0.4, 0.6]; farmer lie-ill [0.6, 0.5]
- 카메라: k1 zoom-in vines 1.0x → 1.4x 1500ms
- 연출:
  - c1: emphasise vines growing
  - c2: pose sons celebrate
  - c3: pose farmer lie-ill
- 문장 (Int1):
  1. "Soon green shoots rose from the turned soil." — c1, k1
  2. "The harvest was larger than before." — c1
  3. "The family rejoiced at the bounty." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s6 — The lesson learned
- 배경: bg-02
- 등장: sons farm [0.5, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose sons farm
  - c2: fx gentle chime
  - c3: react sons celebrate
- 문장 (Int1):
  1. "The brothers understood the lesson their father taught." — c1
  2. "Hard work brings its own reward." — c2
  3. "They smiled and kept farming together." — c1, c3
- Starter 연결: 1→c2
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the sons find the treasure?' · 선택지: Yes, No · 정답: No · 힌트: The farmer said to dig the vineyard.
- i2: tap, after s3 — 'Tap the sons to see them dig.' · 대상: sons · 반응: dig react
- i3: quiz, after s4 — 'What did the sons find in the vineyard?' · 선택지: Gold, Nothing, Seeds · 정답: Nothing · 힌트: No chest appeared despite their effort.
- i4: tap, after s5 — 'Tap the vines to see them grow.' · 대상: vines · 반응: growing react
- i5: tap, after s6 — 'Tap the sons to celebrate.' · 대상: sons · 반응: celebrate react

## 오디오
- 내레이션: 영국식 영어, 부드럽고 지혜로운 목소리
- 효과음: s1 기침 소리, s3 흙 파는 소리, s5 새소리, s6 평화로운 종소리

## 일러스트 명세
- 배경 (2장): bg-01 farmer's bedroom; bg-02 vineyard
- 인물 포즈: farmer lie-ill, whisper, cough; sons stand-worried, nod, dig, stand-tired, celebrate, farm
- 핵심 사물: vineyard-soil untilled, dug, fertile; treasure hidden, sought, absent; vines dormant, growing, bountiful
- 총 파일 수: 14개 (상한 24개)
