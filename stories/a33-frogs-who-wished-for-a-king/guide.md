# frogs-who-wished-for-a-king — The Frogs Who Wished for a King — 연출 가이드

*교훈: Be content with what you have. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- frogs — 외형: 작은 녹색 개구리 무리 · 포즈: idle, swim, sing, hide, look-up, grumble
- stork — 외형: 긴 뾰족한 부리를 가진 큰 황새 · 포즈: idle, land, speak, eat

## 사물 시트
- log — 상태: falling → floating → still

## s1 — Peaceful pond
- 배경: bg-01
- 등장: frogs swim [0.5, 0.7]
- 카메라: k1 zoom-in frogs 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter frogs from left, pose swim
  - c2: pose frogs sing
- 문장 (Int1):
  1. "The frogs lived happily in a clear green pond." — c1, k1
  2. "They swam and sang on the lily pads." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — Frogs demand a king
- 배경: bg-01
- 등장: frogs look-up [0.5, 0.5]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: move frogs to [0.5, 0.5], pose look-up
  - c2: pose frogs grumble
- 문장 (Int1):
  1. "One day the frogs said, 'We need a strong king!'" — c1, k1
  2. "They looked up at the sky and asked for a ruler." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s3 — Log falls from sky
- 배경: bg-01
- 등장: log falling [0.5, 0.3]; frogs hide [0.3, 0.7]; frogs hide [0.7, 0.7]
- 카메라: k1 zoom-in log 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter log from top, pose falling
  - c2: react frogs hide
  - c3: fx splash sound
- 문장 (Int1):
  1. "Suddenly a big log fell from the sky with a splash." — c1, c3, k1
  2. "The water jumped up and the frogs dived away." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s4 — Silent log king
- 배경: bg-01
- 등장: log floating [0.5, 0.5]; frogs idle [0.3, 0.6]; frogs idle [0.7, 0.6]
- 카메라: k1 focus log 1.2x 1200ms
- 연출:
  - c1: pose log floating
  - c2: pose frogs idle
  - c3: emphasise frogs grumble
- 문장 (Int1):
  1. "The log floated still and silent on the water." — c1, k1
  2. "'Is that our king?' asked a small frog." — c2
  3. "It never moved, so the frogs were not happy." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Frogs call again
- 배경: bg-01
- 등장: frogs look-up [0.5, 0.5]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: pose frogs look-up
  - c2: pose frogs grumble
  - c3: fx echo sound
- 문장 (Int1):
  1. "'This king is too quiet,' croaked the frogs." — c1
  2. "'We want a strong new king.'" — c2
  3. "They called out to the sky again." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, k1

## s6 — Stork arrives
- 배경: bg-01
- 등장: stork land [0.5, 0.4]; frogs hide [0.3, 0.7]; frogs hide [0.7, 0.7]
- 카메라: k1 zoom-in stork 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter stork from top, pose land
  - c2: pose stork speak
  - c3: react frogs hide
  - c4: pose stork eat
- 문장 (Int1):
  1. "Then a tall stork with a long beak came to the pond." — c1, k1
  2. "'I will be your king,' it said with a smile." — c2
  3. "It was hungry, and the frogs had to hide." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s7 — Lesson learned
- 배경: bg-01
- 등장: frogs hide [0.5, 0.6]; frogs idle [0.5, 0.6]
- 연출:
  - c1: pose frogs hide
  - c2: pose frogs idle
  - c3: fx quiet pond sound
- 문장 (Int1):
  1. "The frogs hid under a lily pad and stayed very quiet." — c1
  2. "'We were silly to ask for a king,' they said." — c1
  3. "From that day, they were happy with what they had." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the frogs think of their new king?' · 선택지: They will like it, They will be unhappy · 정답: They will be unhappy · 힌트: The log does not move or speak.
- i2: tap, after s1 — 'Tap the frogs to hear them sing.' · 대상: frogs · 반응: sing react
- i3: tap, after s4 — 'Tap the log to see it float.' · 대상: log · 반응: floating react
- i4: quiz, after s6 — 'What did the stork do when it became king?' · 선택지: It protected the frogs, It ate the frogs, It sang for them · 정답: It ate the frogs · 힌트: The stork was hungry.
- i5: tap, after s7 — 'Tap the frogs to see them happy.' · 대상: frogs · 반응: idle react

## 오디오
- 내레이션: 영국식 영어, 차분하고 나직한 목소리
- 효과음: s3 물보라 소리, s5 메아리 소리, s7 고요한 연못 소리

## 일러스트 명세
- 배경 (1장): bg-01 peaceful pond with lily pads
- 인물 포즈: frogs idle, swim, sing, hide, look-up, grumble; stork idle, land, speak, eat
- 핵심 사물: log falling; log floating; log still
- 총 파일 수: 14개 (상한 24개)
