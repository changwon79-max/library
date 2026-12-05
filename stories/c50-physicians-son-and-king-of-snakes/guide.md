# physicians-son-and-king-of-snakes — The Physician's Son and the King of the Snakes — 연출 가이드

*교훈: Kindness returns, and giving comes back. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- physician's son — 외형: young boy with kind eyes, simple clothes · 포즈: idle, walk, kneel, hold-herb, heal
- king of the snakes — 외형: large regal snake with crown · 포즈: idle, rise, welcome, give-herb
- snake — 외형: slender snake with wounded side · 포즈: hurt, healed, guide, grateful
- villagers — 외형: simple village people · 포즈: sick, cheer

## 사물 시트
- bandage — 상태: clean → wrapped
- herb — 상태: glowing → held → used

## s1 — The wounded snake
- 배경: bg-01
- 등장: physician's son walk [0.2, 0.7]; snake hurt [0.7, 0.7]
- 카메라: k1 zoom-in snake 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter physician's son from left, pose walk
  - c2: move physician's son to [0.4, 0.7], pose idle
  - c3: enter snake from fade, pose hurt
  - c4: emphasise snake hurt
- 문장 (Int1):
  1. "The physician's son walked beside the quiet river." — c1
  2. "He saw a small snake lying hurt on the bank." — c2, c3, k1
  3. "He felt pity for the wounded creature." — c4, c2
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c1, c3, k1 · 2→c4, c2
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c2

## s2 — Bandaging the snake
- 배경: bg-01
- 등장: physician's son kneel [0.4, 0.7]; snake hurt [0.6, 0.7]
- 카메라: k1 focus bandage 1.2x 1500ms
- 연출:
  - c1: pose physician's son kneel
  - c2: fx gentle washing sound
  - c3: pose bandage wrapped
  - c4: react snake grateful
- 문장 (Int1):
  1. "He gently cleaned the snake's cut with water." — c1, c2, k1
  2. "He wrapped a soft bandage around the injury." — c3, k1
  3. "The snake seemed grateful for the care." — c4
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c1, c3, k1 · 2→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3, k1 · 3→c4

## s3 — Guided to the palace
- 배경: bg-02
- 등장: physician's son walk [0.3, 0.7]; snake guide [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter physician's son from left, pose walk
  - c2: enter snake from left, pose guide
  - c3: move physician's son to [0.5, 0.7], pose idle
  - c4: pose snake guide
  - c5: fx warm golden glow
- 문장 (Int1):
  1. "The healed snake led the boy along a hidden path." — c2, c4, k1
  2. "They arrived at a bright palace made of stones." — c3, c5
  3. "The palace glowed with warm light." — c5, c3
- Starter 연결: 1→c2, c4, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3, c5
- Int2 연결: 1→c2, c4, k1 · 2→c3, c5 · 3→c5, c3

## s4 — The king welcomes
- 배경: bg-03
- 등장: king of the snakes rise [0.5, 0.6]; physician's son idle [0.3, 0.7]
- 카메라: k1 zoom-in king of the snakes 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose king of the snakes rise
  - c2: pose king of the snakes welcome
  - c3: move physician's son to [0.4, 0.7], pose kneel
  - c4: emphasise king of the snakes welcome
- 문장 (Int1):
  1. "The king of the snakes greeted the boy with a smile." — c1, c2, k1
  2. "He thanked the boy for saving his subject." — c2, c4
  3. "The king offered a seat beside his throne." — c3
- Starter 연결: 1→c2, k1
- Easy 연결: 1→c2, k1 · 2→c2, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2, c4 · 3→c3

## s5 — The magic herb
- 배경: bg-03
- 등장: king of the snakes give-herb [0.5, 0.6]; physician's son hold-herb [0.4, 0.7]
- 카메라: k1 focus herb 1.2x 1500ms
- 연출:
  - c1: pose king of the snakes give-herb
  - c2: enter herb from fade, pose glowing
  - c3: move herb to [0.5, 0.6], pose held
  - c4: pose physician's son hold-herb
  - c5: emphasise herb glowing
- 문장 (Int1):
  1. "The king handed the boy a glowing herb." — c1, c2, k1
  2. "He said the herb could cure many illnesses." — c1, c5
  3. "The boy accepted the gift with gratitude." — c3, c4
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c1, c5 · 3→c3, c4

## s6 — Healing the village
- 배경: bg-04
- 등장: physician's son hold-herb [0.3, 0.7]; villagers sick [0.6, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter physician's son from left, pose hold-herb
  - c2: enter villagers from right, pose sick
  - c3: pose physician's son heal
  - c4: pose herb used
  - c5: emphasise physician's son heal
  - c6: react villagers cheer
- 문장 (Int1):
  1. "The boy travelled home carrying the precious herb." — c1, k1
  2. "He used the herb to heal sick villagers." — c2, c3, c4
  3. "Everyone praised his kindness and the herb's power." — c5, c6
- Starter 연결: 1→c3, c5
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4 · 3→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'What will the king give the boy?' · 선택지: Gold, A magic herb, A crown · 정답: A magic herb · 힌트: The king is grateful for saving his subject.
- i2: quiz, after s5 — 'What did the king say the herb can do?' · 선택지: Heal any sickness, Make gold, Grant wishes · 정답: Heal any sickness · 힌트: The king explained its power.
- i3: tap, after s1 — 'Tap the snake to see it hurt.' · 대상: snake · 반응: hurt react
- i4: tap, after s5 — 'Tap the herb to see it glow.' · 대상: herb · 반응: glowing react
- i5: tap, after s6 — 'Tap the villagers to see them cheer.' · 대상: villagers · 반응: cheer react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 강물 흐르는 소리, s2 물 씻는 소리, s3 터널 울림, s4 왕궁 분위기, s5 마법 차임, s6 마을 환호

## 일러스트 명세
- 배경 (4장): bg-01 river bank; bg-02 palace entrance hall; bg-03 palace throne room; bg-04 village square
- 인물 포즈: physician's son idle, walk, kneel, hold-herb, heal; king of the snakes idle, rise, welcome, give-herb; snake hurt, healed, guide, grateful; villagers sick, cheer
- 핵심 사물: bandage clean; bandage wrapped; herb glowing; herb held; herb used
- 총 파일 수: 24개 (상한 24개)
