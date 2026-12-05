# hares-and-frogs — The Hares and the Frogs — 연출 가이드

*교훈: There are always others worse off than you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hares — 외형: 긴 귀와 뒷다리를 가진 토끼들 · 포즈: idle, hide, talk, point, run, watch, happy
- frogs — 외형: 물가에 앉은 개구리들 · 포즈: sit, jump, swim, croak

## 사물 시트
- 없음

## s1 — The fearful hares
- 배경: bg-01
- 등장: hares hide [0.3, 0.7]; hares hide [0.7, 0.7]
- 카메라: k1 zoom-in hares 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hares from left, pose hide
  - c2: pose hares hide
- 문장 (Int1):
  1. "Long ago, a family of hares lived in a green meadow." — c1
  2. "They were always frightened, so they hid in the tall grass." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1

## s2 — The meeting
- 배경: bg-02
- 등장: hares talk [0.3, 0.6]; hares talk [0.7, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter hares from left, pose talk
  - c2: pose hares talk
  - c3: emphasise hares talk
- 문장 (Int1):
  1. "One day, the hares met under a big tree." — c1
  2. "'We are scared of everything,' they said." — c2
  3. "'Even the wind makes us jump!'" — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — The decision
- 배경: bg-03
- 등장: hares point [0.4, 0.6]; hares idle [0.6, 0.6]
- 카메라: k1 zoom-in hares 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hares from left, pose idle
  - c2: pose hares point
  - c3: pose hares talk
- 문장 (Int1):
  1. "One sad hare pointed to the pond at the meadow's edge." — c2
  2. "'Let us jump in and end our worries,' he said." — c3, k1
- Starter 연결: 1→c2
- Easy 연결: 1→c2 · 2→c3
- Int2 연결: 1→c2 · 2→c3 · 3→c1

## s4 — The run
- 배경: bg-04
- 등장: hares run [0.2, 0.7]; hares run [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move hares to [0.8, 0.7], pose run
  - c2: emphasise hares run
- 문장 (Int1):
  1. "So all the hares ran towards the water." — c1, k1
  2. "Their ears flew behind them in the wind." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s5 — The frogs flee
- 배경: bg-03
- 등장: frogs sit [0.3, 0.6]; frogs sit [0.7, 0.6]
- 카메라: k1 zoom-in frogs 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter frogs from right, pose sit
  - c2: pose frogs jump
  - c3: pose frogs croak
  - c4: fx splash sound
- 문장 (Int1):
  1. "The frogs heard the noisy feet and leapt into the pond." — c2, k1
  2. "'Splash! Splash!' they went." — c3, c4
- Starter 연결: 1→c2
- Easy 연결: 1→c2, k1 · 2→c3
- Int2 연결: 1→c2, k1 · 2→c3, c4 · 3→c1

## s6 — The realization
- 배경: bg-03
- 등장: hares watch [0.3, 0.6]; frogs swim [0.7, 0.6]
- 카메라: k1 zoom-out frogs 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose hares watch
  - c2: pose frogs swim
  - c3: pose hares happy
  - c4: fx gentle wind sound
- 문장 (Int1):
  1. "The hares stopped and watched the frogs swim away." — c1, c2
  2. "'They are more frightened than us,' said the old hare." — c1
  3. "From that day, the hares were brave and happy." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the hares jump into the pond?' · 선택지: Yes, No · 정답: Yes · 힌트: They want to end their worries.
- i2: tap, after s4 — 'Tap the hares to see them run.' · 대상: hares · 반응: run react
- i3: tap, after s5 — 'Tap the frogs to hear them splash.' · 대상: frogs · 반응: jump react
- i4: quiz, after s6 — 'Who was more frightened, the hares or the frogs?' · 선택지: The hares, The frogs · 정답: The frogs · 힌트: The old hare said so.

## 오디오
- 내레이션: 영국식 영어, 차분하고 부드러운 목소리
- 효과음: s4 달리는 소리, s5 물 튀는 소리, s6 부드러운 바람 소리

## 일러스트 명세
- 배경 (4장): bg-01 green meadow; bg-02 big tree in meadow; bg-03 pond at meadow edge; bg-04 meadow path to pond
- 인물 포즈: hares idle, hide, talk, point, run, watch, happy; frogs sit, jump, swim, croak
- 핵심 사물: 없음
- 총 파일 수: 15개 (상한 24개)
