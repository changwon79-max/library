# sanyu-snails-shell — Sanyu Snail's Shell — 연출 가이드

*교훈: Be happy with who you are. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Sanyu's shell is small."이 나올 때마다 Sanyu의 작은 껍데기가 콩닥 커졌다 작아짐(emphasise), 글자 배지 fx "S s — shell!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). S로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- sanyu — 외형: 작은 달팽이, 줄무늬 나선 껍데기 · 포즈: idle, sad, hide, happy, cheer
- squirrel — 외형: 복슬복슬 꼬리 다람쥐 · 포즈: idle, wet
- sunbird — 외형: 반짝이는 깃털의 태양새 · 포즈: idle, wet

## 사물 시트
- stone — 작고 평평한 돌 · 상태: small
- sun — 찾기 장면 그림: sun · 상태: shown
- sock — 찾기 장면 그림: sock · 상태: shown
- spoon — 찾기 장면 그림: spoon · 상태: shown
- star — 찾기 장면 그림: star · 상태: shown
- sandal — 찾기 장면 그림: sandal · 상태: shown

## s1 — Sanyu the snail
- 배경: bg-01
- 등장: sanyu idle [0.45, 0.84]
- 카메라: k1 zoom-in sanyu 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter sanyu from left, pose idle
  - c2: pose sanyu sad
  - c3: emphasise sanyu
  - c4: fx S s — shell!
- 문장 (Int1):
  1. "Sanyu is a slow little snail with a striped shell." — c1, k1
  2. "Sanyu's shell is small." — c3, c4
  3. "She wishes it was bigger." — c2
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c3, c4, k1
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c2

## s2 — Special friends
- 배경: bg-02
- 등장: sanyu sad [0.3, 0.84]; squirrel idle [0.6, 0.76]; sunbird idle [0.8, 0.4]
- 카메라: k1 pan right 0.25
- 연출:
  - c1: emphasise squirrel idle
  - c2: emphasise sunbird idle
  - c3: pose sanyu sad
  - c4: emphasise sanyu
  - c5: fx S s — shell!
- 문장 (Int1):
  1. "Squirrel has a soft, bushy tail." — c1, k1
  2. "Sunbird has shiny, sparkling feathers." — c2
  3. "Sanyu's shell is small." — c4, c5
- Starter 연결: 1→c3 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2, k1 · 2→c4, c5 · 3→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s3 — A storm!
- 배경: bg-03
- 등장: sanyu idle [0.3, 0.84]; squirrel idle [0.6, 0.76]; sunbird idle [0.8, 0.4]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: fx Whoosh! Crash!
  - c2: move squirrel to [0.86, 0.76]
  - c3: move sunbird to [0.92, 0.3]
  - c4: react sanyu idle
- 문장 (Int1):
  1. "Suddenly, a storm starts." — c1
  2. "The sky turns dark, and strong winds blow." — c4, k1
  3. "Squirrel and Sunbird search for somewhere safe." — c2, c3
- Starter 연결: 1→c1 · 2→c4, k1
- Easy 연결: 1→c1 · 2→c4, k1
- Int2 연결: 1→c1 · 2→c4, k1 · 3→c2, c3

## s4 — Safe and snug
- 배경: bg-03
- 등장: sanyu hide [0.45, 0.86]; stone small [0.48, 0.84]; squirrel wet [0.8, 0.76]; sunbird wet [0.88, 0.4]
- 카메라: k1 zoom-in sanyu 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose sanyu hide
  - c2: emphasise stone small
  - c3: fx Snug!
  - c4: pose squirrel wet
  - c5: emphasise sanyu
  - c6: fx S s — shell!
- 문장 (Int1):
  1. "Sanyu's shell is small." — c5, c6
  2. "Sanyu slides inside and fits under a stone." — c1, c2
  3. "She is safe and snug." — c3, k1
- Starter 연결: 1→c5, c6 · 2→c3, k1
- Easy 연결: 1→c5, c6 · 2→c1 · 3→c2, c3, k1
- Int2 연결: 1→c5, c6 · 2→c1, c2 · 3→c3, k1 · 4→c4

## s5 — A super shell
- 배경: bg-04
- 등장: sanyu happy [0.45, 0.84]; squirrel idle [0.7, 0.76]; sunbird idle [0.82, 0.4]
- 카메라: k1 zoom-out sanyu 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx The sun is shining!
  - c2: pose sanyu happy
- 문장 (Int1):
  1. "Soon the sun shines again." — c1
  2. "Sanyu slides out and smiles." — c2
  3. "'My small shell is super!' she says." — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s6 — Find the s things
- 배경: bg-05
- 등장: sun shown [0.18, 0.82]; sock shown [0.36, 0.62]; spoon shown [0.55, 0.82]; star shown [0.72, 0.62]; sandal shown [0.88, 0.82]; sanyu idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise sun shown
  - c2: emphasise sock shown
  - c3: emphasise spoon shown
  - c4: emphasise star shown
  - c5: emphasise sandal shown
  - c6: react sanyu idle
  - c7: fx Find the s things!
- 문장 (Int1):
  1. "Look around and find things that begin with s." — c6, c7
  2. "There is a sun, a sock, a spoon and a star." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Ss Cheer
- 배경: bg-04
- 등장: sanyu cheer [0.4, 0.78]; squirrel idle [0.66, 0.76]; sunbird idle [0.8, 0.4]; sun shown [0.12, 0.2]; sock shown [0.5, 0.2]; spoon shown [0.88, 0.2]
- 카메라: k1 zoom-out sanyu 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx S s!
  - c2: pose sanyu cheer
  - c3: emphasise sun shown
  - c4: emphasise sock shown
  - c5: emphasise spoon shown
  - c6: react squirrel idle
- 문장 (Int1):
  1. "S is for Sanyu, the snail." — c1, c2
  2. "S is for shell, small and storm." — c1
  3. "S is for safe, snug and sun." — c1, c3
  4. "Clap for S and s!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Squirrel.' · 대상: squirrel · 반응: idle react
- i2: predict, after s3 — 'Where can Sanyu hide?' · 선택지: In her shell / Up a tree · 정답: In her shell · 힌트: Snails carry their homes.
- i3: tap, after s6 — 'Tap the sun.' · 대상: sun · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with s?' · 선택지: map / bed / snail · 정답: snail · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Sanyu's shell is small."은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- S로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 휘잉·우르릉, s4 빗소리 속 조용함, s5 짹짹, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 비 온 뒤 정원 길; bg-02 나무가 있는 정원; bg-03 폭풍 치는 정원; bg-04 햇살 비치는 정원; bg-05 s로 시작하는 물건이 가득한 정원
- 인물 포즈: sanyu idle, sad, hide, happy, cheer; squirrel idle, wet; sunbird idle, wet
- 핵심 사물: stone small; sun shown; sock shown; spoon shown; star shown; sandal shown
- s6 찾기 장면: sun, sock, spoon, star, sandal — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 20개 (상한 24개)
