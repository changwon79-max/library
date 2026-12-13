# hamu-hippos-hat — Hamu Hippo's Hat — 연출 가이드

*교훈: Slow down and look carefully. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Has anyone seen my hat?"이 나올 때마다 Hamu가 두 손을 벌리고 묻는 포즈(ask)로 통통 — 모자는 내내 머리 위에 있음, 글자 배지 fx "H h — hat!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). H로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- hamu — 외형: 회색 하마, 빨간 리본 달린 큰 밀짚모자를 모든 포즈에서 머리에 쓰고 있음 (아이들이 먼저 알아채게) · 포즈: idle, ask, hurry, hot, laugh, cheer
- hen — 외형: 갈색 암탉 · 포즈: idle, shake
- hare — 외형: 긴 귀 산토끼 · 포즈: shake
- hornbill — 외형: 나뭇가지 위 코뿔새 · 포즈: idle, laugh

## 사물 시트
- house — 찾기 장면 그림: house · 상태: shown
- horse — 찾기 장면 그림: horse · 상태: shown
- hammer — 찾기 장면 그림: hammer · 상태: shown
- honey — 찾기 장면 그림: honey · 상태: shown
- helicopter — 찾기 장면 그림: helicopter · 상태: shown

## s1 — Hamu and her hat
- 배경: bg-01
- 등장: hamu idle [0.45, 0.76]
- 카메라: k1 zoom-in hamu 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hamu from right, pose idle
  - c2: emphasise hamu idle
- 문장 (Int1):
  1. "Hamu Hippo has a huge straw hat." — c1, c2, k1
  2. "She wears it every day to keep her head cool." — c2
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c2
- Int2 연결: 1→c1, c2, k1 · 2→c2

## s2 — Where is my hat?
- 배경: bg-02
- 등장: hamu hurry [0.22, 0.78]; hen idle [0.72, 0.8]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move hamu to [0.45, 0.78], pose hurry
  - c2: pose hamu ask
  - c3: emphasise hen idle
  - c4: react hamu ask
  - c5: fx H h — hat!
- 문장 (Int1):
  1. "One hot morning, Hamu cannot find her hat." — c2
  2. "She hurries to the hen house." — c1, c3, k1
  3. "Has anyone seen my hat?" — c4, c5
- Starter 연결: 1→c2, c3, k1 · 2→c4, c5
- Easy 연결: 1→c2 · 2→c1, c3, k1 · 3→c4, c5
- Int2 연결: 1→c2 · 2→c1, c3, k1 · 3→c4, c5

## s3 — In the hut
- 배경: bg-03
- 등장: hamu ask [0.36, 0.78]; hen shake [0.14, 0.8]; hare shake [0.74, 0.8]
- 카메라: k1 zoom-in hare 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose hen shake
  - c2: fx Rustle, rustle!
  - c3: enter hare from right, pose shake
  - c4: react hamu ask
  - c5: fx H h — hat!
- 문장 (Int1):
  1. "Hen shakes her head." — c1
  2. "Hamu hunts in the hay behind the hut and asks Hare." — c2, c3, k1
  3. "Has anyone seen my hat?" — c4, c5
- Starter 연결: 1→c3, c2 · 2→c4, c5, k1
- Easy 연결: 1→c3, c1 · 2→c2 · 3→c4, c5, k1
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5

## s4 — Up the hill
- 배경: bg-04
- 등장: hamu hot [0.3, 0.82]; hare shake [0.12, 0.82]; hornbill idle [0.76, 0.36]
- 카메라: k1 zoom-in hornbill 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose hare shake
  - c2: move hamu to [0.55, 0.74], pose hot
  - c3: emphasise hornbill idle
  - c4: react hamu ask
  - c5: fx H h — hat!
- 문장 (Int1):
  1. "Hare shakes his head too." — c1
  2. "Hot and huffing, Hamu climbs the hill to Hornbill." — c2, c3, k1
  3. "Has anyone seen my hat?" — c4, c5
- Starter 연결: 1→c2 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4, c5

## s5 — On her head!
- 배경: bg-04
- 등장: hamu ask [0.5, 0.74]; hornbill laugh [0.76, 0.36]
- 카메라: k1 zoom-in hamu 1.0x → 1.5x 1500ms
- 연출:
  - c1: pose hornbill laugh
  - c2: emphasise hamu ask
  - c3: pose hamu laugh
- 문장 (Int1):
  1. "Hornbill laughs, 'Ha, ha, ha!'" — c1
  2. "'Hamu, your hat is on your head!'" — c2, k1
  3. "Hamu feels her head and laughs too." — c1, c2, c3
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c1, c2, k1 · 3→c1, c2, c3

## s6 — Find the h things
- 배경: bg-05
- 등장: house shown [0.18, 0.82]; horse shown [0.36, 0.62]; hammer shown [0.55, 0.82]; honey shown [0.72, 0.62]; helicopter shown [0.88, 0.82]; hamu idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise house shown
  - c2: emphasise horse shown
  - c3: emphasise hammer shown
  - c4: emphasise honey shown
  - c5: emphasise helicopter shown
  - c6: react hamu idle
  - c7: fx Find the h things!
- 문장 (Int1):
  1. "Look around and find things that begin with h." — c6, c7
  2. "There is a house, a horse, a hammer and honey." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Hh Cheer
- 배경: bg-04
- 등장: hamu cheer [0.4, 0.78]; hen idle [0.64, 0.82]; hare shake [0.8, 0.82]; hornbill laugh [0.76, 0.36]; honey shown [0.5, 0.2]
- 카메라: k1 zoom-out hamu 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx H h!
  - c2: pose hamu cheer
  - c3: emphasise honey shown
  - c4: react hornbill laugh
- 문장 (Int1):
  1. "H is for Hamu, the hippo." — c1, c2
  2. "H is for hat, head and hill." — c1
  3. "H is for hen and hare." — c1
  4. "Clap for H and h!" — c4, k1
- Starter 연결: 1→c1, c2 · 2→c4, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c4, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3 · 5→c4, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Hen.' · 대상: hen · 반응: idle react
- i2: predict, after s4 — 'Where is the hat?' · 선택지: On her head / In the river · 정답: On her head · 힌트: Look at Hamu.
- i3: tap, after s6 — 'Tap the house.' · 대상: house · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with h?' · 선택지: ten / hat / cup · 정답: hat · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Has anyone seen my hat?"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- H로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 꼬꼬댁, s3 바스락, s4 헉헉, s5 하하하 웃음, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 뜨거운 날 강가; bg-02 닭장; bg-03 건초가 쌓인 오두막; bg-04 높은 언덕 위 나무; bg-05 h로 시작하는 물건이 가득한 농장
- 인물 포즈: hamu idle, ask, hurry, hot, laugh, cheer; hen idle, shake; hare shake; hornbill idle, laugh
- 핵심 사물: house shown; horse shown; hammer shown; honey shown; helicopter shown
- s6 찾기 장면: house, horse, hammer, honey, helicopter — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 21개 (상한 24개)
