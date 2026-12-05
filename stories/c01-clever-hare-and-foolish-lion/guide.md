# clever-hare-and-foolish-lion — The Clever Hare and the Foolish Lion — 연출 가이드

*교훈: Wisdom is stronger than strength. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hare — 외형: small hare named Ologwang · 포즈: idle, hop, brave, whisper, cheer
- lion — 외형: huge lion with great paws and mane · 포즈: idle, roar, growl, lean, strike, wet, flee
- animals — 외형: various village animals · 포즈: idle, hide, cheer, tremble

## 사물 시트
- harvest — 상태: full → taken → gone
- water — 상태: still → rippled → splashed

## s1 — Lion arrives
- 배경: bg-01
- 등장: lion idle [0.5, 0.6]; animals idle [0.3, 0.7]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lion from left, pose idle
  - c2: pose lion growl
  - c3: pose harvest taken
  - c4: pose lion roar
- 문장 (Int1):
  1. "One day a big lion came to the animals' village." — c1
  2. "He ate all their food and laughed at them." — c2, c3
  3. "'This food is mine now,' he roared." — c4, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1

## s2 — Animals hide
- 배경: bg-01
- 등장: lion idle [0.5, 0.6]; animals hide [0.3, 0.7]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose animals hide
  - c2: pose lion roar
  - c3: pose animals tremble
  - c4: emphasise lion growl
- 문장 (Int1):
  1. "The frightened animals hid in the tall grass." — c1
  2. "'Bring me more food!' the lion roared." — c2, k1
  3. "Everyone was too afraid to say no." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s3 — Hare steps forward
- 배경: bg-01
- 등장: hare idle [0.2, 0.7]; lion idle [0.6, 0.6]; animals tremble [0.4, 0.7]
- 연출:
  - c1: enter hare from right, pose idle
  - c2: move hare to [0.4, 0.7], pose hop
  - c3: pose hare brave
  - c4: emphasise hare brave
- 문장 (Int1):
  1. "Then little Ologwang the hare stepped forward." — c1, c2
  2. "'I am small but I am brave,' he said." — c3
  3. "'I will stop the lion for you.'" — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s4 — Well trick
- 배경: bg-02
- 등장: hare idle [0.3, 0.5]; lion idle [0.7, 0.5]
- 카메라: k1 zoom-in water 1.0x → 1.3x 1500ms
- 연출:
  - c1: move hare to [0.4, 0.5], pose hop
  - c2: move lion to [0.6, 0.5], pose idle
  - c3: pose hare whisper
  - c4: pose lion lean
- 문장 (Int1):
  1. "Ologwang led the lion to a deep well." — c1, c2
  2. "'A bigger lion lives down there,' he said." — c3
  3. "'He wants to fight you.'" — c4, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3 · 4→c4, k1

## s5 — Reflection
- 배경: bg-02
- 등장: lion lean [0.5, 0.5]; hare idle [0.3, 0.5]
- 카메라: k1 zoom-in water 1.0x → 1.4x 1500ms; k2 zoom-out lion 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose lion lean
  - c2: pose lion roar
  - c3: pose lion strike
  - c4: pose water splashed
  - c5: pose lion wet
- 문장 (Int1):
  1. "The lion looked down and saw his face in the water." — c1, k1
  2. "'Who are you?' he roared at it." — c2
  3. "He hit the water and got very wet." — c3, c4, c5
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4, c5
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4, c5

## s6 — Lion flees
- 배경: bg-01
- 등장: lion wet [0.5, 0.6]; animals cheer [0.3, 0.7]; hare cheer [0.7, 0.7]
- 연출:
  - c1: pose lion flee
  - c2: exit lion to right
  - c3: pose animals cheer
  - c4: pose hare cheer
  - c5: fx cheering sound
- 문장 (Int1):
  1. "The soaked lion was afraid and ran far away." — c1, c2
  2. "The animals came out and danced round Ologwang." — c3, c4
  3. "'You are so clever,' they cheered." — c3, c4, c5
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, c4 · 4→c3, c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'What will the lion see in the well?' · 선택지: A bigger lion, His own reflection, Nothing · 정답: His own reflection · 힌트: The water is still and acts like a mirror.
- i2: tap, after s1 — 'Tap the lion to hear him roar.' · 대상: lion · 반응: roar react
- i3: tap, after s3 — 'Tap the hare to see him look brave.' · 대상: hare · 반응: brave react
- i4: tap, after s6 — 'Tap the animals to hear them cheer.' · 대상: animals · 반응: cheer react
- i5: quiz, after s5 — 'Why did the lion strike the water?' · 선택지: He wanted to drink, He thought it was another lion, He was playing · 정답: He thought it was another lion · 힌트: He roared at his reflection first.

## 오디오
- 내레이션: 영국식 영어, warm and steady voice
- 효과음: s1 lion roar, s4 water ripple, s5 splash, s6 cheering

## 일러스트 명세
- 배경 (2장): bg-01 animals' village; bg-02 deep well
- 인물 포즈: hare idle, hop, brave, whisper, cheer; lion idle, roar, growl, lean, strike, wet, flee; animals idle, hide, cheer, tremble
- 핵심 사물: harvest full; harvest taken; harvest gone; water still; water rippled; water splashed
- 총 파일 수: 24개 (상한 24개)
