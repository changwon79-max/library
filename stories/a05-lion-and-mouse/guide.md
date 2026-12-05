# lion-and-mouse — The Lion and the Mouse — 연출 가이드

*교훈: Little friends can be great friends. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- lion — 외형: 금빛 갈기를 가진 수사자 · 포즈: sleep, wake, laugh, trapped, roar, walk, nod
- mouse — 외형: 큰 귀와 긴 꼬리를 가진 작은 회색 쥐 · 포즈: idle, run, beg, chew, cheer
- hunter — 외형: 그물을 든 사냥꾼 · 포즈: spread

## 사물 시트
- net — 상태: spread → caught → torn

## s1 — The lion sleeps
- 배경: bg-01
- 등장: lion sleep [0.5, 0.65]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lion from left, pose sleep
  - c2: pose lion sleep
  - c3: fx soft breathing sound
- 문장 (Int1):
  1. "The lion lay sleeping peacefully under a shady tree." — c1, c2
  2. "He breathed slowly and dreamed of a tasty meal." — c2, c3
  3. "'What a peaceful day,' he murmured softly." — c2, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c2, k1

## s2 — The mouse wakes him
- 배경: bg-01
- 등장: lion wake [0.5, 0.65]; mouse run [0.5, 0.55]
- 카메라: k1 zoom-in lion 1.0x → 1.4x 1500ms
- 연출:
  - c1: move mouse to [0.5, 0.55], pose run
  - c2: pose lion wake
  - c3: react mouse idle
- 문장 (Int1):
  1. "A tiny mouse scurried quickly across the lion's large nose." — c1, k1
  2. "The lion opened one eye and stared curiously." — c2, k1
  3. "'Excuse me,' squeaked the mouse politely." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, k1 · 3→c3

## s3 — Please let me go
- 배경: bg-01
- 등장: lion laugh [0.55, 0.6]; mouse beg [0.45, 0.7]
- 연출:
  - c1: pose mouse beg
  - c2: pose lion laugh
  - c3: pose lion nod
- 문장 (Int1):
  1. "'Please don't eat me,' squeaked the mouse." — c1
  2. "'One day I might help you.'" — c1
  3. "The lion laughed, but he let her go." — c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c1 · 3→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c1 · 4→c2, c3

## s4 — A promise
- 배경: bg-01
- 등장: mouse cheer [0.4, 0.65]; lion walk [0.6, 0.6]
- 카메라: k1 zoom-out lion 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose mouse cheer
  - c2: pose lion nod
  - c3: move lion to [0.8, 0.6], pose walk
- 문장 (Int1):
  1. "The mouse promised faithfully to help the lion later." — c1
  2. "She said, 'I will return when you need me most.'" — c1
  3. "The lion nodded slowly and walked away calmly." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, k1

## s5 — Caught in the net
- 배경: bg-02
- 등장: lion trapped [0.5, 0.55]; hunter spread [0.3, 0.7]
- 카메라: k1 zoom-in net 1.0x → 1.3x 2000ms
- 연출:
  - c1: pose hunter spread
  - c2: pose net spread
  - c3: move lion to [0.5, 0.55], pose trapped
  - c4: pose net caught
  - c5: exit hunter to left
- 문장 (Int1):
  1. "The next morning, hunters spread a strong net between two trees." — c1, c2
  2. "The lion walked straight into it and hung in the ropes." — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, c5 · 2→c3, c4 · 3→c3, c4, k1

## s6 — Free at last
- 배경: bg-02
- 등장: mouse chew [0.5, 0.5]; lion roar [0.5, 0.6]
- 연출:
  - c1: pose lion roar
  - c2: move mouse to [0.5, 0.5], pose chew
  - c3: pose net torn
  - c4: pose lion nod
  - c5: pose mouse cheer
- 문장 (Int1):
  1. "He roared until the little mouse came running." — c1, c2
  2. "'Keep still,' she said, and she chewed through the thick ropes." — c2, c3
  3. "'You kept your promise,' he said, and the two became true friends." — c4, c5
- Starter 연결: 1→c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c2, c3 · 3→c4, c5
- Int2 연결: 1→c2 · 2→c2, c3 · 3→c3 · 4→c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the lion let the mouse go?' · 선택지: Yes, No · 정답: Yes · 힌트: The lion is amused, not angry.
- i2: tap, after s3 — 'Tap the mouse to hear her promise.' · 대상: mouse · 반응: cheer react
- i3: quiz, after s5 — 'What traps the lion?' · 선택지: A deep hole, A hunter's net, A fallen tree · 정답: A hunter's net · 힌트: The hunters spread it between two trees.
- i4: tap, after s6 — 'Tap the net to see it tear.' · 대상: net · 반응: torn react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 쥐 발소리, s3 사자 웃음소리, s5 그물 삐걱 소리, s6 밧줄 끊어지는 소리

## 일러스트 명세
- 배경 (2장): bg-01 shady tree meadow; bg-02 forest with a net between two trees
- 인물 포즈: lion sleep, wake, laugh, trapped, roar, walk, nod; mouse idle, run, beg, chew, cheer; hunter spread
- 핵심 사물: net spread; net caught; net torn
- 총 파일 수: 18개 (상한 24개)
