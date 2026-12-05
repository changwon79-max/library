# anansi-and-pot-of-wisdom — Anansi and the Pot of Wisdom — 연출 가이드

*교훈: Wisdom must be shared to be worth anything. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Anansi — 외형: 여덟 다리를 가진 거미 · 포즈: idle, boast, carry-pot, climb, slip, angry, shout, drop
- son — 외형: 어린 거미 · 포즈: idle, watch, advise
- people — 외형: 마을 사람들 · 포즈: find

## 사물 시트
- pot — 상태: empty → filled → locked → broken
- wisdom — 상태: gathered → inside-pot → scattered

## s1 — The plan
- 배경: bg-01
- 등장: Anansi idle [0.3, 0.7]
- 카메라: k1 zoom-in Anansi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from left, pose idle
  - c2: pose Anansi boast
- 문장 (Int1):
  1. "Long ago, Anansi the spider lived in Ghana." — c1
  2. "He wanted to keep all the wisdom of the world." — c1
  3. "'Then I will be the cleverest of all,' he said." — c2, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, k1

## s2 — The pot
- 배경: bg-01
- 등장: Anansi carry-pot [0.5, 0.7]; pot filled [0.5, 0.7]
- 카메라: k1 focus pot 1.2x 1200ms
- 연출:
  - c1: enter Anansi from left, pose carry-pot
  - c2: pose pot filled
  - c3: pose pot locked
- 문장 (Int1):
  1. "Anansi found a big pot with a strong lid." — c1
  2. "He put all the wisdom inside and locked it tight." — c2, c3
  3. "'Now nobody can learn but me,' he laughed." — c1, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c1, k1

## s3 — Climbing the tree
- 배경: bg-02
- 등장: Anansi climb [0.3, 0.8]; pot locked [0.3, 0.8]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: move Anansi to [0.3, 0.5], pose climb
  - c2: move pot to [0.3, 0.5]
  - c3: pose Anansi slip
- 문장 (Int1):
  1. "Anansi wanted to hide the pot at the top of a tall tree." — c1
  2. "He tied the pot to his belly and began to climb." — c1, c2
  3. "But the pot was heavy and the climb was hard." — c3, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, k1

## s4 — Son's advice
- 배경: bg-02
- 등장: Anansi slip [0.3, 0.6]; son watch [0.5, 0.3]; pot locked [0.3, 0.6]
- 카메라: k1 focus son 1.2x 1000ms
- 연출:
  - c1: pose Anansi slip
  - c2: enter son from bottom, pose watch
  - c3: pose son advise
- 문장 (Int1):
  1. "Anansi slipped again and again on the smooth bark." — c1
  2. "His son watched from below and called out." — c2
  3. "'Father, tie the pot on your back instead,' he said." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2 · 4→c3, k1

## s5 — The pot breaks
- 배경: bg-02
- 등장: Anansi angry [0.4, 0.5]; son idle [0.6, 0.3]; pot locked [0.4, 0.5]
- 카메라: k1 zoom-out pot 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Anansi angry
  - c2: pose Anansi shout
  - c3: pose pot broken
  - c4: fx crash sound
- 문장 (Int1):
  1. "Anansi grew angry because his son had been so clever." — c1
  2. "He shouted and let the pot fall." — c2
  3. "Crash! The pot broke open on the ground." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s6 — Wisdom scatters
- 배경: bg-03
- 등장: wisdom scattered [0.5, 0.5]; people find [0.3, 0.6]
- 카메라: k1 pan right 0.5
- 연출:
  - c1: pose wisdom scattered
  - c2: enter people from fade, pose find
  - c3: fx wind sound
- 문장 (Int1):
  1. "The wisdom flew out and scattered all over the world." — c1, c3
  2. "People everywhere found a little piece and learned from it." — c2
  3. "Wisdom must be shared to be worth anything." — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Anansi reach the top of the tree?' · 선택지: Yes, No · 정답: No · 힌트: The pot is too heavy for him to climb.
- i2: tap, after s2 — 'Tap the pot to see it lock.' · 대상: pot · 반응: locked react
- i3: tap, after s5 — 'Tap the broken pot to see wisdom fly.' · 대상: wisdom · 반응: scattered react
- i4: quiz, after s6 — 'What happened to the wisdom?' · 선택지: It stayed in the pot, It scattered everywhere, It disappeared · 정답: It scattered everywhere

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 이야기꾼 같은 목소리
- 효과음: s5 충돌 소리, s6 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 green hills of Ghana; bg-02 tall tree trunk; bg-03 world villages and rivers
- 인물 포즈: Anansi idle, boast, carry-pot, climb, slip, angry, shout, drop; son idle, watch, advise; people find
- 핵심 사물: pot empty; pot filled; pot locked; pot broken; wisdom gathered; wisdom inside-pot; wisdom scattered
- 총 파일 수: 22개 (상한 24개)
