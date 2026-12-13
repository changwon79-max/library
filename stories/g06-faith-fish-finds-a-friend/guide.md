# faith-fish-finds-a-friend — Faith Fish Finds a Friend — 연출 가이드

*교훈: Be the first to say hello. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Faith Fish swims fast."이 나올 때마다 Faith가 지느러미를 펄럭이며 쌩 헤엄치는 포즈(swim)로 통통, 글자 배지 fx "F f — fish!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). F로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- faith — 외형: 작은 주황 물고기, 가늘고 납작한 지느러미, 다정한 얼굴 · 포즈: idle, shy, swim, flip, happy, cheer
- frog — 외형: 초록 개구리, 큰 입 · 포즈: idle, jump, cheer
- fireflies — 외형: 작은 불빛 반딧불이 여러 마리 · 포즈: glow

## 사물 시트
- flower — 찾기 장면 그림: flower · 상태: shown
- fan — 찾기 장면 그림: fan · 상태: shown
- flag — 찾기 장면 그림: flag · 상태: shown
- feather — 찾기 장면 그림: feather · 상태: shown
- football — 찾기 장면 그림: football · 상태: shown

## s1 — Faith the fish
- 배경: bg-01
- 등장: faith idle [0.45, 0.6]
- 카메라: k1 zoom-in faith 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter faith from left, pose idle
  - c2: pose faith shy
- 문장 (Int1):
  1. "Faith is a little orange fish with fine, flat fins." — c1, k1
  2. "She lives in a lake, but she has no friends." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — Frog on a log
- 배경: bg-02
- 등장: faith shy [0.3, 0.64]; frog idle [0.68, 0.55]
- 카메라: k1 zoom-in frog 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise frog idle
  - c2: pose faith shy
  - c3: react faith idle
- 문장 (Int1):
  1. "One day, Faith sees Frog sitting on a floating log." — c1, k1
  2. "'I want a friend,' Faith thinks, but she feels shy." — c2
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — Hello, Frog!
- 배경: bg-02
- 등장: faith swim [0.3, 0.64]; frog idle [0.68, 0.55]
- 카메라: k1 zoom-in frog 1.0x → 1.3x 1500ms
- 연출:
  - c1: move faith to [0.55, 0.62], pose swim
  - c2: react frog idle
  - c3: react faith swim
  - c4: fx F f — fish!
- 문장 (Int1):
  1. "Faith Fish swims fast." — c3, c4
  2. "'Hello, Frog! Can I be your friend?' she asks." — c1, c2
  3. "Frog smiles a big, wide smile." — c2, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c3, c4 · 3→c1, k1
- Int2 연결: 1→c3, c4 · 2→c1, c2 · 3→c2, k1

## s4 — Fun with a friend
- 배경: bg-02
- 등장: faith flip [0.35, 0.56]; frog jump [0.62, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose frog jump
  - c2: pose faith flip
  - c3: fx Splish, splash!
  - c4: react faith swim
  - c5: fx F f — fish!
- 문장 (Int1):
  1. "Frog jumps high, and Faith flips in the air." — c1, c2
  2. "Faith Fish swims fast." — c4, c5
  3. "Having a friend is fun!" — c3, k1
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2 · 2→c4, c5 · 3→c3, k1
- Int2 연결: 1→c1, c2 · 2→c4, c5 · 3→c3, k1

## s5 — Fireflies
- 배경: bg-03
- 등장: faith happy [0.35, 0.64]; frog idle [0.62, 0.55]; fireflies glow [0.5, 0.25]
- 카메라: k1 zoom-out fireflies 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter fireflies from top
  - c2: emphasise fireflies glow
  - c3: react faith happy
  - c4: react faith swim
  - c5: fx F f — fish!
- 문장 (Int1):
  1. "At night, the fireflies come and light up the lake." — c1, c2
  2. "Faith Fish swims fast." — c4, c5
  3. "Now Faith has a family of friends." — c3, k1
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c4, c5 · 3→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5 · 4→c3, k1

## s6 — Find the f things
- 배경: bg-04
- 등장: flower shown [0.18, 0.82]; fan shown [0.36, 0.62]; flag shown [0.55, 0.82]; feather shown [0.72, 0.62]; football shown [0.88, 0.82]; faith idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise flower shown
  - c2: emphasise fan shown
  - c3: emphasise flag shown
  - c4: emphasise feather shown
  - c5: emphasise football shown
  - c6: react faith idle
  - c7: fx Find the f things!
- 문장 (Int1):
  1. "Look around and find things that begin with f." — c6, c7
  2. "There is a flower, a fan, a flag and a feather." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Ff Cheer
- 배경: bg-03
- 등장: faith cheer [0.4, 0.78]; frog cheer [0.68, 0.55]; fireflies glow [0.5, 0.25]; flower shown [0.12, 0.2]; fan shown [0.5, 0.2]; feather shown [0.88, 0.2]
- 카메라: k1 zoom-out faith 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx F f!
  - c2: pose faith cheer
  - c3: emphasise flower shown
  - c4: emphasise fan shown
  - c5: emphasise feather shown
  - c6: react frog cheer
- 문장 (Int1):
  1. "F is for Faith, fast and fine." — c1, c2
  2. "F is for fish, frog and friend." — c1
  3. "F is for fun and fireflies." — c1
  4. "Clap for F and f!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Faith do?' · 선택지: Say hello / Swim away · 정답: Say hello · 힌트: She wants a friend.
- i2: tap, after s4 — 'Tap Frog.' · 대상: frog · 반응: jump react
- i3: tap, after s6 — 'Tap the flower.' · 대상: flower · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with f?' · 선택지: fish / dog / map · 정답: fish · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Faith Fish swims fast."은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- F로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 쌩 헤엄 소리, s4 첨벙첨벙, s5 반짝 소리, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (4장): bg-01 갈대가 있는 조용한 호수 물속과 수면; bg-02 떠 있는 통나무가 있는 호수; bg-03 밤 호수; bg-04 f로 시작하는 물건이 가득한 호숫가
- 인물 포즈: faith idle, shy, swim, flip, happy, cheer; frog idle, jump, cheer; fireflies glow
- 핵심 사물: flower shown; fan shown; flag shown; feather shown; football shown
- s6 찾기 장면: flower, fan, flag, feather, football — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 19개 (상한 24개)
