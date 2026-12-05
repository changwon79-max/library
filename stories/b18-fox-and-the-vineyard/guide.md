# fox-and-vineyard — The Fox and the Vineyard — 연출 가이드

*교훈: Greed and cunning only bring trouble. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: 붉은 털과 덥수룩한 꼬리를 가진 여우 · 포즈: hungry, sniff, push-head, thin, crawl, eat, fat, stuck, whimper, slip-out, sigh
- farmer — 외형: 밀짚모자를 쓴 농부 · 포즈: idle, angry

## 사물 시트
- grapes — 상태: ripe → eaten → gone
- fence-hole — 상태: hidden → discovered → crawled-through

## s1 — The vineyard discovered
- 배경: bg-01
- 등장: fox hungry [0.3, 0.7]
- 카메라: k1 zoom-in grapes 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fox from left, pose hungry
  - c2: pose fox sniff
  - c3: emphasise grapes ripe
- 문장 (Int1):
  1. "One hot day a hungry fox found a lovely vineyard." — c1
  2. "Behind the fence, big purple grapes hung in the sun." — c2, k1
  3. "'Those grapes belong to a farmer,' said the fox, 'but they look sweet.'" — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s2 — The hole discovered
- 배경: bg-01
- 등장: fox push-head [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose fox push-head
  - c2: emphasise fence-hole discovered
  - c3: pose fox sigh
- 문장 (Int1):
  1. "The fox found a small hole in the fence." — c1, k1
  2. "He pushed his head in, but his fat body would not fit." — c1, c2
  3. "'I am too round,' he sighed." — c3
- Starter 연결: 1→c1, k1 · 2→c1, c2
- Easy 연결: 1→c1, k1 · 2→c1, c2
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3

## s3 — The fast
- 배경: bg-03
- 등장: fox thin [0.5, 0.6]
- 연출:
  - c1: pose fox thin
  - c2: fx stomach growl
  - c3: pose fox sigh
- 문장 (Int1):
  1. "So the fox ate nothing for three whole days." — c1, c2
  2. "He grew thin and weak." — c1
  3. "'Now I will fit,' he said." — c3
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3

## s4 — The feast
- 배경: bg-02
- 등장: fox crawl [0.3, 0.7]
- 연출:
  - c1: enter fox from bottom, pose crawl
  - c2: pose fox eat
  - c3: emphasise grapes eaten
  - c4: pose fox fat
- 문장 (Int1):
  1. "The thin fox crawled through the hole into the vineyard." — c1
  2. "He ate grape after grape, all day long." — c2, c3
  3. "The sweet grapes were the best he had ever tasted." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2, c4 · 4→c4

## s5 — Stuck
- 배경: bg-01
- 등장: fox fat [0.5, 0.6]
- 연출:
  - c1: pose fox fat
  - c2: move fox to [0.5, 0.5], pose push-head
  - c3: emphasise fence-hole crawled-through
  - c4: pose fox whimper
- 문장 (Int1):
  1. "Soon the fox was fat again." — c1
  2. "He ran to the hole, but he could not get out." — c2, c3
  3. "'Oh no, I am stuck!' he cried." — c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4 · 4→c4

## s6 — The lesson
- 배경: bg-01
- 등장: fox thin [0.5, 0.7]
- 연출:
  - c1: pose fox thin
  - c2: exit fox to right
  - c3: pose fox sigh
- 문장 (Int1):
  1. "So the fox ate nothing for three more days." — c1
  2. "Thin and hungry again, he slipped out through the little hole." — c2
  3. "'Greed and cunning only bring trouble,' the fox sighed." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the fox fit through the hole now?' · 선택지: Yes, No · 정답: Yes · 힌트: He fasted for three days.
- i2: quiz, after s5 — 'Why is the fox stuck in the vineyard?' · 선택지: He is too fat, The hole is locked, The farmer caught him · 정답: He is too fat · 힌트: He ate too many grapes.
- i3: tap, after s4 — 'Tap the grapes to see the fox eat.' · 대상: grapes · 반응: eat react
- i4: tap, after s6 — 'Tap the fox to hear the lesson.' · 대상: fox · 반응: sigh react

## 오디오
- 내레이션: 영국식 영어, 차분하고 이야기하는 목소리
- 효과음: s3 배고픈 소리, s4 먹는 소리, s6 깨달음 소리

## 일러스트 명세
- 배경 (3장): bg-01 vineyard exterior with wooden fence; bg-02 vineyard interior with grape vines; bg-03 shady resting spot
- 인물 포즈: fox hungry, sniff, push-head, thin, crawl, eat, fat, stuck, whimper, slip-out, sigh; farmer idle, angry
- 핵심 사물: grapes ripe; grapes eaten; grapes gone; fence-hole hidden; fence-hole discovered; fence-hole crawled-through
- 총 파일 수: 22개 (상한 24개)
