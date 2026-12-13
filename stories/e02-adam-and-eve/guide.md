# adam-and-eve — Adam and Eve — 연출 가이드

*교훈: God loves us, even when we make wrong choices. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- adam — 외형: 갈색 머리의 남자, 단순한 옷 · 포즈: idle, smile, sad, walk
- eve — 외형: 긴 갈색 머리의 여자, 단순한 옷 · 포즈: idle, smile, sad, eat, walk
- snake — 외형: 초록색 뱀 · 포즈: idle, speak

## 사물 시트
- tree — 상태: fruit
- fruit — 상태: whole → bitten
- light — 상태: glow

## s1 — Adam in the garden
- 배경: bg-01
- 등장: adam idle [0.4, 0.75]; tree fruit [0.7, 0.75]; fruit whole [0.12, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter adam from left, pose idle
  - c2: emphasise tree fruit
  - c3: fx birds singing softly
  - c4: enter fruit from fade
  - c5: react adam
- 문장 (Int1):
  1. "Adam lived in a beautiful garden that God had made." — c1, k1
  2. "There were trees with fruit and a river of water." — c3, k1, c4
  3. "God said, 'Do not eat fruit from that one tree.'" — c2, c5
- Starter 연결: 1→c1 · 2→c2, c5
- Easy 연결: 1→c1, k1 · 2→c2, c4, c5
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2, c4, c5

## s2 — Eve comes
- 배경: bg-02
- 등장: adam idle [0.4, 0.75]; eve idle [0.6, 0.75]
- 카메라: k1 zoom-in eve 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose adam sad
  - c2: enter eve from fade, pose idle
  - c3: pose adam smile
  - c4: pose eve smile
- 문장 (Int1):
  1. "Adam named all the animals, but he felt lonely." — c1
  2. "God saw that Adam needed a helper and friend." — c1
  3. "So God made Eve, and Adam smiled with joy." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c4, k1

## s3 — The snake talks
- 배경: bg-03
- 등장: eve idle [0.4, 0.75]; snake idle [0.65, 0.8]; tree fruit [0.8, 0.75]; fruit whole [0.12, 0.8]
- 카메라: k1 zoom-in snake 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter snake from right, pose idle
  - c2: pose snake speak
  - c3: emphasise tree fruit
  - c4: pose eve idle
  - c5: enter fruit from fade
- 문장 (Int1):
  1. "One day, a snake spoke to Eve by the tree." — c1
  2. "'Did God really say not to eat?' it asked." — c2
  3. "The fruit looked good, and Eve wanted to be wise." — c3, c5
- Starter 연결: 1→c1, c2 · 2→c2, c3, c5
- Easy 연결: 1→c1 · 2→c2, c3, c5
- Int2 연결: 1→c1 · 2→c2, c5 · 3→c3

## s4 — Eating the fruit
- 배경: bg-04
- 등장: eve eat [0.4, 0.75]; adam idle [0.6, 0.75]; fruit whole [0.5, 0.6]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose eve eat
  - c2: move eve to [0.5, 0.75], pose idle
  - c3: pose adam sad
  - c4: pose eve sad
  - c5: emphasise fruit bitten
- 문장 (Int1):
  1. "Eve took some fruit and ate it." — c1, c5, k1
  2. "She gave some to Adam, and he ate too." — c2
  3. "Suddenly they felt ashamed, so they hid from God." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, c5, k1 · 2→c2
- Int2 연결: 1→c1, c5, k1 · 2→c3, c4 · 3→c3, c4

## s5 — God calls them
- 배경: bg-05
- 등장: adam sad [0.4, 0.75]; eve sad [0.6, 0.75]; light glow [0.5, 0.35]
- 카메라: k1 zoom-in light 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter light from fade
  - c2: emphasise light glow
  - c3: pose adam sad
  - c4: fx soft evening breeze
- 문장 (Int1):
  1. "In the cool evening, God called to Adam." — c1, c4
  2. "'Where are you?' God asked in a kind voice." — c2, k1
  3. "Adam said, 'I was afraid, so I hid.'" — c3
- Starter 연결: 1→c3 · 2→c1, c2
- Easy 연결: 1→c3 · 2→c1, c2
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c3

## s6 — Leaving the garden
- 배경: bg-06
- 등장: adam walk [0.35, 0.75]; eve walk [0.55, 0.75]; light glow [0.8, 0.35]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: pose adam sad
  - c2: move adam to [0.2, 0.75], pose walk
  - c3: move eve to [0.35, 0.75], pose walk
  - c4: emphasise light glow
- 문장 (Int1):
  1. "God made clothes of skins for Adam and Eve." — c1
  2. "They had to leave the beautiful garden." — c2, c3, k1
  3. "But God still loved them and stayed near them." — c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c2, c3, c4
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Eve.' · 대상: eve · 반응: smile react
- i2: predict, after s3 — 'Will Eve eat the fruit?' · 선택지: Yes, she will / No, she will not · 정답: Yes, she will · 힌트: The snake is tricking her.
- i3: tap, after s5 — 'Tap the light.' · 대상: light · 반응: glow react
- i4: quiz, after s6 — 'What did God make for Adam and Eve?' · 선택지: clothes / a house · 정답: clothes · 힌트: Think about leaving the garden.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 새소리, s5 저녁 바람 소리

## 일러스트 명세
- 배경 (6장): bg-01 강과 나무가 있는 아름다운 동산; bg-02 동물 발자국이 있는 동산 풀밭; bg-03 큰 나무가 있는 동산; bg-04 나무 그늘이 많은 동산; bg-05 저녁빛 동산; bg-06 동산 밖 언덕과 들판
- 인물 포즈: adam idle, smile, sad, walk; eve idle, smile, sad, eat, walk; snake idle, speak
- 핵심 사물: tree fruit; fruit whole; fruit bitten; light glow
- 총 파일 수: 21개 (상한 24개)
