# lion-and-mouse — The Lion and the Mouse — 연출 가이드

*교훈: Little friends can be great friends. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- lion — 외형: 금빛 갈기를 가진 수사자 · 포즈: idle, sleep, wake, roar, walk, nod
- mouse — 외형: 큰 귀와 긴 꼬리를 가진 작은 회색 쥐 · 포즈: idle, run, beg, chew, cheer

## s1 — A lion sleeps under a shady tree.
- 배경: A lion sleeps under a shady tree.
- 등장: lion sleep [0.5, 0.65]
- 카메라: k1 zoom-in lion 1.3x 1500ms
- 연출:
  - c1: enter lion from left, pose sleep
  - c2: pose lion sleep, slow breathing
  - c3: emphasise lion murmuring
  - c4: fx dream bubble above the lion
- 문장 (Int1):
  1. "The lion lay sleeping peacefully under a shady tree." — c1
  2. "He breathed slowly and dreamed of a tasty meal." — c2, c4
  3. "'What a peaceful day,' he murmured softly." — c3, k1

## s2 — A little mouse runs over the sleeping lion and wakes him.
- 배경: A little mouse runs over the sleeping lion and wakes him.
- 등장: lion wake [0.5, 0.65]; mouse run [0.5, 0.55]
- 카메라: k1 pan lion to mouse 1.0x 1200ms
- 연출:
  - c1: move mouse across lion nose, pose run
  - c2: pose lion wake, open one eye
  - c3: emphasise mouse polite bow
  - c4: idle mouse on the lion's nose, squeaking politely
- 문장 (Int1):
  1. "A tiny mouse scurried quickly across the lion's large nose." — c1
  2. "The lion opened one eye and stared curiously." — c2, k1
  3. "'Excuse me,' squeaked the mouse politely." — c3, c4

## s3 — The mouse begs the lion to let her go free.
- 배경: The mouse begs the lion to let her go free.
- 등장: lion idle [0.55, 0.6]; mouse beg [0.45, 0.7]
- 연출:
  - c1: pose mouse beg, paws together
  - c2: react lion laugh, amused
  - c3: pose lion nod, releasing gesture
- 문장 (Int1):
  1. "'Please don't eat me,' squeaked the mouse." — c1
  2. "'One day I might help you.'" — c1
  3. "The lion laughed, but he let her go." — c2, c3

## s4 — The mouse promises to help the lion one day.
- 배경: The mouse promises to help the lion one day.
- 등장: mouse cheer [0.4, 0.65]; lion walk [0.6, 0.6]
- 카메라: k1 zoom-out both 1.0x 1500ms
- 연출:
  - c1: pose mouse cheer, determined
  - c2: pose lion nod, slow
  - c3: move lion walk away calmly
- 문장 (Int1):
  1. "The mouse promised faithfully to help the lion later." — c1
  2. "She said, 'I will return when you need me most.'" — c1
  3. "The lion nodded slowly and walked away calmly." — c2, c3, k1

## s5 — The lion is trapped in a hunter's net in the forest.
- 배경: The lion is trapped in a hunter's net in the forest.
- 등장: lion roar [0.5, 0.55]
- 카메라: k1 zoom-in lion trapped 1.4x 2000ms
- 연출:
  - c1: pose lion roar, struggling
  - c2: fx net creak and strain
  - c3: emphasise lion hanging helpless
- 문장 (Int1):
  1. "The next morning, hunters spread a strong net between two trees." — c2
  2. "The lion walked straight into it and hung in the ropes." — c1, c3, k1

## s6 — The mouse chews through the ropes and frees the lion.
- 배경: The mouse chews through the ropes and frees the lion.
- 등장: mouse chew [0.5, 0.5]; lion idle [0.5, 0.6]
- 연출:
  - c1: move mouse run to net, pose chew
  - c2: pose lion idle, grateful
  - c3: fx chew sound, ropes snap
  - c4: pose mouse cheer, lion nod, friends together
- 문장 (Int1):
  1. "He roared until the little mouse came running." — c1
  2. "'Keep still,' she said, and she chewed through the thick ropes." — c1, c3
  3. "'You kept your promise,' he said, and the two became true friends." — c2, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the lion let the mouse go?' · 선택지: Yes, No · 정답: Yes · 힌트: The lion is amused, not angry.
- i2: tap, after s3 — 'Tap the mouse to hear her promise.' · 반응: mouse pose cheer, squeak sound
- i3: predict, after s5 — 'Who will come to help the lion?' · 선택지: The mouse, The hunters, Another lion · 정답: The mouse · 힌트: Remember the promise.
- i4: tap, after s6 — 'Tap the friends to celebrate.' · 반응: mouse pose cheer, lion pose nod, cheering sound

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 쥐 발소리, s3 사자 웃음소리, s5 그물 삐걱 소리, s6 밧줄 끊어지는 소리

## 일러스트 명세
- 배경 (6장): bg-01 shady tree meadow; bg-02 lion nose close-up; bg-03 lion and mouse dialogue; bg-04 meadow path; bg-05 forest net trap; bg-06 forest clearing freed
- 인물 포즈: lion idle, sleep, wake, roar, walk, nod; mouse idle, run, beg, chew, cheer
- 핵심 사물 (3–5개): shady tree; hunter net; thick ropes
- 총 파일 수: 20개 (상한 24개)
