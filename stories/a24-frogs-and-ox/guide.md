# frogs-and-ox — The Frogs and the Ox — 연출 가이드

*교훈: Do not try to be what you are not. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- frogs — 외형: 작은 초록 개구리 무리 · 포즈: idle, watch, puff, burst, hop, croak
- ox — 외형: 거대한 갈색 소 · 포즈: idle, walk, drink, lower-head

## 사물 시트
- frog-body — 상태: normal → puffed → burst

## s1 — Quiet pond morning
- 배경: bg-01
- 등장: frogs idle [0.3, 0.7]; frogs croak [0.5, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter frogs from left, pose idle
  - c2: pose frogs croak
- 문장 (Int1):
  1. "The quiet pond shone in the early morning light." — c1, k1
  2. "A group of frogs croaked softly near the water." — c2
  3. "They enjoyed the calm start of the day." — c1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1

## s2 — Ox arrives
- 배경: bg-01
- 등장: ox walk [0.2, 0.6]; frogs watch [0.7, 0.5]
- 카메라: k1 zoom-in ox 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ox from right, pose walk
  - c2: move ox to [0.5, 0.6], pose lower-head
  - c3: pose ox drink
- 문장 (Int1):
  1. "An ox arrived at the pond slowly." — c1, k1
  2. "The ox lowered his head to drink." — c2
  3. "Water rippled around his massive hooves." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Frogs watch ox
- 배경: bg-01
- 등장: frogs watch [0.3, 0.6]; ox drink [0.6, 0.6]
- 연출:
  - c1: pose frogs watch
  - c2: react frogs watch
  - c3: emphasise frogs watch
- 문장 (Int1):
  1. "The frogs watched the big ox with wonder." — c1
  2. "They felt very small beside the giant." — c2
  3. "One frog whispered a daring plan." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Frog puffs up
- 배경: bg-01
- 등장: frogs puff [0.4, 0.6]; ox drink [0.6, 0.6]; frog-body puffed [0.4, 0.6]
- 카메라: k1 zoom-in frog-body 1.0x → 1.4x 1200ms
- 연출:
  - c1: pose frogs puff
  - c2: emphasise frog-body puffed
  - c3: react frogs puff
- 문장 (Int1):
  1. "One frog took a deep breath and puffed up like the ox." — c1, k1
  2. "He asked, 'Am I as big as the ox now?'" — c2
  3. "'Not yet,' said his friends." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c1

## s5 — Frog bursts
- 배경: bg-01
- 등장: frogs hop [0.3, 0.5]; frog-body burst [0.4, 0.6]
- 연출:
  - c1: pose frog-body burst
  - c2: react frogs hop
  - c3: fx loud pop sound
- 문장 (Int1):
  1. "The frog burst with a loud pop." — c1, c3
  2. "All the frogs jumped back in surprise." — c2
  3. "The pond was quiet again." — c1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c1

## s6 — Lesson learned
- 배경: bg-01
- 등장: frogs idle [0.4, 0.6]; ox idle [0.6, 0.6]
- 카메라: k1 zoom-out ox 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose frogs idle
  - c2: react ox idle
  - c3: fx peaceful pond sound
- 문장 (Int1):
  1. "The frogs learned a very valuable lesson that day." — c1
  2. "They promised never to pretend to be something else." — c1, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the frog become as big as the ox?' · 선택지: Yes, No · 정답: No · 힌트: The frog is much smaller than the ox.
- i2: tap, after s4 — 'Tap the puffed frog to see him strain.' · 대상: frog-body · 반응: puff react
- i3: quiz, after s5 — 'What happened to the frog?' · 선택지: He grew big, He burst, He flew away · 정답: He burst · 힌트: The pond was quiet again.
- i4: tap, after s6 — 'Tap the frogs to hear them croak happily.' · 대상: frogs · 반응: croak react

## 오디오
- 내레이션: 영국식 영어, 부드럽고 차분한 목소리
- 효과음: s4 깊은 숨소리, s5 큰 팝 소리, s6 평화로운 연못 소리

## 일러스트 명세
- 배경 (1장): bg-01 quiet pond
- 인물 포즈: frogs idle, watch, puff, burst, hop, croak; ox idle, walk, drink, lower-head
- 핵심 사물: frog-body normal; frog-body puffed; frog-body burst
- 총 파일 수: 14개 (상한 24개)
