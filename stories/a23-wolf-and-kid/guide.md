# wolf-and-kid — The Wolf and the Kid — 연출 가이드

*교훈: Do not listen to the advice of an enemy. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wolf — 외형: 회색 털을 가진 큰 늑대 · 포즈: idle, knock, sweet-talk, push, growl, walk-away
- kid — 외형: 작은 염소 새끼 · 포즈: idle, lock-door, play, peek, shout, safe
- mum — 외형: 어미 염소 · 포즈: idle, tidy, warn, return, smile, praise

## 사물 시트
- door — 상태: unlocked → locked → pushed → held

## s1 — Mum Goat warns and leaves
- 배경: bg-01
- 등장: mum tidy [0.3, 0.6]; kid idle [0.7, 0.6]
- 카메라: k1 zoom-in mum 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mum from left, pose tidy
  - c2: pose mum warn
  - c3: exit mum to right
- 문장 (Int1):
  1. "One sunny morning, Mum Goat tidied the cosy cottage." — c1
  2. "She was going out to find fresh grass for supper." — c2
  3. "'Lock the door, little one,' Mum Goat said softly." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, k1

## s2 — Kid locks door, wolf watches
- 배경: bg-01
- 등장: kid lock-door [0.5, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose kid lock-door
  - c2: pose door locked
  - c3: pose kid play
  - c4: fx distant wolf howl
- 문장 (Int1):
  1. "The kid locked the door and played quietly inside." — c1, c2, c3
  2. "But a hungry wolf watched from the dark trees." — c4
  3. "He had heard every word Mum Goat said." — c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c3 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s3 — Wolf knocks sweetly
- 배경: bg-02
- 등장: wolf knock [0.5, 0.5]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose knock
  - c2: pose wolf sweet-talk
- 문장 (Int1):
  1. "Soon the wolf knocked gently at the door." — c1, k1
  2. "'Little friend, it is I,' he sang in a sweet voice." — c2
  3. "'Your mum sent me with a lovely treat for you.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s4 — Kid peeks and refuses
- 배경: bg-01
- 등장: kid peek [0.5, 0.5]
- 카메라: k1 zoom-in kid 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose kid peek
  - c2: pose kid shout
  - c3: fx door rattle
- 문장 (Int1):
  1. "The kid looked through a small crack in the door." — c1, k1
  2. "He saw soft grey fur and a long thin tail." — c1
  3. "'You are not my friend,' said the kid." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s5 — Wolf forces door, fails
- 배경: bg-02
- 등장: wolf push [0.5, 0.5]
- 카메라: k1 zoom-in door 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wolf push
  - c2: pose door pushed
  - c3: pose door held
  - c4: pose wolf growl
  - c5: exit wolf to left
- 문장 (Int1):
  1. "The wolf pushed hard against the door." — c1, k1
  2. "The door did not open." — c2, c3
  3. "The wolf growled and walked away." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5

## s6 — Mum returns, praises kid
- 배경: bg-01
- 등장: mum return [0.3, 0.6]; kid safe [0.7, 0.6]
- 카메라: k1 zoom-in mum 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mum from left, pose return
  - c2: pose mum smile
  - c3: pose mum praise
  - c4: pose kid safe
- 문장 (Int1):
  1. "Mum Goat came home with fresh green grass." — c1
  2. "She saw the safe kid and smiled." — c2, c4
  3. "'You did not listen to an enemy,' she said." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the kid open the door for the wolf?' · 선택지: Yes, No · 정답: No · 힌트: The kid remembers his mum's warning.
- i2: tap, after s5 — 'Tap the wolf to hear him growl.' · 대상: wolf · 반응: growl react
- i3: tap, after s6 — 'Tap the kid to see him smile.' · 대상: kid · 반응: safe react
- i4: quiz, after s6 — 'What did Mum Goat tell the kid to do?' · 선택지: Lock the door, Open the door, Play outside · 정답: Lock the door · 힌트: She said it in the morning.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 명확한 목소리
- 효과음: s2 먼 늑대 울음소리, s3 문 두드리는 소리, s5 문 밀리는 소리, s6 기쁜 소리

## 일러스트 명세
- 배경 (2장): bg-01 cosy cottage interior; bg-02 forest clearing with cottage exterior
- 인물 포즈: wolf idle, knock, sweet-talk, push, growl, walk-away; kid idle, lock-door, play, peek, shout, safe; mum idle, tidy, warn, return, smile, praise
- 핵심 사물: door unlocked; door locked; door pushed; door held
- 총 파일 수: 24개 (상한 24개)
