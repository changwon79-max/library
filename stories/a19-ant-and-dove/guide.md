# ant-and-dove — The Ant and the Dove — 연출 가이드

*교훈: One good turn deserves another. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- ant — 외형: 작은 갈색 개미 · 포즈: idle, walk, drink, fall, swim, climb, thank, bite, happy, watch
- dove — 외형: 흰 깃털을 가진 온순한 비둘기 · 포즈: idle, watch, drop-leaf, fly, happy
- hunter — 외형: 그물과 막대기를 든 사냥꾼 · 포즈: creep-hold-net, yelp

## 사물 시트
- leaf — 상태: on-tree → floating
- net — 상태: held → dropped

## s1 — The ant falls
- 배경: bg-01
- 등장: ant idle [0.3, 0.7]
- 카메라: k1 zoom-in ant 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ant from left, pose idle
  - c2: move ant to [0.5, 0.7], pose walk
  - c3: pose ant drink
  - c4: pose ant fall
  - c5: move ant to [0.6, 0.8], pose swim
- 문장 (Int1):
  1. "One hot day, a little ant felt very thirsty." — c1
  2. "She walked to the stream for a drink." — c2, c3
  3. "The bank was slippery, and the ant fell into the water." — c4, c5, k1
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4, c5
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1 · 4→c5

## s2 — The dove drops a leaf
- 배경: bg-01
- 등장: dove idle [0.5, 0.3]; ant swim [0.6, 0.8]
- 카메라: k1 zoom-in dove 1.0x → 1.3x 1500ms; k2 focus leaf 1.2x 1000ms
- 연출:
  - c1: enter dove from top, pose idle
  - c2: pose dove watch
  - c3: pose dove drop-leaf
  - c4: enter leaf from top, pose floating
  - c5: move leaf to [0.6, 0.7], pose floating
- 문장 (Int1):
  1. "A kind dove sat in a tree above the stream." — c1, c2
  2. "She picked a big leaf and dropped it on the water." — c3, c4, k1
  3. "The leaf drifted gently toward the ant." — c5, k2
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c2, k2

## s3 — The ant reaches shore
- 배경: bg-01
- 등장: ant climb [0.5, 0.6]; leaf floating [0.5, 0.6]; dove watch [0.5, 0.3]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move ant to [0.5, 0.5], pose climb
  - c2: move leaf to [0.5, 0.5], pose floating
  - c3: pose ant thank
  - c4: pose dove happy
- 문장 (Int1):
  1. "The ant climbed onto the floating leaf." — c1, c2, k1
  2. "Soon the leaf touched the safe shore." — c1, c2
  3. "The ant thanked the dove with joy." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s4 — The hunter creeps
- 배경: bg-01
- 등장: hunter creep-hold-net [0.2, 0.7]; dove idle [0.5, 0.3]; ant watch [0.7, 0.5]
- 카메라: k1 zoom-in hunter 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hunter from left, pose creep-hold-net
  - c2: emphasise hunter creep-hold-net
  - c3: pose ant watch
- 문장 (Int1):
  1. "Soon a hunter crept up with a net." — c1, k1
  2. "He wanted to catch the dove in it." — c2
  3. "The little ant felt afraid for her friend." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — The ant bites hunter
- 배경: bg-01
- 등장: ant bite [0.3, 0.7]; hunter yelp [0.4, 0.7]; net held [0.4, 0.7]; dove fly [0.5, 0.3]
- 카메라: k1 zoom-out dove 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose ant bite
  - c2: pose hunter yelp
  - c3: move hunter to [0.3, 0.7], pose yelp
  - c4: exit net to bottom
  - c5: pose dove fly
  - c6: move dove to [0.5, 0.2], pose fly
- 문장 (Int1):
  1. "The brave ant bit the hunter's foot." — c1, c2
  2. "The hunter yelped and dropped his net." — c3, c4
  3. "'Fly away!' squeaked the ant." — c5, c6, k1
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, c6, k1

## s6 — Friends happy
- 배경: bg-02
- 등장: dove fly [0.5, 0.3]; ant happy [0.5, 0.7]
- 카메라: k1 focus dove 1.2x 1500ms
- 연출:
  - c1: pose dove fly
  - c2: move dove to [0.5, 0.1], pose fly
  - c3: pose ant happy
  - c4: fx happy chime
- 문장 (Int1):
  1. "The dove flew away to a tall tree." — c1, c2, k1
  2. "'You saved me, and I saved you,' said the ant." — c3
  3. "The two new friends were happy together." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the ant reach the shore safely?' · 선택지: Yes, No · 정답: Yes · 힌트: The leaf floats gently toward the shore.
- i2: tap, after s3 — 'Tap the dove to hear her reply.' · 대상: dove · 반응: happy react
- i3: tap, after s5 — 'Tap the hunter to see him jump.' · 대상: hunter · 반응: yelp react
- i4: quiz, after s6 — 'What did the ant say at the end?' · 선택지: 'One good turn deserves another', 'Thank you dove', 'Let us be friends' · 정답: 'One good turn deserves another' · 힌트: The moral of the story.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 물보라 소리, s2 나뭇잎 떨어지는 소리, s4 풀숲 바스락 소리, s5 사냥꾼 비명 소리와 그물 떨어지는 소리, s6 기쁜 종소리

## 일러스트 명세
- 배경 (2장): bg-01 stream bank with large tree; bg-02 open blue sky
- 인물 포즈: ant idle, walk, drink, fall, swim, climb, thank, bite, happy, watch; dove idle, watch, drop-leaf, fly, happy; hunter creep-hold-net, yelp
- 핵심 사물: leaf on-tree; leaf floating; net held; net dropped
- 총 파일 수: 23개 (상한 24개)
