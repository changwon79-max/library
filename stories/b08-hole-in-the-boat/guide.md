# hole-in-the-boat — The Hole in the Boat — 연출 가이드

*교훈: What harms one of us harms us all. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷을 입은 남자 · 포즈: idle, drill, defend, panic, work, ashamed
- passengers — 외형: 여러 승객들이 함께 있는 그룹 · 포즈: idle, chat, afraid, shout, panic, work, cheer, forgive

## 사물 시트
- drill — 상태: unused → drilling → set-aside
- hole — 상태: none → drilled → plugged
- water — 상태: none → rising → high → drained
- boat — 상태: floating → sinking → safe
- cloth — 상태: stored → plugging
- bucket — 상태: stored → in-use

## s1 — Calm voyage
- 배경: bg-01
- 등장: man idle [0.3, 0.6]; passengers chat [0.7, 0.6]
- 카메라: k1 zoom-in boat 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter man from left, pose idle
  - c2: enter passengers from right, pose chat
  - c3: pose boat floating
- 문장 (Int1):
  1. "A man sailed on a boat with many other passengers." — c1, c2
  2. "The sun was warm and the sea was calm and blue." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — The hole is drilled
- 배경: bg-01
- 등장: man drill [0.3, 0.6]; passengers chat [0.7, 0.6]
- 카메라: k1 focus man 1.3x 1200ms
- 연출:
  - c1: pose man drill
  - c2: enter drill from fade, pose drilling
  - c3: pose hole drilled
  - c4: idle passengers chat
- 문장 (Int1):
  1. "After a while, the man took out a drill." — c1, c2
  2. "He quietly began to make a hole under his own seat." — c1, c3
  3. "Nobody saw him at first." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c3

## s3 — Passengers protest
- 배경: bg-01
- 등장: man defend [0.3, 0.6]; passengers afraid [0.7, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: react passengers afraid
  - c2: pose passengers shout
  - c3: pose man defend
- 문장 (Int1):
  1. "The passengers saw him and felt very afraid." — c1
  2. "'Stop drilling!' they cried." — c2
  3. "'You will sink us all!'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c3

## s4 — Water rushes in
- 배경: bg-01
- 등장: man panic [0.3, 0.6]; passengers panic [0.7, 0.6]
- 카메라: k1 zoom-in water 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose water rising
  - c2: pose hole drilled
  - c3: react man panic
  - c4: react passengers panic
- 문장 (Int1):
  1. "Cold sea water poured in through the new hole." — c1, c2
  2. "It rose quickly around everyone's feet." — c1, k1
  3. "The passengers ran about in panic." — c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1, k1 · 2→c3, c4

## s5 — The boat sinks
- 배경: bg-01
- 등장: man panic [0.3, 0.6]; passengers shout [0.7, 0.6]
- 카메라: k1 zoom-out boat 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose boat sinking
  - c2: react man panic
  - c3: react passengers shout
- 문장 (Int1):
  1. "The boat began to sink lower and lower." — c1, k1
  2. "Everyone cried out with fear." — c2, c3
  3. "'Help! Help!' they shouted." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## s6 — Saved together
- 배경: bg-01
- 등장: man work [0.3, 0.6]; passengers work [0.7, 0.6]
- 카메라: k1 zoom-in boat 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose man work
  - c2: pose passengers work
  - c3: pose cloth plugging
  - c4: pose bucket in-use
  - c5: pose boat safe
  - c6: react passengers cheer
  - c7: pose man ashamed
  - c8: react passengers forgive
- 문장 (Int1):
  1. "Everyone worked together to stop the leak." — c1, c2, c3
  2. "They pushed cloth into the hole and emptied the water out." — c3, c4
  3. "Soon the boat was safe and everyone cheered." — c5, c6, c8
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, c7, c8

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will happen when the hole is made?' · 선택지: Water comes in, Nothing happens, The boat flies · 정답: Water comes in · 힌트: The sea is all around the boat.
- i2: tap, after s3 — 'Tap the passengers to hear them shout.' · 대상: passengers · 반응: shout react
- i3: tap, after s4 — 'Tap the water to see it rise.' · 대상: water · 반응: rising react
- i4: quiz, after s6 — 'What did they use to stop the leak?' · 선택지: Cloth and buckets, Wood and nails, Their hands · 정답: Cloth and buckets · 힌트: They pushed cloth into the hole.

## 오디오
- 내레이션: 영국식 영어, 차분하고 분명한 목소리
- 효과음: s2 드릴 소리, s4 물 쏟아지는 소리, s6 환호 소리

## 일러스트 명세
- 배경 (1장): bg-01 boat deck on calm sea
- 인물 포즈: man idle, drill, defend, panic, work, ashamed; passengers idle, chat, afraid, shout, panic, work, cheer, forgive
- 핵심 사물: drill unused, drilling, set-aside; hole none, drilled, plugged; water none, rising, high, drained; boat floating, sinking, safe; cloth stored, plugging; bucket stored, in-use
- 총 파일 수: 21개 (상한 24개)
