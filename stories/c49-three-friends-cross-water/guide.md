# three-friends-cross-water — Three Friends Cross the Water — 연출 가이드

*교훈: A friend is one who holds your hand in trouble. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- three friends — 외형: 세 친구가 함께 있는 모습 · 포즈: idle, walk, hold-hands, look, speak, step-in, struggle, shout, reach, pull, safe, hug, laugh, sink, move-slow, grab

## 사물 시트
- current — 상태: gentle → strong → gentle
- water-level — 상태: normal → high → normal

## s1 — Arrival at river bank
- 배경: bg-01
- 등장: three friends idle [0.5, 0.6]
- 카메라: k1 zoom-in three friends 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter three friends from left, pose idle
  - c2: pose three friends look
  - c3: fx gentle breeze sound
- 문장 (Int1):
  1. "The three friends reached the river bank." — c1
  2. "They looked at the wide water." — c2
  3. "The sun shone bright above them." — c1, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2 · 4→c2, k1

## s2 — Decision to cross
- 배경: bg-01
- 등장: three friends hold-hands [0.5, 0.6]
- 연출:
  - c1: pose three friends hold-hands
  - c2: pose three friends speak
  - c3: pose three friends idle
- 문장 (Int1):
  1. "They agreed to cross the river together." — c1
  2. "One friend said, 'We will help each other.'" — c2
  3. "The plan felt strong and kind." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c1

## s3 — Stepping into water
- 배경: bg-02
- 등장: three friends step-in [0.5, 0.5]
- 카메라: k1 pan down 0.2
- 연출:
  - c1: move three friends to [0.5, 0.5], pose step-in
  - c2: pose three friends sink
  - c3: pose three friends move-slow
- 문장 (Int1):
  1. "The friends stepped into the cool water." — c1, k1
  2. "Their feet sank into the soft sand." — c2
  3. "They moved slowly, feeling the current." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c3

## s4 — Current pulls one friend
- 배경: bg-02
- 등장: three friends struggle [0.5, 0.5]
- 카메라: k1 zoom-in three friends 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose three friends struggle
  - c2: pose three friends shout
  - c3: pose three friends reach
  - c4: fx rushing water sound
- 문장 (Int1):
  1. "Suddenly the current pulled one friend downstream." — c1, k1
  2. "He shouted, 'Help me!'" — c2
  3. "The other two friends reached out quickly." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c4

## s5 — Rescue
- 배경: bg-02
- 등장: three friends pull [0.5, 0.5]
- 카메라: k1 zoom-out three friends 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose three friends grab
  - c2: pose three friends pull
  - c3: pose three friends safe
- 문장 (Int1):
  1. "They grabbed his hands and pulled hard." — c1
  2. "Together they brought him to safety." — c2, k1
  3. "The friend smiled, grateful and safe." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3 · 4→c3

## s6 — Safe on far bank
- 배경: bg-03
- 등장: three friends hug [0.5, 0.6]
- 연출:
  - c1: move three friends to [0.5, 0.6], pose hug
  - c2: pose three friends laugh
  - c3: fx cheering sound
- 문장 (Int1):
  1. "All three friends reached the far bank safely." — c1
  2. "They hugged and laughed with joy." — c1, c2
  3. "A friend is one who holds your hand in trouble." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the friends cross the river safely?' · 선택지: Yes, No · 정답: Yes · 힌트: They hold hands and help each other.
- i2: tap, after s3 — 'Tap the friends to feel the current.' · 대상: three friends · 반응: move-slow react
- i3: tap, after s4 — 'Tap the current to hear it roar.' · 대상: current · 반응: strong react
- i4: quiz, after s6 — 'What did the friends learn about friendship?' · 선택지: A friend holds your hand in trouble, Friends never argue, Friends always race · 정답: A friend holds your hand in trouble · 힌트: The last sentence tells the answer.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s1 부드러운 바람 소리, s4 거센 물소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 river bank near side; bg-02 river water; bg-03 river bank far side
- 인물 포즈: three friends idle, walk, hold-hands, look, speak, step-in, struggle, shout, reach, pull, safe, hug, laugh, sink, move-slow, grab
- 핵심 사물: current gentle; current strong; water-level normal; water-level high
- 총 파일 수: 23개 (상한 24개)