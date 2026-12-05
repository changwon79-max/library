# farmer-and-stork — The Farmer and the Stork — 연출 가이드

*교훈: You are judged by the company you keep. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- farmer — 외형: 튼튼한 농부 · 포즈: idle, sow, cross, fold-arms, shake-head
- stork — 외형: 긴 다리와 부리를 가진 백로 · 포즈: idle, fly, trapped, beg, sad, flap
- cranes — 외형: 회색 날개를 가진 두루미 떼 · 포즈: watch, eat, trapped, flap

## 사물 시트
- net — 상태: spread → caught

## s1 — The sowing
- 배경: bg-01
- 등장: farmer sow [0.3, 0.7]; cranes watch [0.7, 0.4]; stork fly [0.5, 0.3]
- 카메라: k1 zoom-in stork 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter farmer from left, pose sow
  - c2: enter cranes from top, pose watch
  - c3: enter stork from right, pose fly
- 문장 (Int1):
  1. "One morning, a farmer sowed seeds in his big field." — c1
  2. "Hungry cranes watched from the tall trees nearby." — c2
  3. "A gentle stork flew with them, hoping to find supper." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3

## s2 — The net
- 배경: bg-02
- 등장: farmer cross [0.5, 0.7]; net spread [0.5, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter farmer from left, pose cross
  - c2: enter net from fade, pose spread
  - c3: pose farmer fold-arms
- 문장 (Int1):
  1. "Soon the cross farmer saw that his seeds had gone." — c1
  2. "That evening, he laid a large net over the muddy field." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c1

## s3 — The trap
- 배경: bg-02
- 등장: cranes eat [0.3, 0.6]; stork fly [0.7, 0.6]; net caught [0.5, 0.5]
- 연출:
  - c1: enter cranes from top, pose eat
  - c2: enter stork from right, pose fly
  - c3: pose net caught
  - c4: pose cranes trapped
  - c5: pose stork trapped
  - c6: react cranes flap
  - c7: react stork flap
- 문장 (Int1):
  1. "At sunrise, the birds came back to peck at the seeds." — c1, c2
  2. "The net fell over the cranes and the stork together." — c3
  3. "They flapped and pulled, but they could not get away." — c6, c7
- Starter 연결: 1→c3
- Easy 연결: 1→c3 · 2→c3, c5
- Int2 연결: 1→c1, c2, c3 · 2→c3, c5, c7

## s4 — The plea
- 배경: bg-02
- 등장: farmer idle [0.3, 0.7]; stork trapped [0.6, 0.6]; cranes trapped [0.5, 0.6]; net caught [0.5, 0.5]
- 카메라: k1 focus stork 1.2x 1200ms
- 연출:
  - c1: enter farmer from left, pose idle
  - c2: pose stork beg
  - c3: pose farmer idle
- 문장 (Int1):
  1. "The farmer came and saw his clever trap had worked." — c1, c3
  2. "'Please let me go,' begged the stork. 'I am not a crane.'" — c2, k1
  3. "'I am a poor stork, and I have never stolen seeds before.'" — c2
- Starter 연결: 1→c2 · 2→c2
- Easy 연결: 1→c2 · 2→c2
- Int2 연결: 1→c2, k1 · 2→c2 · 3→c2

## s5 — The refusal
- 배경: bg-02
- 등장: farmer fold-arms [0.3, 0.7]; stork trapped [0.6, 0.6]; cranes trapped [0.5, 0.6]; net caught [0.5, 0.5]
- 카메라: k1 zoom-in farmer 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose farmer fold-arms
  - c2: pose farmer shake-head
  - c3: react cranes flap
- 문장 (Int1):
  1. "The farmer shook his head and folded his strong arms." — c1, c2
  2. "'That may be true,' he said, 'but you flew with the cranes.'" — c2, k1
  3. "'You must share their punishment too.'" — c1
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c2 · 2→c1 · 3→c1
- Int2 연결: 1→c2, c3 · 2→c2, k1

## s6 — The lesson
- 배경: bg-02
- 등장: stork sad [0.5, 0.6]; farmer idle [0.3, 0.7]; cranes trapped [0.7, 0.6]; net caught [0.5, 0.5]
- 연출:
  - c1: pose stork sad
  - c2: exit farmer to right
  - c3: exit cranes to right
  - c4: exit net to right
  - c5: fx sad sigh sound
- 문장 (Int1):
  1. "The sad stork knew it had chosen the wrong friends." — c1
  2. "'Next time I will fly with honest birds,' it sighed softly." — c1, c5
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1, c2, c3 · 2→c1, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the farmer let the stork go?' · 선택지: Yes, No · 정답: No · 힌트: The farmer is cross and the stork is with the cranes.
- i2: tap, after s2 — 'Tap the net to see it spread.' · 대상: net · 반응: spread react
- i3: tap, after s4 — 'Tap the stork to hear its plea.' · 대상: stork · 반응: beg react
- i4: quiz, after s5 — 'Why did the farmer not free the stork?' · 선택지: Because the stork stole seeds, Because the stork flew with the cranes, Because the farmer was angry · 정답: Because the stork flew with the cranes · 힌트: The farmer said, 'You flew with the cranes.'
- i5: tap, after s6 — 'Tap the stork to see it fly away.' · 대상: stork · 반응: fly react

## 오디오
- 내레이션: 영국식 영어, 차분하고 명확한 목소리
- 효과음: s3 그물 튀는 소리, s6 슬픈 한숨 소리

## 일러스트 명세
- 배경 (2장): bg-01 open field with distant trees; bg-02 muddy field
- 인물 포즈: farmer idle, sow, cross, fold-arms, shake-head; stork idle, fly, trapped, beg, sad, flap; cranes watch, eat, trapped, flap
- 핵심 사물: net spread; net caught
- 총 파일 수: 19개 (상한 24개)
