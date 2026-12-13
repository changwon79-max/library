# opio-ostrich-and-the-orange — Opio Ostrich and the Orange — 연출 가이드

*교훈: Good ideas from friends can help us. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "On and on, Opio!"이 나올 때마다 Opio가 긴 목을 쭉 뻗는 포즈(stretch)로 통통, 글자 배지 fx "O o — orange!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). O로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- opio — 외형: 타조, 길고 긴 목, 튼튼한 다리 · 포즈: idle, stretch, tiptoe, happy, cheer
- otter — 외형: 수달, 영리한 얼굴 · 포즈: idea
- ox — 외형: 힘센 황소 · 포즈: shake

## 사물 시트
- orange — 크고 둥근 오렌지 · 상태: high, fallen
- olive — 찾기 장면 그림: olive · 상태: shown
- octopus — 찾기 장면 그림: octopus · 상태: shown

## s1 — Opio the ostrich
- 배경: bg-01
- 등장: opio idle [0.45, 0.72]
- 카메라: k1 zoom-in opio 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter opio from left, pose idle
  - c2: react opio happy
- 문장 (Int1):
  1. "Opio is an ostrich with a long, long neck." — c1, k1
  2. "Oranges are his favourite food." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s2 — One orange at the top
- 배경: bg-02
- 등장: opio stretch [0.4, 0.72]; orange high [0.6, 0.14]
- 카메라: k1 zoom-in orange 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise orange high
  - c2: pose opio stretch
  - c3: react opio stretch
  - c4: fx O o — orange!
- 문장 (Int1):
  1. "One big orange hangs at the top of the tree." — c1, k1
  2. "Opio stretches his neck up and up." — c2
  3. "On and on, Opio!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s3 — Too high
- 배경: bg-02
- 등장: opio tiptoe [0.4, 0.72]; orange high [0.6, 0.14]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: pose opio tiptoe
  - c2: fx Oh dear!
  - c3: react opio stretch
  - c4: fx O o — orange!
- 문장 (Int1):
  1. "But the orange is still too high." — c1, k1
  2. "On and on, Opio!" — c3, c4
  3. "'Oh dear, oh dear!' says Opio." — c2
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c3, c4 · 3→c2

## s4 — Otter's idea
- 배경: bg-03
- 등장: opio idle [0.3, 0.72]; otter idea [0.58, 0.84]; ox shake [0.84, 0.76]
- 카메라: k1 zoom-in otter 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter otter from fade, pose idea
  - c2: emphasise otter idea
  - c3: enter ox from right
- 문장 (Int1):
  1. "Otter comes out of the pond." — c1
  2. "'I have an idea,' she says." — c2, k1
  3. "'Ox can shake the tree!'" — c3
- Starter 연결: 1→c1, c2, k1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s5 — Ox shakes the tree
- 배경: bg-02
- 등장: opio happy [0.28, 0.72]; otter idea [0.44, 0.84]; ox shake [0.62, 0.76]; orange high [0.6, 0.14]
- 카메라: k1 zoom-out opio 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose ox shake
  - c2: move orange to [0.5, 0.86], pose fallen
  - c3: react opio happy
  - c4: react opio stretch
  - c5: fx O o — orange!
- 문장 (Int1):
  1. "Ox shakes the tree, and the oranges drop off." — c1, c2
  2. "Opio shares them with Otter and Ox." — c3, k1
  3. "On and on, Opio!" — c4, c5
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2 · 2→c4, c5 · 3→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3 · 4→c4, c5

## s6 — Find the o things
- 배경: bg-04
- 등장: olive shown [0.18, 0.82]; octopus shown [0.36, 0.62]; opio idle [0.08, 0.8]; ox shake [0.72, 0.62]; otter idea [0.88, 0.82]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise olive shown
  - c2: emphasise octopus shown
  - c3: emphasise ox shake
  - c4: emphasise otter idea
  - c5: react opio idle
  - c6: fx Find the o things!
- 문장 (Int1):
  1. "Look around and find things that begin with o." — c5, c6
  2. "There is an ox, an otter, an olive and an octopus." — c1, c2, k1
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c5, c6 · 2→c1, c2, k1

## s7 — Oo Cheer
- 배경: bg-02
- 등장: opio cheer [0.4, 0.78]; otter idea [0.62, 0.84]; ox shake [0.82, 0.76]; orange high [0.12, 0.2]; olive shown [0.5, 0.2]; octopus shown [0.88, 0.2]
- 카메라: k1 zoom-out opio 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx O o!
  - c2: pose opio cheer
  - c3: emphasise orange high
  - c4: emphasise olive shown
  - c5: emphasise octopus shown
  - c6: react otter idea
- 문장 (Int1):
  1. "O is for Opio, the ostrich." — c1, c2
  2. "O is for orange, on and off." — c1, c3
  3. "O is for otter and ox." — c1
  4. "Clap for O and o!" — c6, k1
- Starter 연결: 1→c1, c2, c3 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1 · 4→c1, c4, c5 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the orange.' · 대상: orange · 반응: high react
- i2: predict, after s3 — 'How can Opio get the orange?' · 선택지: Ask a friend for help / Fly up · 정답: Ask a friend for help · 힌트: Friends have good ideas.
- i3: tap, after s6 — 'Tap the olive.' · 대상: olive · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with o?' · 선택지: orange / bed / sun · 정답: orange · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "On and on, Opio!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- O로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 아이고, s5 흔들흔들·툭툭 떨어지는 소리, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (4장): bg-01 오렌지 과수원; bg-02 아주 키 큰 오렌지 나무; bg-03 과수원 옆 연못; bg-04 o로 시작하는 것이 있는 과수원과 연못
- 인물 포즈: opio idle, stretch, tiptoe, happy, cheer; otter idea; ox shake
- 핵심 사물: orange high, fallen; olive shown; octopus shown
- s6 찾기 장면: olive, octopus — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 15개 (상한 24개)
