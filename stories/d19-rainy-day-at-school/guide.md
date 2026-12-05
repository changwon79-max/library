# rainy-day-at-school — The Rainy Day at School — 연출 가이드

*교훈: Friends share the rain. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀 · 포즈: hold-bag, smile, open-umbrella, walk, point
- Opolot — 외형: 소년 · 포즈: idle, sad, walk, laugh
- Auma — 외형: 소녀 · 포즈: idle, sad, walk
- Madam Rose — 외형: 교사 · 포즈: teach, shut-window
- Children — 외형: 아이들 무리 · 포즈: idle, wait
- Jajja — 외형: 할머니 · 포즈: smile, hug

## 사물 시트
- window — 상태: open → shut
- umbrella — 상태: folded → open
- cloth-bag — 상태: contains-umbrella → empty
- mango-tree — 상태: dripping

## s1 — Morning clouds
- 배경: bg-01
- 등장: Madam Rose teach [0.3, 0.5]; Akello smile [0.2, 0.6]; Opolot idle [0.4, 0.6]; Auma idle [0.5, 0.6]; Children idle [0.5, 0.4]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose Madam Rose shut-window
  - c2: fx rain drumming
  - c4: emphasise Madam Rose teach
- 문장 (Int1):
  1. "Dark clouds gathered over the school during morning lessons." — k1
  2. "Soon rain fell hard on the tin roof." — c1, c2
  3. "'The rainy season is here,' said Madam Rose." — c4
- Starter 연결: 1→k1 · 2→c2
- Easy 연결: 1→k1 · 2→c1, c2
- Int2 연결: 1→k1, c4 · 2→c1, c2 · 3→c4

## s2 — Waiting under the veranda
- 배경: bg-02
- 등장: Akello hold-bag [0.3, 0.6]; Opolot idle [0.4, 0.6]; Auma idle [0.5, 0.6]; Children wait [0.5, 0.4]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: fx bell ring
  - c2: fx rain continuing
  - c3: react Children wait
  - c4: pose Akello hold-bag
  - c6: emphasise Akello smile
- 문장 (Int1):
  1. "The final bell rang, but the rain did not stop." — c1, c2
  2. "The children waited under the long veranda." — c3, k1
  3. "Akello held her small cloth bag and looked at the sky." — c4, c6
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c6

## s3 — Sharing the umbrella
- 배경: bg-02
- 등장: Opolot sad [0.2, 0.6]; Auma sad [0.3, 0.6]; Akello smile [0.5, 0.6]
- 연출:
  - c1: react Auma sad
  - c2: pose Akello open-umbrella
  - c3: fx umbrella snap
  - c4: emphasise Akello smile
  - c6: react Opolot sad
  - c7: move Opolot to [0.4, 0.6], pose walk
  - c8: move Auma to [0.45, 0.6], pose walk
- 문장 (Int1):
  1. "'We have no umbrella,' said Auma sadly." — c1
  2. "Akello opened her big umbrella with a smile." — c2, c3
  3. "'Come under my umbrella,' she said. 'We can share.'" — c4
- Starter 연결: 1→c1, c6 · 2→c4
- Easy 연결: 1→c1, c6 · 2→c4 · 3→c4
- Int2 연결: 1→c1, c6 · 2→c6 · 3→c2, c3 · 4→c4, c7, c8

## s4 — Walking home together
- 배경: bg-03
- 등장: Akello walk [0.3, 0.65]; Opolot walk [0.5, 0.65]; Auma walk [0.7, 0.65]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move Akello to [0.4, 0.65], pose walk
  - c2: move Opolot to [0.6, 0.65], pose walk
  - c3: move Auma to [0.8, 0.65], pose walk
  - c4: pose Akello smile
  - c5: pose Opolot laugh
- 문장 (Int1):
  1. "The three friends walked home together along the wet muddy road." — c1, c2, c3
  2. "Rain drummed on the umbrella as they talked and laughed." — c4, c5
  3. "They passed cassava gardens shining green in the rain." — c1, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c1, c3, k1

## s5 — Borehole and mango tree
- 배경: bg-04
- 등장: Akello walk [0.3, 0.65]; Opolot walk [0.5, 0.65]; Auma walk [0.7, 0.65]
- 카메라: k1 zoom-in mango-tree 1.0x → 1.3x 1500ms
- 연출:
  - c1: move Akello to [0.4, 0.65], pose walk
  - c2: move Opolot to [0.6, 0.65], pose walk
  - c3: move Auma to [0.8, 0.65], pose walk
  - c4: pose Akello point
  - c5: pose Opolot idle
  - c6: pose Auma idle
- 문장 (Int1):
  1. "They passed the borehole and a mango tree." — c1, c2, c3
  2. "The mango leaves dripped cool water down." — c4, k1
  3. "A gentle breeze shook the wet branches." — c5, c6, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2, c3 · 2→c4, k1
- Int2 연결: 1→c1, c2, c3 · 2→c4, k1 · 3→c5, c6, k1

## s6 — Jajja welcomes them home
- 배경: bg-05
- 등장: Jajja smile [0.5, 0.6]; Akello smile [0.4, 0.7]; Opolot idle [0.5, 0.7]; Auma idle [0.6, 0.7]
- 카메라: k1 focus Jajja 1.2x 1500ms
- 연출:
  - c1: pose Jajja smile
  - c2: emphasise Jajja smile
  - c3: pose Jajja hug
  - c4: pose Akello smile
- 문장 (Int1):
  1. "At home, Jajja saw the three wet children and smiled." — c1
  2. "'You shared your umbrella well, Akello,' said Jajja." — c2, k1
  3. "Akello smiled. Friends share the rain." — c3, c4
- Starter 연결: 1→c3 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c3 · 3→c4 · 4→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Akello to see her hold her bag.' · 대상: Akello · 반응: hold-bag react
- i2: tap, after s3 — 'Tap Akello to see her open the umbrella.' · 대상: Akello · 반응: open-umbrella react
- i3: tap, after s6 — 'Tap Jajja to see her hug Akello.' · 대상: Jajja · 반응: hug react
- i4: predict, after s2 — 'Will Akello share her umbrella with her friends?' · 선택지: Yes, No · 정답: Yes · 힌트: Akello has a big umbrella in her bag.
- i5: quiz, after s5 — 'What did the friends pass on their way home?' · 선택지: A river and a hill, A borehole and a mango tree, A school and a shop · 정답: A borehole and a mango tree · 힌트: They saw green mangoes and bright jerrycans.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 빗소리(양철 지붕), s2 강한 빗소리, s3 우산 펼치는 소리, s4 진흙길 걷는 소리, s6 포옹 소리

## 일러스트 명세
- 배경 (5장): bg-01 school classroom; bg-02 school veranda; bg-03 muddy road; bg-04 borehole and mango tree; bg-05 home under mango tree
- 인물 포즈: Akello hold-bag, smile, open-umbrella, walk, point; Opolot idle, sad, walk, laugh; Auma idle, sad, walk; Madam Rose teach, shut-window; Children idle, wait; Jajja smile, hug
- 핵심 사물: umbrella open
- 총 파일 수: 24개 (상한 24개)