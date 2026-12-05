# three-friends — The Three Friends — 연출 가이드

*교훈: A true friend stands by you in trouble. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷차림의 중년 남성 · 포즈: idle, walk, sad, afraid, happy, kneel
- friends — 외형: 각기 다른 옷차림의 세 친구 — 화려한 옷의 부유한 친구, 친절한 인상의 평범한 친구, 소박한 옷의 겸손한 친구 · 포즈: idle, refuse, kind, turn-back, smile, walk, stand-brave, speak
- king — 외형: 왕관을 쓰고 왕좌에 앉은 왕 · 포즈: idle, listen

## 사물 시트
- 없음

## s1 — The cosy gathering
- 배경: bg-01
- 등장: man idle [0.5, 0.7]; friends idle [0.3, 0.7]; friends idle [0.4, 0.7]; friends idle [0.6, 0.7]
- 카메라: k1 zoom-in friends 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: enter friends from right, pose idle
  - c3: enter friends from right, pose idle
  - c4: enter friends from right, pose idle
  - c5: pose man happy
- 문장 (Int1):
  1. "A man had three friends, and the first was his favourite." — c1, c2, k1
  2. "Every evening they sat and talked in his cosy house." — c3, c4, c5
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c5

## s2 — The troubling news
- 배경: bg-02
- 등장: man afraid [0.5, 0.7]; king idle [0.5, 0.3]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter man from left, pose afraid
  - c2: pose man sad
  - c3: fx distant trumpet sound
- 문장 (Int1):
  1. "One morning, sad news came to the town square." — c1, k1
  2. "The king had called the man to the palace." — c2, c3
  3. "The man was in trouble." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## s3 — The first friend refuses
- 배경: bg-03
- 등장: man sad [0.3, 0.7]; friends refuse [0.7, 0.6]
- 카메라: k1 zoom-in friends 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter man from left, pose sad
  - c2: enter friends from right, pose idle
  - c3: pose friends refuse
  - c4: fx door knock sound
- 문장 (Int1):
  1. "First he ran to his best friend's big house." — c1, c4
  2. "'Will you come with me?' he asked." — c1
  3. "But the friend would not even open his grand front door." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c4 · 2→c3
- Int2 연결: 1→c1 · 2→c3, k1

## s4 — The second friend turns back
- 배경: bg-04
- 등장: man walk [0.3, 0.7]; friends kind [0.6, 0.7]; friends turn-back [0.8, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter man from left, pose walk
  - c2: enter friends from right, pose kind
  - c3: move friends to [0.5, 0.7], pose walk
  - c4: pose friends turn-back
  - c5: move friends to [0.9, 0.7], pose turn-back
- 문장 (Int1):
  1. "Next he went to the second friend's garden gate." — c1, c2
  2. "'I will walk with you a little way,' said the friend." — c2, c3
  3. "But on the road to the palace he turned back." — c4, c5, k1
- Starter 연결: 1→c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5, k1

## s5 — The third friend agrees
- 배경: bg-05
- 등장: man sad [0.3, 0.7]; friends smile [0.7, 0.7]
- 카메라: k1 zoom-in friends 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose sad
  - c2: enter friends from right, pose smile
  - c3: pose friends walk
  - c4: emphasise friends stand-brave
- 문장 (Int1):
  1. "The third friend lived in a small house at the edge of town." — c1, c2
  2. "'Will you come with me?' the man asked." — c1
  3. "'Of course,' said the friend, 'I will stay with you.'" — c3, c4, k1
- Starter 연결: 1→c3
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3, c4, k1

## s6 — The palace hall
- 배경: bg-06
- 등장: man happy [0.4, 0.7]; friends stand-brave [0.5, 0.7]; king listen [0.6, 0.5]
- 카메라: k1 zoom-out king 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter man from left, pose walk
  - c2: enter friends from left, pose walk
  - c3: pose man kneel
  - c4: pose friends speak
  - c5: pose king listen
  - c6: pose man happy
- 문장 (Int1):
  1. "So the third friend walked with him all the way to the palace." — c1, c2
  2. "They stood together in the great hall before the king." — c3, c4, c5
  3. "The man smiled, for he had found a true friend." — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c6
- Int2 연결: 1→c1, c2 · 2→c4, c5 · 3→c6, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Which friend will help the man?' · 선택지: First friend, Second friend, Third friend · 정답: Third friend · 힌트: The first two friends have nice houses but...
- i2: tap, after s3 — 'Tap the first friend to see his reaction.' · 대상: friends · 반응: refuse react
- i3: tap, after s4 — 'Tap the second friend to see him turn back.' · 대상: friends · 반응: turn-back react
- i4: tap, after s6 — 'Tap the third friend to celebrate.' · 대상: friends · 반응: stand-brave react
- i5: quiz, after s5 — 'What did the third friend say?' · 선택지: 'I am too busy', 'I will walk a little way', 'Of course, I will stay with you' · 정답: 'Of course, I will stay with you' · 힌트: The third friend smiled and opened the door.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 먼 나팔 소리, s3 문 두드리는 소리

## 일러스트 명세
- 배경 (6장): bg-01 cosy house interior; bg-02 town square; bg-03 grand front door exterior; bg-04 garden gate on road; bg-05 small house exterior; bg-06 palace great hall
- 인물 포즈: man idle, walk, sad, afraid, happy, kneel; friends idle, refuse, kind, turn-back, smile, walk, stand-brave, speak; king idle, listen
- 핵심 사물: 없음
- 총 파일 수: 22개 (상한 24개)
