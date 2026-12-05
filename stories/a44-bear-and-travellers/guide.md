# bear-and-travellers — The Bear and the Travellers — 연출 가이드

*교훈: A friend who leaves you in danger is no true friend. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- bear — 외형: 큰 갈색 곰 · 포즈: fierce, sniff, leave
- travellers — 외형: 두 명의 여행자 친구 · 포즈: idle, walk, talk, climb-tree, hide, lie-still, scared, descend, ashamed, admit

## 사물 시트
- 없음

## s1 — Forest walk
- 배경: bg-01
- 등장: travellers walk [0.3, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter travellers from left, pose walk
  - c2: pose travellers talk
  - c3: fx birdsong
- 문장 (Int1):
  1. "Two friends walked slowly through a green forest." — c1, k1
  2. "They talked happily and laughed together." — c2
  3. "The forest felt calm and bright that day." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — Bear appears
- 배경: bg-01
- 등장: travellers scared [0.3, 0.7]; bear fierce [0.7, 0.7]
- 카메라: k1 zoom-in bear 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter bear from right, pose fierce
  - c2: pose travellers scared
  - c3: fx growl sound
- 문장 (Int1):
  1. "A large bear appeared suddenly on the narrow path." — c1, k1
  2. "The friends stopped quickly and stared silently." — c2
  3. "Fear rose sharply in their beating hearts." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s3 — Climbing the tree
- 배경: bg-02
- 등장: travellers climb-tree [0.3, 0.4]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: move travellers to [0.3, 0.3], pose climb-tree
  - c2: pose travellers hide
  - c3: fx breeze sound
- 문장 (Int1):
  1. "One friend climbed quickly up a tall tree." — c1, k1
  2. "He hid carefully among the green leaves." — c2
  3. "The tree swayed gently in the soft breeze." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s4 — Lying still
- 배경: bg-03
- 등장: travellers lie-still [0.5, 0.8]; bear sniff [0.5, 0.6]
- 카메라: k1 focus travellers 1.2x 1200ms
- 연출:
  - c1: pose travellers lie-still
  - c2: move bear to [0.5, 0.6], pose sniff
  - c3: fx heartbeat sound
- 문장 (Int1):
  1. "The other friend lay perfectly still on the cold ground." — c1
  2. "He hoped the bear would leave soon." — c1, k1
  3. "He felt the danger close beside him." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s5 — Bear leaves
- 배경: bg-03
- 등장: bear sniff [0.5, 0.6]; travellers lie-still [0.5, 0.8]
- 카메라: k1 zoom-out bear 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose bear sniff
  - c2: move bear to [0.8, 0.6], pose leave
  - c3: fx wind sound
- 문장 (Int1):
  1. "The bear sniffed the air and wandered away." — c1, c2, k1
  2. "The forest became quiet again after the scare." — c3
  3. "Peace returned slowly to the winding path." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3, k1

## s6 — The lesson
- 배경: bg-02
- 등장: travellers descend [0.3, 0.4]
- 카메라: k1 focus travellers 1.2x 1200ms
- 연출:
  - c1: move travellers to [0.5, 0.7], pose descend
  - c2: pose travellers talk
  - c3: pose travellers ashamed
  - c4: pose travellers admit
- 문장 (Int1):
  1. "'What did the bear whisper to you?' asked the friend in the tree." — c1, k1
  2. "'Never trust a friend who leaves you in danger,' said the other friend." — c2
  3. "The friend in the tree felt ashamed and looked down." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3 · 4→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the friends do when they see the bear?' · 선택지: Both climb the tree, One climbs and one hides, They run away · 정답: One climbs and one hides · 힌트: They choose different ways to escape.
- i2: tap, after s3 — 'Tap the tree to see the friend climb higher.' · 대상: travellers · 반응: climb-tree react
- i3: tap, after s5 — 'Tap the bear to watch him wander off.' · 대상: bear · 반응: leave react
- i4: quiz, after s6 — 'Why did the bear leave the still friend alone?' · 선택지: He was full, He thought the friend was dead, He heard a noise · 정답: He thought the friend was dead · 힌트: The friend feigned death on the ground.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 곰 으르렁거림, s3 나뭇잎 스치는 소리, s4 심장 박동 소리, s5 바람 소리, s6 생각에 잠긴 침묵

## 일러스트 명세
- 배경 (3장): bg-01 forest path; bg-02 tall oak tree; bg-03 forest ground
- 인물 포즈: bear fierce, sniff, leave; travellers idle, walk, talk, climb-tree, hide, lie-still, scared, descend, ashamed, admit
- 핵심 사물: 없음
- 총 파일 수: 16개 (상한 24개)
