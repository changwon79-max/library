# owl-and-grasshopper — The Owl and the Grasshopper — 연출 가이드

*교훈: Do not be fooled by flattery. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- owl — 외형: 큰 눈과 부드러운 깃털을 가진 늙은 올빼미 · 포즈: idle, sleep, cover-ears, sweet-talk, catch, wise
- grasshopper — 외형: 긴 뒷다리와 날개를 가진 초록 메뚜기 · 포즈: idle, sing, sing-loud, proud, fly, caught

## 사물 시트
- 없음

## s1 — Grasshopper sings
- 배경: bg-01
- 등장: grasshopper sing [0.5, 0.6]
- 카메라: k1 zoom-in grasshopper 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter grasshopper from bottom, pose sing
  - c2: pose grasshopper sing
  - c3: fx cheerful chirping sound
- 문장 (Int1):
  1. "One sunny day, a grasshopper sat in a tall green tree." — c1
  2. "He loved to sing." — c2
  3. "He sang his loudest song all afternoon." — c2, k1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s2 — Owl tries to sleep
- 배경: bg-01
- 등장: owl sleep [0.5, 0.3]; grasshopper sing [0.5, 0.6]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: enter owl from top, pose sleep
  - c2: pose owl cover-ears
  - c3: fx soft hoot of discomfort
- 문장 (Int1):
  1. "High above, an old owl tried to sleep." — c1, k1
  2. "She had worked all night." — c1
  3. "The singing was much too loud for her." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s3 — Owl asks for quiet
- 배경: bg-01
- 등장: owl idle [0.5, 0.3]; grasshopper sing-loud [0.5, 0.6]
- 연출:
  - c1: pose owl idle
  - c2: pose grasshopper sing-loud
  - c3: emphasise grasshopper sing-loud
- 문장 (Int1):
  1. "'Please stop singing,' said the owl politely." — c1
  2. "But the grasshopper only sang louder and louder." — c2, c3
  3. "He did not care about her sleep." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2

## s4 — Owl flatters grasshopper
- 배경: bg-01
- 등장: owl sweet-talk [0.5, 0.3]; grasshopper idle [0.5, 0.6]
- 카메라: k1 zoom-in owl 1.0x → 1.2x 1200ms
- 연출:
  - c1: pose owl sweet-talk
  - c2: pose grasshopper proud
  - c3: react grasshopper proud
- 문장 (Int1):
  1. "The owl thought of a clever plan." — c1
  2. "'What a beautiful voice you have!' she said sweetly." — c1, k1
  3. "'Will you sing for me up here?'" — c1, c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1 · 3→c2
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3 · 4→c1

## s5 — Grasshopper flies up
- 배경: bg-01
- 등장: grasshopper fly [0.5, 0.45]; owl idle [0.5, 0.3]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: move grasshopper to [0.5, 0.35], pose fly
  - c2: pose owl idle
  - c3: fx wing flutter sound
- 문장 (Int1):
  1. "The grasshopper felt very proud of his voice." — c1, c3
  2. "He flew up to the owl's nest at once." — c1, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c3 · 2→c1, k1
- Int2 연결: 1→c1, c3 · 2→c1, k1 · 3→c2

## s6 — Owl catches grasshopper
- 배경: bg-01
- 등장: owl catch [0.5, 0.3]; grasshopper caught [0.5, 0.35]
- 카메라: k1 zoom-in owl 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose owl catch
  - c2: pose grasshopper caught
  - c3: pose owl wise
  - c4: fx snap sound
- 문장 (Int1):
  1. "Quick as a flash, the wise owl caught him." — c1, c2, c4
  2. "Sweet words had hidden a trap." — c3
  3. "Do not be fooled by flattery." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2, c4 · 2→c3
- Int2 연결: 1→c1, c2, c4 · 2→c3 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the grasshopper to hear him sing.' · 대상: grasshopper · 반응: sing react
- i2: predict, after s4 — 'Will the grasshopper trust the owl and fly up?' · 선택지: Yes, No · 정답: Yes · 힌트: The grasshopper feels very proud of his voice.
- i3: tap, after s5 — 'Tap the owl to see her wait.' · 대상: owl · 반응: idle react
- i4: quiz, after s6 — 'What did the owl use to trick the grasshopper?' · 선택지: Sweet words, A net, A song · 정답: Sweet words · 힌트: The owl said the grasshopper had a beautiful voice.

## 오디오
- 내레이션: 영국식 영어, 차분하고 지적인 목소리
- 효과음: s1 즐거운 지저귐, s2 불편한 올빼미 소리, s5 날개 퍼덕임, s6 날카로운 잡음

## 일러스트 명세
- 배경 (1장): bg-01 tall green tree
- 인물 포즈: owl idle, sleep, cover-ears, sweet-talk, catch, wise; grasshopper idle, sing, sing-loud, proud, fly, caught
- 핵심 사물: 없음
- 총 파일 수: 13개 (상한 24개)
