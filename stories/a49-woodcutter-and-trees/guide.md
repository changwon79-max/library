# woodcutter-and-trees — The Woodcutter and the Trees — 연출 가이드

*교훈: Do not give your enemy the means to harm you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- woodcutter — 외형: 도끼를 멘 나무꾼 · 포즈: walk, search, ask, hold-axe, chop, wicked-smile, idle
- trees — 외형: 키 큰 나무들의 무리 · 포즈: standing, whisper, give, cry, fall, fallen, weep

## 사물 시트
- axe — 상태: broken → fixed
- branch — 상태: on-tree → given → handle

## s1 — The woodcutter enters
- 배경: bg-01
- 등장: woodcutter walk [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter woodcutter from left, pose walk
  - c2: pose woodcutter search
  - c3: emphasise axe broken
- 문장 (Int1):
  1. "One cold morning, a woodcutter walked into the forest." — c1
  2. "His old axe was broken, and he felt sad." — c3, k1
  3. "He hoped to chop wood for his warm fire." — c2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## s2 — The woodcutter asks
- 배경: bg-02
- 등장: woodcutter ask [0.3, 0.7]; trees standing [0.7, 0.5]
- 카메라: k1 focus woodcutter 1.2x 1200ms
- 연출:
  - c1: pose woodcutter ask
  - c2: react trees whisper
  - c3: emphasise branch on-tree
- 문장 (Int1):
  1. "He spoke to the tall trees." — c1, k1
  2. "'Please give me one small branch,' he said kindly." — c1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s3 — The trees give a branch
- 배경: bg-02
- 등장: woodcutter hold-axe [0.4, 0.7]; trees give [0.7, 0.5]; branch given [0.5, 0.6]
- 연출:
  - c1: react trees give
  - c2: pose branch given
  - c3: move woodcutter to [0.4, 0.7], pose hold-axe
- 문장 (Int1):
  1. "The trees whispered together and agreed." — c1
  2. "'We are happy to help you,' they said." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1

## s4 — The axe is fixed
- 배경: bg-02
- 등장: woodcutter hold-axe [0.5, 0.7]; branch handle [0.4, 0.6]; axe fixed [0.5, 0.65]
- 연출:
  - c1: pose woodcutter hold-axe
  - c2: pose branch handle
  - c3: pose axe fixed
  - c4: pose woodcutter wicked-smile
- 문장 (Int1):
  1. "The woodcutter made a new handle from the branch." — c1, c2
  2. "He worked carefully until it sat just right." — c1, c3
  3. "Soon his strong axe was fixed and ready." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, c3 · 2→c3, c4

## s5 — The trees fall
- 배경: bg-02
- 등장: woodcutter chop [0.5, 0.7]; trees fall [0.7, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move woodcutter to [0.6, 0.7], pose chop
  - c2: react trees fall
  - c3: fx crash sound
- 문장 (Int1):
  1. "Then he began to cut the trees down, one by one." — c1, k1
  2. "The tall trunks fell to the ground." — c2, c3
  3. "The forest grew quiet and bare." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s6 — The trees weep
- 배경: bg-03
- 등장: trees weep [0.5, 0.5]
- 연출:
  - c1: react trees cry
  - c2: react trees weep
  - c3: emphasise trees fallen
- 문장 (Int1):
  1. "The trees cried out with sorrow." — c1
  2. "'We gave him the branch, and so we helped to destroy ourselves!'" — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the trees give the woodcutter a branch?' · 선택지: Yes, No · 정답: Yes · 힌트: The trees are kind.
- i2: tap, after s3 — 'Tap the trees to see them give the branch.' · 대상: trees · 반응: give react
- i3: tap, after s5 — 'Tap the trees to hear them fall.' · 대상: trees · 반응: fall react
- i4: quiz, after s6 — 'What did the trees give the woodcutter?' · 선택지: A branch, An axe, A handle · 정답: A branch

## 오디오
- 내레이션: 영국식 영어, 차분하고 엄숙한 목소리
- 효과음: s5 나무 쓰러지는 소리, s6 슬픈 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 forest entrance; bg-02 tall trees grove; bg-03 destroyed grove
- 인물 포즈: woodcutter walk, search, ask, hold-axe, chop, wicked-smile, idle; trees standing, whisper, give, cry, fall, fallen, weep
- 핵심 사물: axe broken; axe fixed; branch on-tree; branch given; branch handle
- 총 파일 수: 22개 (상한 24개)
