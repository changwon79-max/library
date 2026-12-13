# jonah-and-the-big-fish — Jonah and the Big Fish — 연출 가이드

*교훈: God loves everyone and gives second chances. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jonah — 외형: 짧은 수염의 남자, 단순한 옷 · 포즈: idle, run, pray, smile
- sailors — 외형: 배 위의 선원들 · 포즈: idle, scared, cheer
- big-fish — 외형: 아주 큰 물고기 · 포즈: swim, jump
- people — 외형: 니느웨 사람들 무리 · 포즈: idle, pray, cheer

## 사물 시트
- boat — 상태: sail → rock
- plant — 상태: grow → wilt

## s1 — Jonah runs away
- 배경: bg-01
- 등장: jonah run [0.4, 0.75]; boat sail [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter jonah from left, pose run
  - c2: enter boat from right
  - c3: fx seagulls and waves
  - c4: react jonah
- 문장 (Int1):
  1. "God said, 'Jonah, go to the city of Nineveh.'" — c1
  2. "But Jonah did not want to go." — c1
  3. "He ran away and got on a boat." — c2, c3, k1, c4
- Starter 연결: 1→c1 · 2→c1, c2, c4
- Easy 연결: 1→c1 · 2→c2, c3, c4
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1, c4

## s2 — The great storm
- 배경: bg-02
- 등장: boat rock [0.5, 0.7]; sailors scared [0.4, 0.75]; jonah idle [0.65, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: emphasise boat rock
  - c2: pose sailors scared
  - c3: pose jonah idle
  - c4: fx loud wind and crashing waves
- 문장 (Int1):
  1. "Then a great storm came on the sea." — c1, c4
  2. "The waves crashed over the boat." — c1, k1
  3. "The sailors were frightened and prayed for help." — c2
- Starter 연결: 1→c1, c4, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c1, k1 · 3→c2

## s3 — Jonah in the sea
- 배경: bg-02
- 등장: jonah idle [0.4, 0.75]; sailors idle [0.65, 0.75]; boat sail [0.8, 0.7]
- 카메라: k1 zoom-out jonah 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jonah idle
  - c2: move jonah to [0.3, 0.85], pose idle
  - c3: fx the wind suddenly stops
- 문장 (Int1):
  1. "Jonah said, 'This storm is my fault.'" — c1
  2. "'Throw me into the sea, and it will stop.'" — c1
  3. "They did, and the sea became calm." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1

## s4 — The big fish
- 배경: bg-03
- 등장: big-fish swim [0.5, 0.6]; jonah pray [0.5, 0.75]
- 카메라: k1 zoom-in big-fish 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter big-fish from right, pose swim
  - c2: pose jonah pray
  - c3: fx deep underwater sounds
- 문장 (Int1):
  1. "God sent a huge fish, and it swallowed Jonah." — c1, k1
  2. "Jonah was inside the fish for three days." — c3
  3. "There he prayed and said sorry to God." — c2
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2

## s5 — Jonah goes to Nineveh
- 배경: bg-04
- 등장: jonah idle [0.35, 0.75]; people idle [0.65, 0.75]; big-fish jump [0.85, 0.6]
- 카메라: k1 zoom-in jonah 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose big-fish jump
  - c2: enter jonah from left, pose idle
  - c3: pose people pray
- 문장 (Int1):
  1. "The fish spat Jonah out onto dry land." — c1, k1
  2. "God spoke to Jonah again, and this time he obeyed." — c2
  3. "He told Nineveh, 'Turn back to God!'" — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s6 — God loves Nineveh
- 배경: bg-04
- 등장: jonah idle [0.4, 0.75]; plant grow [0.4, 0.6]; people cheer [0.7, 0.75]
- 카메라: k1 zoom-out jonah 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter plant from bottom
  - c2: pose jonah idle
  - c3: pose people cheer
  - c4: fx warm sunshine
- 문장 (Int1):
  1. "The people were sorry, so God forgave the city." — c3
  2. "Jonah sat under a plant and felt cross." — c1, c2
  3. "God said, 'I love Nineveh. I love everyone.'" — c2, k1
- Starter 연결: 1→c3 · 2→c2, c4
- Easy 연결: 1→c3 · 2→c2, k1
- Int2 연결: 1→c3 · 2→c1, c2 · 3→c2, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the boat.' · 대상: boat · 반응: sail react
- i2: predict, after s2 — 'What will happen to Jonah?' · 선택지: a big fish will swallow him / he will swim home · 정답: a big fish will swallow him · 힌트: God still has a plan for Jonah.
- i3: tap, after s4 — 'Tap the big fish.' · 대상: big-fish · 반응: jump react
- i4: quiz, after s6 — 'Why did God forgive Nineveh?' · 선택지: the people were sorry / the people were rich · 정답: the people were sorry · 힌트: They turned back to God.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 폭풍 소리, s4 물속 소리

## 일러스트 명세
- 배경 (4장): bg-01 바다와 배가 있는 항구; bg-02 폭풍 치는 바다; bg-03 깊은 바닷속; bg-04 니느웨 성문 앞
- 인물 포즈: jonah idle, run, pray, smile; sailors idle, scared, cheer; big-fish swim, jump; people idle, pray, cheer
- 핵심 사물: boat sail; boat rock; plant grow; plant wilt
- 총 파일 수: 20개 (상한 24개)
