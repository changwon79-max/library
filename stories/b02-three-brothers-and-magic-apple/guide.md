# three-brothers-and-magic-apple — The Three Brothers and the Magic Apple — 연출 가이드

*교훈: Wisdom is better than strength. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- three brothers — 외형: three young men standing together · 포즈: together, arguing, strongest-forward, wisest-forward, helping, united
- father — 외형: elderly man · 포즈: giving, idle
- villagers — 외형: simple village folk · 포즈: sick, healed, cheering

## 사물 시트
- magic-apple — 상태: whole → glowing → rolling → shared → used

## s1 — Father gives apple
- 배경: bg-01
- 등장: father giving [0.5, 0.5]; three brothers together [0.5, 0.7]; magic-apple whole [0.5, 0.4]
- 카메라: k1 zoom-in magic-apple 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter father from left, pose giving
  - c2: enter three brothers from right, pose together
  - c3: enter magic-apple from top, pose whole
  - c4: pose magic-apple glowing
  - c5: emphasise magic-apple glowing
- 문장 (Int1):
  1. "Father kindly gave a shining magic apple to his three sons." — c1, c2, c3
  2. "The apple could heal any illness instantly for everyone." — c4
  3. "The apple glowed with a gentle light." — c5, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c5, k1

## s2 — Brothers argue
- 배경: bg-01
- 등장: three brothers arguing [0.5, 0.6]; magic-apple glowing [0.5, 0.4]
- 연출:
  - c1: pose three brothers arguing
  - c2: move three brothers to [0.3, 0.6], pose strongest-forward
  - c3: move three brothers to [0.7, 0.6], pose wisest-forward
  - c4: emphasise magic-apple glowing
- 문장 (Int1):
  1. "The brothers argued loudly about who should keep it." — c1
  2. "Each brother wanted the apple for his own purpose." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s3 — Strongest brother tries force
- 배경: bg-01
- 등장: three brothers strongest-forward [0.3, 0.6]; magic-apple rolling [0.5, 0.5]
- 연출:
  - c1: pose three brothers strongest-forward
  - c2: move magic-apple to [0.7, 0.5], pose rolling
  - c3: pose three brothers arguing
  - c4: fx apple rolling sound
- 문장 (Int1):
  1. "The strongest brother tried to seize the apple forcefully." — c1
  2. "He pushed his brothers away with great strength." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c2, c4

## s4 — Wisest suggests sharing
- 배경: bg-01
- 등장: three brothers wisest-forward [0.5, 0.6]; three brothers strongest-forward [0.3, 0.6]; three brothers together [0.7, 0.6]
- 카메라: k1 focus three brothers 1.2x 1500ms
- 연출:
  - c1: pose three brothers wisest-forward
  - c2: pose three brothers wisest-forward
  - c3: react three brothers arguing
  - c4: react three brothers together
  - c5: pose magic-apple shared
- 문장 (Int1):
  1. "The wisest brother suggested they share the apple fairly." — c1
  2. "'Let us share it,' said the wisest brother." — c2
  3. "Sharing the apple would help everyone in the village." — c3, c5, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5

## s5 — Brothers help villagers
- 배경: bg-02
- 등장: three brothers helping [0.3, 0.7]; three brothers helping [0.5, 0.7]; three brothers helping [0.7, 0.7]; villagers sick [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move three brothers to [0.3, 0.6], pose helping
  - c2: move three brothers to [0.5, 0.6], pose helping
  - c3: move three brothers to [0.7, 0.6], pose helping
  - c4: pose magic-apple used
  - c5: react villagers healed
  - c6: react villagers cheering
- 문장 (Int1):
  1. "They used the apple to heal many sick villagers." — c1, c4, k1
  2. "The grateful village thanked the three brothers warmly." — c5, c6
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c4 · 2→c5
- Int2 연결: 1→c1, c4, k1 · 2→c5, c6

## s6 — Wisdom triumphs
- 배경: bg-01
- 등장: three brothers wisest-forward [0.5, 0.6]; three brothers strongest-forward [0.3, 0.6]; three brothers united [0.7, 0.6]; villagers cheering [0.5, 0.4]
- 카메라: k1 zoom-out three brothers 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose three brothers wisest-forward
  - c2: pose three brothers strongest-forward
  - c3: pose three brothers united
  - c4: react villagers cheering
  - c5: emphasise magic-apple used
- 문장 (Int1):
  1. "Wisdom finally triumphed over strength in the end." — c1, k1
  2. "The brothers lived happily together for many years." — c2, c3
  3. "Peace came back to their home." — c4, c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the strongest brother succeed in taking the apple?' · 선택지: Yes, No · 정답: No · 힌트: The apple slips from his grasp.
- i2: quiz, after s4 — 'What did the wisest brother propose?' · 선택지: Fight for it, Share it fairly, Hide it away · 정답: Share it fairly · 힌트: He spoke calmly to his brothers.
- i3: tap, after s5 — 'Tap the villagers to see them celebrate.' · 대상: villagers · 반응: cheering react
- i4: tap, after s6 — 'Tap the brothers to see their happy reunion.' · 대상: three brothers · 반응: united react

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s3 힘겨루기 소리, s5 치유 마법 소리, s6 평화로운 종소리

## 일러스트 명세
- 배경 (2장): bg-01 home interior; bg-02 village square
- 인물 포즈: three brothers together, arguing, strongest-forward, wisest-forward, helping, united; father giving, idle; villagers sick, healed, cheering
- 핵심 사물: magic-apple whole; magic-apple glowing; magic-apple rolling; magic-apple shared; magic-apple used
- 총 파일 수: 18개 (상한 24개)
