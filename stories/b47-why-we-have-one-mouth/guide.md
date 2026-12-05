# why-we-have-one-mouth — Why We Have One Mouth — 연출 가이드

*교훈: Listen twice as much as you speak. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: 지혜로운 랍비 · 포즈: idle, point-ears, point-mouth, smile, speak, listen
- man — 외형: 질문을 안고 온 남자 · 포즈: idle, walk, talk, listen, puzzled, think, walk-home

## 사물 시트
- 없음

## s1 — The journey
- 배경: bg-01
- 등장: man walk [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter man from left, pose walk
  - c2: move man to [0.8, 0.7], pose walk
  - c3: fx footsteps sound
- 문장 (Int1):
  1. "A man walked down a dusty road to see the wise rabbi." — c1, k1
  2. "He had a big question and could not wait to ask it." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — The man talks
- 배경: bg-02
- 등장: man talk [0.3, 0.6]; rabbi listen [0.7, 0.6]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose talk
  - c2: enter rabbi from right, pose listen
  - c3: pose man talk
  - c4: react rabbi listen
- 문장 (Int1):
  1. "Inside the quiet study, the man began to talk and talk." — c1, c2, k1
  2. "'Rabbi, my neighbour said this, and my friend did that,' he said." — c3
  3. "The rabbi tried to speak, but the man never stopped." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s3 — The question
- 배경: bg-02
- 등장: man listen [0.3, 0.6]; rabbi smile [0.7, 0.6]
- 카메라: k1 focus man 1.2x 1200ms
- 연출:
  - c1: pose man listen
  - c2: pose rabbi smile
  - c3: fx deep breath sound
- 문장 (Int1):
  1. "At last the man stopped for breath." — c1, c3, k1
  2. "'Rabbi, here is my question,' he said." — c1
  3. "'Why does nobody listen to me?'" — c2
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c1, c3, k1 · 2→c2
- Int2 연결: 1→c1, c3, k1 · 2→c2

## s4 — Pointing to ears
- 배경: bg-02
- 등장: rabbi point-ears [0.5, 0.5]; man puzzled [0.5, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose rabbi point-ears
  - c2: react man puzzled
  - c3: emphasise rabbi point-ears
- 문장 (Int1):
  1. "The rabbi did not answer at once." — c1, k1
  2. "He gently pointed at the man's two ears." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c3

## s5 — Pointing to mouth
- 배경: bg-02
- 등장: rabbi point-mouth [0.5, 0.5]; man puzzled [0.5, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose rabbi point-mouth
  - c2: react man puzzled
  - c3: emphasise rabbi point-mouth
- 문장 (Int1):
  1. "Then the rabbi pointed at the man's mouth." — c1, k1
  2. "The man looked puzzled and waited." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c2

## s6 — The answer
- 배경: bg-02
- 등장: rabbi speak [0.5, 0.5]; man think [0.5, 0.7]
- 카메라: k1 zoom-out man 1.4x → 1.0x 2000ms
- 연출:
  - c1: pose rabbi speak
  - c2: react man think
  - c3: emphasise rabbi speak
  - c4: fx realization sound
- 문장 (Int1):
  1. "'God gave you two ears but only one mouth,' said the rabbi." — c1, c3
  2. "'So listen twice as much as you speak,' he said softly." — c1, c3
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1, c3 · 2→c2, c4
- Int2 연결: 1→c1, c3 · 2→c1, c3 · 3→c2, c4, k1

## s7 — Walking home
- 배경: bg-01
- 등장: man walk-home [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter man from left, pose walk-home
  - c2: move man to [0.8, 0.7], pose walk-home
  - c3: fx evening ambience
- 문장 (Int1):
  1. "The man walked home under the evening sky." — c1, c2, k1
  2. "'I will listen more and speak less,' he promised himself." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, c2, k1 · 2→c2
- Int2 연결: 1→c1, c2, k1 · 2→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the rabbi do next?' · 선택지: Answer the question, Point to the man's ears, Send the man away · 정답: Point to the man's ears · 힌트: The rabbi smiles gently.
- i2: tap, after s4 — 'Tap the man's ears to see them glow.' · 대상: man · 반응: listen react
- i3: tap, after s5 — 'Tap the man's mouth to see it close.' · 대상: man · 반응: idle react
- i4: quiz, after s6 — 'How many ears and mouths did the rabbi mention?' · 선택지: Two ears, one mouth, One ear, two mouths, Two ears, two mouths · 정답: Two ears, one mouth · 힌트: The rabbi said, 'God gave you two ears but only one mouth.'
- i5: tap, after s7 — 'Tap the man to hear his promise.' · 대상: man · 반응: think react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지혜로운 목소리
- 효과음: s1 발소리, s3 깊은 숨소리, s6 깨달음 소리, s7 저녁 분위기

## 일러스트 명세
- 배경 (2장): bg-01 dusty village road; bg-02 rabbi's quiet study
- 인물 포즈: rabbi idle, point-ears, point-mouth, smile, speak, listen; man idle, walk, talk, listen, puzzled, think, walk-home
- 핵심 사물: 없음
- 총 파일 수: 15개 (상한 24개)
