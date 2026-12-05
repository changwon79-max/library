# tortoise-and-cracked-shell — How Tortoise Got His Cracked Shell — 연출 가이드

*교훈: Greed and trickery bring harm to the trickster. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- mbe — 외형: 등껍질을 가진 거북 · 포즈: idle, beg, fly-proud, eat-greedy, startled, fall, hurt, healed
- birds — 외형: 여러 마리 작은 새들 · 포즈: idle, sing, agree, fasten-feathers, fly, angry, take-feathers
## 사물 시트
- feathers — 상태: fastened → removed
- food — 상태: present → eaten
- message — 상태: correct → wrong
## s1 — Mbe hears of the feast
- 배경: bg-01
- 등장: mbe idle [0.5, 0.7]; birds idle [0.3, 0.4]
- 카메라: k1 zoom-in mbe 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mbe from left, pose idle
  - c2: fx hungry sigh sound
  - c3: enter birds from right, pose idle
  - c4: pose birds sing
- 문장 (Int1):
  1. "Mbe the tortoise was very hungry." — c1
  2. "He heard about a great feast in the sky." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1
- Int2 연결: 1→c1 · 2→c3, c4 · 3→c2, k1

## s2 — Mbe borrows feathers
- 배경: bg-01
- 등장: mbe beg [0.4, 0.7]; birds agree [0.6, 0.5]
- 카메라: k1 focus mbe 1.2x 1200ms
- 연출:
  - c1: pose mbe beg
  - c2: pose birds agree
  - c3: pose birds fasten-feathers
  - c4: pose mbe fly-proud
- 문장 (Int1):
  1. "He could not fly, so he asked the birds." — c1
  2. "'Please lend me feathers,' he begged." — c1
  3. "The kind birds agreed." — c2, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, c4

## s3 — Flight to the sky
- 배경: bg-04
- 등장: mbe fly-proud [0.5, 0.6]; birds fly [0.3, 0.4]
- 카메라: k1 pan up 0.4; k2 zoom-in mbe 1.0x → 1.3x 2000ms
- 연출:
  - c1: enter mbe from bottom, pose fly-proud
  - c2: enter birds from bottom, pose fly
  - c3: move mbe to [0.5, 0.3], pose fly-proud
  - c4: move birds to [0.3, 0.2], pose fly
  - c5: pose birds sing
- 문장 (Int1):
  1. "Mbe and the birds flew up to the sky." — c1, c2, k1
  2. "It was a long, happy journey." — c3, c4, k2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, k2

## s4 — The feast trick
- 배경: bg-03
- 등장: mbe eat-greedy [0.5, 0.7]; birds angry [0.3, 0.5]
- 카메라: k1 zoom-in mbe 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose mbe eat-greedy
  - c2: pose birds angry
  - c3: emphasise food eaten
- 문장 (Int1):
  1. "At the feast, Mbe said his name was All of You." — c1
  2. "'This food is for All of You,' the sky people said." — c2
  3. "So Mbe ate every dish himself." — c1, c3
- Starter 연결: 1→c1 · 2→c1, c3
- Easy 연결: 1→c1 · 2→c2 · 3→c1, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c3

## s5 — Birds take feathers
- 배경: bg-03
- 등장: mbe startled [0.5, 0.7]; birds take-feathers [0.3, 0.5]
- 카메라: k1 zoom-out mbe 1.3x → 1.0x 2000ms
- 연출:
  - c1: react birds take-feathers
  - c2: pose mbe startled
  - c3: fx feathers rustling
- 문장 (Int1):
  1. "The angry birds took back their feathers." — c1, c3
  2. "'Fly home yourself, trickster!' they cried." — c1, c2
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1, c3 · 2→c1, c2
- Int2 연결: 1→c1, c3 · 2→c1, c2

## s6 — Message sent
- 배경: bg-04
- 등장: mbe fall [0.5, 0.3]; birds fly [0.7, 0.5]
- 카메라: k1 pan down 0.4
- 연출:
  - c1: pose mbe fall
  - c2: pose birds fly
  - c3: emphasise message wrong
- 문장 (Int1):
  1. "Mbe sent a message to his home." — c1, c2
  2. "'Ask my family to lay out soft things,' he said." — c1, c2
  3. "But the message was passed on wrongly." — c3
- Starter 연결: 1→c1, c2 · 2→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3

## s7 — Fall and healing
- 배경: bg-01
- 등장: mbe hurt [0.5, 0.7]; birds idle [0.3, 0.5]
- 카메라: k1 focus mbe 1.2x 1500ms
- 연출:
  - c1: pose mbe hurt
  - c2: pose mbe healed
  - c3: fx healing chime
- 문장 (Int1):
  1. "Mbe fell from the sky and his shell cracked lightly." — c1
  2. "He was hurt, but he soon got better." — c1, c3
  3. "His family helped him, and the crack healed." — c2, c3
- Starter 연결: 1→c1 · 2→c1, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2, c3 · 4→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s4 — 'Will the birds forgive Mbe?' · 선택지: Yes, No · 정답: No · 힌트: The birds are very angry.
- i2: tap, after s5 — 'Tap the feathers to see them removed.' · 대상: feathers · 반응: removed react
- i3: quiz, after s6 — 'What did Mbe ask his family to lay out?' · 선택지: Soft things, Hard things · 정답: Soft things · 힌트: He wanted to land safely.
- i4: tap, after s7 — 'Tap Mbe to see his healed shell.' · 대상: mbe · 반응: healed react

## 오디오
- 내레이션: 영국식 영어, warm storytelling voice
- 효과음: s4 eating sounds, s5 feathers rustling, s7 gentle thud and healing chime

## 일러스트 명세
- 배경 (3장): bg-01 Mbe home ground; bg-03 sky feast hall; bg-04 open sky
- 인물 포즈: mbe idle, beg, fly-proud, eat-greedy, startled, fall, hurt, healed; birds idle, sing, agree, fasten-feathers, fly, angry, take-feathers
- 핵심 사물: feathers fastened; feathers removed; food present; food eaten; message correct; message wrong
- 총 파일 수: 24개 (상한 24개)