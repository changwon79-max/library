# zacchaeus-in-the-tree — Zacchaeus in the Tree — 연출 가이드

*교훈: Jesus loves everyone and changes hearts. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 베이지 옷과 파란 겉옷 · 포즈: idle, walk, look-up, smile
- zacchaeus — 외형: 작은 키의 남자, 좋은 옷 · 포즈: stand, climb-tree, come-down, share
- crowd — 외형: 길가의 많은 사람들 · 포즈: stand, grumble, cheer

## 사물 시트
- tree — 상태: empty → occupied
- money-bag — 상태: full → shared

## s1 — A rich man in Jericho
- 배경: bg-01
- 등장: zacchaeus stand [0.45, 0.78]; crowd stand [0.7, 0.8]; jesus idle [0.12, 0.79]
- 카메라: k1 zoom-in zacchaeus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose zacchaeus stand
  - c2: fx crowd gathering sounds
  - c3: enter jesus from left, pose idle
- 문장 (Int1):
  1. "In Jericho lived a rich man named Zacchaeus." — c1, k1
  2. "He collected taxes and had lots of money." — c1
  3. "He wanted to see who Jesus was." — c1, c2, c3
- Starter 연결: 1→c1, k1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c1, c2, c3

## s2 — Up the tree
- 배경: bg-01
- 등장: zacchaeus climb-tree [0.55, 0.5]; tree occupied [0.55, 0.65]; crowd stand [0.8, 0.82]; jesus idle [0.12, 0.66]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: pose crowd stand
  - c2: move zacchaeus to [0.55, 0.45], pose climb-tree
  - c3: enter jesus from left, pose idle
- 문장 (Int1):
  1. "But Zacchaeus was short and could not see." — c1
  2. "The crowd stood tall in front of him." — c1
  3. "He ran ahead and climbed a sycamore tree." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2

## s3 — Come down, Zacchaeus
- 배경: bg-01
- 등장: jesus look-up [0.45, 0.78]; zacchaeus climb-tree [0.58, 0.45]
- 카메라: k1 zoom-in zacchaeus 1.0x → 1.3x 1200ms
- 연출:
  - c1: enter jesus from left, pose walk
  - c2: pose jesus look-up
  - c3: pose jesus smile
- 문장 (Int1):
  1. "When Jesus reached the tree, he looked up." — c1, c2
  2. "'Zacchaeus, come down at once,' he called." — c2
  3. "'I must stay at your house today.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3

## s4 — A joyful welcome
- 배경: bg-02
- 등장: zacchaeus come-down [0.45, 0.78]; jesus idle [0.6, 0.75]; crowd grumble [0.82, 0.82]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: move zacchaeus to [0.45, 0.78], pose come-down
  - c2: pose jesus smile
  - c3: pose crowd grumble
- 문장 (Int1):
  1. "Zacchaeus climbed down as fast as he could." — c1, k1
  2. "He welcomed Jesus into his house with joy." — c2
  3. "Some people grumbled, 'He eats with sinners.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Sharing his money
- 배경: bg-02
- 등장: zacchaeus share [0.45, 0.78]; money-bag shared [0.58, 0.82]; jesus idle [0.68, 0.75]
- 카메라: k1 zoom-in zacchaeus 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose zacchaeus stand
  - c2: pose zacchaeus share
  - c3: emphasise money-bag shared
- 문장 (Int1):
  1. "At his house, Zacchaeus stood up bravely." — c1, k1
  2. "'I give half my money to the poor.'" — c2
  3. "'Anyone I cheated, I will pay back four times.'" — c2, c3
- Starter 연결: 1→c2, k1 · 2→c2
- Easy 연결: 1→c2, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s6 — Found by love
- 배경: bg-02
- 등장: jesus smile [0.55, 0.75]; zacchaeus share [0.42, 0.78]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus smile
  - c2: react zacchaeus share
- 문장 (Int1):
  1. "Jesus said, 'Today salvation has come to this house.'" — c1
  2. "Zacchaeus was lost, but now he was found." — c2, k1
  3. "Jesus came to seek and save the lost." — c1
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Zacchaeus in the tree.' · 대상: zacchaeus · 반응: climb-tree react
- i2: predict, after s3 — 'What will Zacchaeus do?' · 선택지: come down quickly / stay hidden in the tree · 정답: come down quickly · 힌트: Jesus called his name.
- i3: tap, after s5 — 'Tap the money bag.' · 대상: money-bag · 반응: shared react
- i4: quiz, after s6 — 'Why did Zacchaeus climb the tree?' · 선택지: he was too short to see Jesus / he wanted to pick fruit · 정답: he was too short to see Jesus · 힌트: Think about the tall crowd.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 군중 소리, s4 수군거림

## 일러스트 명세
- 배경 (2장): bg-01 여리고 마을 길과 큰 나무; bg-02 삭개오의 집 안
- 인물 포즈: jesus idle, walk, look-up, smile; zacchaeus stand, climb-tree, come-down, share; crowd stand, grumble, cheer
- 핵심 사물: tree empty; tree occupied; money-bag full; money-bag shared
- 총 파일 수: 17개 (상한 24개)
