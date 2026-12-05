# elephant-leopard-and-tortoise — Elephant, Leopard and Tortoise — 연출 가이드

*교훈: Quiet wisdom is better than loud boasting. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- elephant — 외형: 큰 귀와 긴 코를 가진 회색 코끼리 · 포즈: idle, boast, listen, smile, drink
- leopard — 외형: 반점 무늬의 날렵한 표범 · 포즈: idle, boast, listen, smile, drink
- tortoise — 외형: 둥근 등껍질을 가진 작은 거북 · 포즈: idle, watch, speak, smile, drink

## 사물 시트
- 없음

## s1 — The meeting
- 배경: bg-01
- 등장: elephant idle [0.3, 0.7]; leopard idle [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter elephant from left, pose idle
  - c2: enter leopard from right, pose idle
  - c3: pose elephant smile
  - c4: pose leopard smile
- 문장 (Int1):
  1. "Elephant and leopard meet at the bright waterhole together." — c1, c2
  2. "They greet each other with friendly nods and smiles." — c3, c4
  3. "The sun shines brightly over the peaceful scene." — k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4

## s2 — The boasting
- 배경: bg-01
- 등장: elephant boast [0.3, 0.7]; leopard boast [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose elephant boast
  - c2: pose leopard boast
  - c3: emphasise elephant boast
  - c4: emphasise leopard boast
- 문장 (Int1):
  1. "Elephant boasts loudly about his great strength and size." — c1
  2. "Leopard replies proudly that he runs faster than wind." — c2
  3. "Both animals puff their chests and stare fiercely." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2, c4

## s3 — The observer
- 배경: bg-02
- 등장: tortoise watch [0.5, 0.5]
- 카메라: k1 focus tortoise 1.2x 1500ms
- 연출:
  - c1: enter tortoise from top, pose watch
  - c2: pose tortoise idle
  - c3: emphasise tortoise idle
- 문장 (Int1):
  1. "Tortoise watches quietly from a smooth rock nearby." — c1
  2. "He stays silent while the others argue loudly." — c2
  3. "His shell glints in the gentle morning light." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s4 — The wise words
- 배경: bg-01
- 등장: tortoise speak [0.5, 0.5]; elephant listen [0.2, 0.7]; leopard listen [0.8, 0.7]
- 카메라: k1 zoom-in tortoise 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose tortoise speak
  - c2: react elephant listen
  - c3: react leopard listen
  - c4: pose elephant smile
  - c5: pose leopard smile
- 문장 (Int1):
  1. "Tortoise speaks wise words that calm the angry beasts." — c1, k1
  2. "He tells them to listen and think before acting." — c1, c2, c3
  3. "The friends nodded slowly and understood the gentle lesson." — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s5 — The calm returns
- 배경: bg-01
- 등장: elephant smile [0.3, 0.7]; leopard smile [0.7, 0.7]; tortoise smile [0.5, 0.5]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose elephant smile
  - c2: pose leopard smile
  - c3: pose tortoise smile
- 문장 (Int1):
  1. "Elephant and leopard listen closely and feel calmer now." — c1, c2
  2. "Their loud grumbling stops and peace returns slowly." — k1
  3. "They smile at each other feeling new respect." — c1, c2, c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→k1
- Int2 연결: 1→c1, c2 · 2→c3

## s6 — The friendship
- 배경: bg-01
- 등장: elephant drink [0.3, 0.7]; leopard drink [0.7, 0.7]; tortoise drink [0.5, 0.5]
- 카메라: k1 zoom-out elephant 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose elephant drink
  - c2: pose leopard drink
  - c3: pose tortoise drink
  - c4: react elephant smile
  - c5: react leopard smile
  - c6: react tortoise smile
- 문장 (Int1):
  1. "They become good friends and share the cool water." — c1, c2, c3
  2. "The waterhole stays calm and everyone drinks happily." — c1, c2, c3
  3. "Morning ends with laughter echoing across the savannah." — c4, c5, c6
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c1, c2, c3
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will tortoise say to the loud animals?' · 선택지: 'Shout louder', 'Speak wisely', 'Walk away' · 정답: 'Speak wisely' · 힌트: 'Tortoise is quiet and ancient.'
- i2: tap, after s4 — 'Tap tortoise to hear his wisdom.' · 대상: tortoise · 반응: speak react
- i3: quiz, after s5 — 'What did tortoise tell elephant and leopard to do?' · 선택지: 'Fight each other', 'Listen and think', 'Run away' · 정답: 'Listen and think' · 힌트: 'The words brought calm.'
- i4: tap, after s6 — 'Tap elephant to see him drink.' · 대상: elephant · 반응: drink react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s3 부드러운 바람 소리, s6 웃음 소리

## 일러스트 명세
- 배경 (2장): bg-01 waterhole; bg-02 smooth rock
- 인물 포즈: elephant idle, boast, listen, smile, drink; leopard idle, boast, listen, smile, drink; tortoise idle, watch, speak, smile, drink
- 핵심 사물: 없음
- 총 파일 수: 17개 (상한 24개)
