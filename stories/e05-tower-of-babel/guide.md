# tower-of-babel — The Tower of Babel — 연출 가이드

*교훈: God is greater than our tallest towers. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- crowd — 외형: 옛 옷을 입은 사람들 · 포즈: idle, build, confused, walk
- leader — 외형: 지팡이를 든 지도자 · 포즈: idle, point, confused

## 사물 시트
- tower — 상태: growing → tall
- bricks — 상태: stacked
- light — 상태: glow

## s1 — One language
- 배경: bg-01
- 등장: crowd idle [0.5, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter crowd from left, pose idle
  - c2: fx gentle wind over the plain
  - c3: react crowd
- 문장 (Int1):
  1. "Long ago, all people spoke one language." — c1
  2. "They travelled together and settled on a plain." — c1, k1
  3. "They said, 'This is a good place to live.'" — c2, c3
- Starter 연결: 1→c1 · 2→c1, k1, c3
- Easy 연결: 1→c1 · 2→c1, k1, c3
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s2 — A proud plan
- 배경: bg-02
- 등장: leader point [0.4, 0.75]; crowd idle [0.65, 0.75]; bricks stacked [0.8, 0.8]
- 카메라: k1 zoom-in leader 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose leader point
  - c2: pose crowd build
  - c3: emphasise bricks stacked
- 문장 (Int1):
  1. "'Let us build a city,' the people said." — c1
  2. "They wanted a tower reaching up to heaven." — c1
  3. "They wanted to make a great name." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## s3 — Building higher
- 배경: bg-03
- 등장: crowd build [0.35, 0.8]; tower growing [0.6, 0.6]; bricks stacked [0.88, 0.8]
- 카메라: k1 zoom-out tower 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose crowd build
  - c2: pose tower tall
  - c3: fx bricks clinking
  - c4: enter bricks from fade
- 문장 (Int1):
  1. "They made bricks and baked them hard." — c1, c3, c4
  2. "Higher and higher the tower grew." — c2
  3. "Soon it stood tall above the plain." — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1, c3, c4 · 2→c2
- Int2 연결: 1→c1, c3, c4 · 2→c2 · 3→c2, k1

## s4 — God comes down
- 배경: bg-03
- 등장: tower tall [0.45, 0.6]; light glow [0.7, 0.3]; crowd build [0.8, 0.8]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from top
  - c2: emphasise light glow
  - c3: pose crowd confused
- 문장 (Int1):
  1. "God's light came down to see the city." — c1
  2. "God said, 'They are too proud of themselves.'" — c2
  3. "So God mixed up their language." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Nobody understands
- 배경: bg-02
- 등장: crowd confused [0.4, 0.75]; leader confused [0.65, 0.75]; bricks stacked [0.85, 0.8]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose crowd confused
  - c2: pose leader confused
  - c3: fx many voices talking at once
- 문장 (Int1):
  1. "One man asked for bricks, but nobody understood." — c1, c3
  2. "Everyone spoke words the others did not know." — c3
  3. "The builders put down their tools and stopped." — c1, c2
- Starter 연결: 1→c1, c3 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1, c3 · 2→c3 · 3→c1, c2

## s6 — Scattered over the earth
- 배경: bg-04
- 등장: crowd walk [0.4, 0.75]; tower tall [0.15, 0.6]
- 카메라: k1 zoom-out crowd 1.3x → 1.0x 2000ms
- 연출:
  - c1: move crowd to [0.8, 0.75], pose walk
  - c2: fx footsteps fading
- 문장 (Int1):
  1. "Families left and travelled in every direction." — c1
  2. "They spread over the whole earth." — c1, k1
  3. "Now people speak many beautiful languages." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the people.' · 대상: crowd · 반응: idle react
- i2: predict, after s3 — 'Will the tower reach heaven?' · 선택지: Yes, it will / No, it will not · 정답: No, it will not · 힌트: God is greater than towers.
- i3: tap, after s5 — 'Tap the leader.' · 대상: leader · 반응: confused react
- i4: quiz, after s6 — 'Why do people speak many languages?' · 선택지: God mixed their language / They forgot their words · 정답: God mixed their language · 힌트: Remember the tower.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 벽돌 소리, s5 여러 목소리

## 일러스트 명세
- 배경 (4장): bg-01 넓은 평원; bg-02 벽돌 쌓인 건축 터; bg-03 하늘 아래 높은 탑 터; bg-04 먼 땅과 언덕
- 인물 포즈: crowd idle, build, confused, walk; leader idle, point, confused
- 핵심 사물: tower growing; tower tall; bricks stacked; light glow
- 총 파일 수: 15개 (상한 24개)
