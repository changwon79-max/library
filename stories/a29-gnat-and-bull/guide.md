# gnat-and-bull — The Gnat and the Bull — 연출 가이드

*교훈: We often think we matter more than we do. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- gnat — 외형: tiny winged insect · 포즈: fly, land, proud, tired, idle
- bull — 외형: large brown bull with curved horns · 포즈: eat, look-up, smile, idle

## 사물 시트
- 없음

## s1 — The gnat searches for rest
- 배경: bg-01
- 등장: gnat fly [0.5, 0.3]
- 카메라: k1 pan down 0.3
- 연출:
  - c1: enter gnat from top, pose fly
  - c2: pose gnat tired
  - c3: move gnat to [0.5, 0.5], pose idle
- 문장 (Int1):
  1. "A tiny gnat flew over a green field in the warm sun." — c1, k1
  2. "She had flown a long way that morning." — c1
  3. "She was tired and wanted a quiet place to rest." — c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — The gnat lands on the bull
- 배경: bg-02
- 등장: bull eat [0.5, 0.7]; gnat land [0.5, 0.3]
- 카메라: k1 zoom-in gnat 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter bull from left, pose eat
  - c2: enter gnat from top, pose land
  - c3: pose gnat proud
- 문장 (Int1):
  1. "Below her stood a big brown bull eating grass." — c1
  2. "The gnat landed proudly on the tip of his sharp horn." — c2
  3. "'What a fine seat this is for me!' she said." — c3, k1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c1, k1 · 3→c3 · 4→c3

## s3 — The bull ignores the gnat
- 배경: bg-02
- 등장: bull eat [0.5, 0.7]; gnat proud [0.5, 0.3]
- 연출:
  - c1: pose bull eat
  - c2: idle gnat proud
  - c3: fx gentle chewing sound
- 문장 (Int1):
  1. "The bull quietly chewed the sweet green grass." — c1
  2. "He did not look up once." — c1
  3. "The little gnat felt grand and important." — c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2

## s4 — The gnat asks to be missed
- 배경: bg-02
- 등장: gnat fly [0.5, 0.4]; bull look-up [0.5, 0.7]
- 카메라: k1 focus gnat 1.2x 1200ms
- 연출:
  - c1: pose gnat fly
  - c2: pose bull look-up
  - c3: emphasise gnat proud
- 문장 (Int1):
  1. "Soon the gnat decided it was time to fly home." — c1
  2. "'Will you miss me when I go?' she asked." — c2, c3
  3. "'You will be sad without me,' she said." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — The bull never noticed
- 배경: bg-02
- 등장: bull smile [0.5, 0.7]; gnat fly [0.5, 0.3]
- 카메라: k1 zoom-out bull 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose bull smile
  - c2: move gnat to [0.5, 0.1], pose fly
  - c3: exit gnat to top
  - c4: fx soft breeze
- 문장 (Int1):
  1. "'Miss you?' said the bull with a kind smile." — c1
  2. "'I never saw you land on my horn at all.'" — c1
  3. "The gnat flew away and felt very small indeed." — c2, c3
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the bull notice the gnat on his horn?' · 선택지: Yes, No · 정답: No · 힌트: The bull is busy eating grass.
- i2: tap, after s1 — 'Tap the gnat to see her fly.' · 대상: gnat · 반응: fly react
- i3: tap, after s3 — 'Tap the bull to see him eat.' · 대상: bull · 반응: eat react
- i4: quiz, after s5 — 'What did the bull say when the gnat asked if he would miss her?' · 선택지: 'I never saw you land on my horn at all.', 'I will miss you.', 'Go away.' · 정답: 'I never saw you land on my horn at all.' · 힌트: The bull did not know she was there.

## 오디오
- 내레이션: 영국식 영어, gentle and clear voice
- 효과음: s1 gentle wind, s3 chewing sound, s5 soft breeze

## 일러스트 명세
- 배경 (2장): bg-01 green field from above; bg-02 bull in green field
- 인물 포즈: gnat fly, land, proud, tired, idle; bull eat, look-up, smile, idle
- 핵심 사물: 없음
- 총 파일 수: 11개 (상한 24개)
