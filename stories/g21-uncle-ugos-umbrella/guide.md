# uncle-ugos-umbrella — Uncle Ugo's Umbrella — 연출 가이드

*교훈: Share what you have with others. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Under the umbrella!"이 나올 때마다 우산 아래 동물들이 보송보송 웃으며 통통(dry), s3에서는 Ugo가 우산을 펴며 통통(open), 글자 배지 fx "U u — umbrella!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). U로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- ugo — 외형: 나이 든 코뿔새 Uncle Ugo, 큰 굽은 부리, 줄무늬 큰 우산 · 포즈: idle, open, call, happy, cheer
- animals — 외형: 마을 동물들 무리 (염소·닭·토끼 등) · 포즈: laugh, wet, dry, cheer

## 사물 시트
- rain — 굵은 빗줄기 · 상태: fall
- umbrellas — 찾기 장면 그림: 알록달록 우산 몇 개 · 상태: shown
- umpire — 찾기 장면 그림: umpire · 상태: shown
- upside-down-cup — 찾기 장면 그림: 거꾸로 엎어 놓은 컵 · 상태: shown

## s1 — Uncle Ugo
- 배경: bg-01
- 등장: ugo idle [0.45, 0.76]
- 카메라: k1 zoom-in ugo 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ugo from right, pose idle
  - c2: emphasise ugo idle
- 문장 (Int1):
  1. "Uncle Ugo is an old hornbill with an umbrella." — c1, c2, k1
  2. "He carries it up and down, even under the sun." — c2
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1, c2, k1 · 2→c2

## s2 — Why an umbrella?
- 배경: bg-01
- 등장: ugo idle [0.3, 0.76]; animals laugh [0.7, 0.8]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose animals laugh
  - c2: react ugo happy
- 문장 (Int1):
  1. "The other animals laugh at Uncle Ugo." — c1, k1
  2. "'Why do you need an umbrella? It is sunny!' they say." — c1
  3. "Uncle Ugo is not upset." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s3 — Up goes the umbrella!
- 배경: bg-02
- 등장: ugo open [0.45, 0.76]; rain fall [0.5, 0.3]; animals wet [0.82, 0.8]
- 카메라: k1 zoom-in ugo 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rain from top
  - c2: pose ugo open
  - c3: pose animals wet
  - c4: react ugo open
  - c5: fx U u — umbrella!
- 문장 (Int1):
  1. "Suddenly, dark clouds come up, and the rain pours down." — c1, c3
  2. "Up goes Uncle Ugo's umbrella!" — c2, k1
  3. "Under the umbrella!" — c4, c5
- Starter 연결: 1→c1, c2, k1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c4, c5
- Int2 연결: 1→c1, c3 · 2→c2, k1 · 3→c4, c5

## s4 — Come under!
- 배경: bg-02
- 등장: ugo call [0.4, 0.76]; rain fall [0.5, 0.3]; animals wet [0.82, 0.8]
- 카메라: k1 zoom-out ugo 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose ugo call
  - c2: move animals to [0.52, 0.82], pose dry
  - c3: react animals dry
  - c4: fx U u — umbrella!
- 문장 (Int1):
  1. "'Come under, everyone!' calls Uncle Ugo." — c1, k1
  2. "The unhappy, wet animals hurry under it." — c2
  3. "Under the umbrella!" — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s5 — Sharing the umbrella
- 배경: bg-03
- 등장: ugo happy [0.45, 0.76]; animals dry [0.62, 0.82]
- 카메라: k1 zoom-out ugo 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx The rain stops!
  - c2: pose animals dry
  - c3: react ugo happy
  - c4: react animals dry
  - c5: fx U u — umbrella!
- 문장 (Int1):
  1. "They all stay snug and dry until the rain stops." — c1
  2. "'Thank you, Uncle Ugo! We are sorry we laughed,' they say." — c2
  3. "Under the umbrella!" — c4, c5, k1
- Starter 연결: 1→c4, c5 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2 · 3→c4, c5, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1 · 4→c4, c5

## s6 — Find the u things
- 배경: bg-04
- 등장: umbrellas shown [0.18, 0.82]; umpire shown [0.36, 0.62]; upside-down-cup shown [0.55, 0.82]; ugo idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise umbrellas shown
  - c2: emphasise umpire shown
  - c3: emphasise upside-down-cup shown
  - c4: react ugo idle
  - c5: fx Find the u things!
- 문장 (Int1):
  1. "Look around and find things that begin with u." — c4, c5
  2. "There are umbrellas, an umpire and an upside-down cup." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c4, c5 · 2→c1, c2, k1

## s7 — Uu Cheer
- 배경: bg-03
- 등장: ugo cheer [0.4, 0.78]; animals cheer [0.68, 0.82]; umpire shown [0.5, 0.2]
- 카메라: k1 zoom-out ugo 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx U u!
  - c2: pose ugo cheer
  - c3: emphasise umpire shown
  - c4: react animals cheer
- 문장 (Int1):
  1. "U is for Uncle Ugo and his umbrella." — c1, c2
  2. "U is for up and under." — c1
  3. "U is for upset and until." — c1
  4. "Clap for U and u!" — c4, k1
- Starter 연결: 1→c1, c2 · 2→c4, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c4, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3 · 5→c4, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Why does Uncle Ugo carry an umbrella?' · 선택지: It might rain / It is a hat · 정답: It might rain · 힌트: Look at the sky.
- i2: tap, after s4 — 'Tap Uncle Ugo.' · 대상: ugo · 반응: call react
- i3: tap, after s6 — 'Tap the umbrellas.' · 대상: umbrellas · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with u?' · 선택지: umbrella / cat / dog · 정답: umbrella · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Under the umbrella!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- U로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 깔깔 웃음, s3 우르릉·쏴아, s4 후다닥, s5 짹짹, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (4장): bg-01 해 쨍한 마을 길; bg-02 먹구름과 비 오는 마을; bg-03 비 그친 마을; bg-04 u로 시작하는 것이 있는 마을
- 인물 포즈: ugo idle, open, call, happy, cheer; animals laugh, wet, dry, cheer
- 핵심 사물: rain fall; umbrellas shown; umpire shown; upside-down-cup shown
- s6 찾기 장면: umbrellas, umpire, upside-down-cup — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 17개 (상한 24개)
