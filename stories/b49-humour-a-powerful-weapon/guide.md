# humour-a-powerful-weapon — Humour, a Powerful Weapon — 연출 가이드

*교훈: Humour can win where force cannot. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: 주름진 얼굴을 가진 지혜로운 노인 · 포즈: idle, smile, walk, bow, speak
- king — 외형: 화난 왕이 황금 왕좌에 앉아 있음 · 포즈: idle, angry, frown, laugh, happy
- guard — 외형: 궁전 문지기 · 포즈: idle, fierce, watch

## 사물 시트
- 없음

## s1 — The angry king
- 배경: bg-01
- 등장: king angry [0.5, 0.4]; guard fierce [0.2, 0.6]; guard fierce [0.8, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter king from left, pose angry
  - c2: enter guard from left, pose fierce
  - c3: enter guard from right, pose fierce
  - c4: emphasise king angry
- 문장 (Int1):
  1. "Long ago, a furious king shouted at a quiet town." — c1, c2, c3
  2. "'Your people have made me angry!' he cried." — c4, k1
  3. "'I will punish them all!' said the king." — c4, k1
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4, k1
- Int2 연결: 1→c1, c2 · 2→c4, k1 · 3→c3, c4

## s2 — People seek help
- 배경: bg-02
- 등장: rabbi smile [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter rabbi from right, pose smile
  - c2: pose rabbi smile
- 문장 (Int1):
  1. "The frightened people ran to their wise rabbi." — c1, k1
  2. "'Help us, please!' they begged." — c2
  3. "The old rabbi smiled gently at them." — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1, c2

## s3 — Rabbi walks to palace
- 배경: bg-03
- 등장: rabbi walk [0.2, 0.6]; guard watch [0.7, 0.5]; guard watch [0.8, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter rabbi from left, pose walk
  - c2: move rabbi to [0.5, 0.6], pose walk
  - c3: pose rabbi smile
  - c4: enter guard from right, pose watch
  - c5: enter guard from right, pose watch
  - c6: react guard watch
- 문장 (Int1):
  1. "The rabbi walked calmly to the big palace." — c1, c2, k1
  2. "He wore a warm smile on his face." — c3
  3. "The guards watched the happy old man." — c4, c5, c6
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c4, c6

## s4 — The rabbi's joke
- 배경: bg-01
- 등장: king angry [0.5, 0.4]; rabbi speak [0.3, 0.5]; guard fierce [0.1, 0.6]; guard fierce [0.9, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter king from left, pose angry
  - c2: enter rabbi from right, pose idle
  - c3: pose rabbi speak
  - c4: emphasise rabbi speak
- 문장 (Int1):
  1. "The rabbi did not argue with the king." — c1, c2
  2. "'Let me tell you a funny story,' he said." — c3, k1
  3. "He told the king a very silly joke." — c4, k1
- Starter 연결: 1→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, k1

## s5 — The king laughs
- 배경: bg-01
- 등장: king frown [0.5, 0.4]; rabbi smile [0.3, 0.5]; guard watch [0.1, 0.6]; guard watch [0.9, 0.6]
- 카메라: k1 zoom-in king 1.0x → 1.4x 2000ms
- 연출:
  - c1: pose king frown
  - c2: pose king laugh
  - c3: react king laugh
  - c4: pose rabbi smile
- 문장 (Int1):
  1. "The king tried to keep his angry face." — c1, k1
  2. "Then he burst out laughing, loud and long." — c2, c3, k1
  3. "'Ha ha! You clever old man!' he cried." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3, k1 · 3→c3, c4

## s6 — Forgiveness and wisdom
- 배경: bg-01
- 등장: king happy [0.5, 0.4]; rabbi bow [0.3, 0.5]
- 카메라: k1 zoom-out king 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose king happy
  - c2: pose rabbi bow
  - c3: move rabbi to [0.1, 0.5], pose walk
- 문장 (Int1):
  1. "'I forgive your people,' said the happy king." — c1, k1
  2. "The rabbi bowed and walked home with joy." — c2, c3
  3. "His gentle humour had won the day." — c1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the rabbi's joke make the king laugh?' · 선택지: Yes, No · 정답: Yes · 힌트: The rabbi has a clever plan.
- i2: tap, after s2 — 'Tap the rabbi to see him smile.' · 대상: rabbi · 반응: smile react
- i3: tap, after s5 — 'Tap the king to hear him laugh.' · 대상: king · 반응: laugh react
- i4: quiz, after s6 — 'What did the rabbi use to win?' · 선택지: A sword, A joke, Money · 정답: A joke · 힌트: The king laughed until his anger melted away.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s5 웃음 소리, s6 즐거운 음악

## 일러스트 명세
- 배경 (3장): bg-01 palace throne room; bg-02 village street; bg-03 palace gates
- 인물 포즈: rabbi idle, smile, walk, bow, speak; king idle, angry, frown, laugh, happy; guard idle, fierce, watch
- 핵심 사물: 없음
- 총 파일 수: 16개 (상한 24개)
