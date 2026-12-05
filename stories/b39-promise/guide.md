# promise — The Promise — 연출 가이드

*교훈: Always keep your promise. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 여행 가방을 든 중년 남성 · 포즈: idle, walk, pack, wave, hold, happy
- friend — 외형: 작은 집에서 사는 가난한 친구 · 포즈: idle, receive, promise, wait, check-bag, handover, smile

## 사물 시트
- bag-of-gold — 상태: held → given → kept → returned

## s1 — The departure
- 배경: bg-01
- 등장: man pack [0.3, 0.7]; friend idle [0.7, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose pack
  - c2: enter friend from right, pose idle
  - c3: pose man wave
- 문장 (Int1):
  1. "Long ago, a man had to travel far from his home." — c1
  2. "He packed his clothes and said goodbye to his friend." — c2, c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2, c3

## s2 — The handover
- 배경: bg-02
- 등장: man hold [0.3, 0.7]; friend receive [0.7, 0.7]
- 카메라: k1 zoom-in bag-of-gold 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose man hold
  - c2: pose friend receive
  - c3: move bag-of-gold to [0.5, 0.7], pose given
- 문장 (Int1):
  1. "He gave his friend a heavy bag of gold." — c1, c2, c3
  2. "'Please keep this safe until I come back,' he said." — c1, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c1, k1

## s3 — The promise
- 배경: bg-02
- 등장: friend promise [0.5, 0.7]; man walk [0.3, 0.7]
- 연출:
  - c1: pose friend promise
  - c2: move man to [0.1, 0.7], pose walk
  - c3: fx door close sound
- 문장 (Int1):
  1. "'I promise I will guard it well,' said the friend." — c1
  2. "The man smiled and began his long journey." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c1 · 4→c2, c3

## s4 — Years pass
- 배경: bg-02
- 등장: friend wait [0.5, 0.7]
- 연출:
  - c1: pose friend wait
  - c2: fx time passing
  - c3: emphasise friend wait
- 문장 (Int1):
  1. "Many years passed." — c1, c2
  2. "The friend stayed poor and lived in a small house." — c1
  3. "Still, he kept the bag safe every single day." — c1, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c1, c3
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1, c3

## s5 — Never opens
- 배경: bg-02
- 등장: friend check-bag [0.5, 0.7]
- 연출:
  - c1: pose friend check-bag
  - c2: emphasise friend check-bag
  - c3: fx whisper sound
- 문장 (Int1):
  1. "He never opened the bag, not even once." — c1
  2. "'It is not mine,' he told himself quietly." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c3

## s6 — The return
- 배경: bg-02
- 등장: man walk [0.3, 0.7]; friend smile [0.7, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose walk
  - c2: pose friend smile
  - c3: fx knock sound
- 문장 (Int1):
  1. "One day, the man came home from his journey." — c1, k1
  2. "He hurried straight to his old friend's house." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s7 — The gold returned
- 배경: bg-02
- 등장: friend handover [0.5, 0.7]; man happy [0.3, 0.7]
- 카메라: k1 zoom-in bag-of-gold 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose friend handover
  - c2: pose man happy
  - c3: move bag-of-gold to [0.3, 0.7], pose returned
  - c4: fx coin sound
- 문장 (Int1):
  1. "'Here is your gold, safe and sound,' said the friend." — c1, c3
  2. "The man opened the bag and counted every coin." — c2, c3, k1
  3. "'Thank you for keeping your promise,' he said happily." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1, c3 · 2→c2, k1 · 3→c4 · 4→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the friend keep the gold safe for many years?' · 선택지: Yes, No · 정답: Yes · 힌트: He made a promise with his hand on his heart.
- i2: tap, after s4 — 'Tap the friend to see him check the bag.' · 대상: friend · 반응: check-bag react
- i3: quiz, after s6 — 'What did the friend promise to do?' · 선택지: Guard the gold, Spend the gold, Lose the gold · 정답: Guard the gold · 힌트: He put his hand on his heart.
- i4: tap, after s7 — 'Tap the bag to hear the coins.' · 대상: bag-of-gold · 반응: held react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s3 문 닫히는 소리, s4 시간 흐르는 소리, s5 속삭임, s6 노크 소리, s7 동전 소리

## 일러스트 명세
- 배경 (2장): bg-01 man's home; bg-02 friend's house
- 인물 포즈: man idle, walk, pack, wave, hold, happy; friend idle, receive, promise, wait, check-bag, handover, smile
- 핵심 사물: bag-of-gold held; bag-of-gold given; bag-of-gold kept; bag-of-gold returned
- 총 파일 수: 19개 (상한 24개)
