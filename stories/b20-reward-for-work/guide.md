# reward-for-work — The Reward for Work — 연출 가이드

*교훈: Work is rewarded as it deserves. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- worker — 외형: plain clothes, carries a bundle · 포즈: idle, walk, work, ask, carry-bundle, happy
- master — 외형: simple farmer's coat · 포즈: idle, shake-head, generous
- donkey — 외형: grey donkey · 포즈: loaded

## 사물 시트
- bundle — 상태: carried → empty
- wages — 상태: withheld → given

## s1 — The long road
- 배경: bg-01
- 등장: worker walk [0.2, 0.7]; master idle [0.8, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter worker from left, pose walk
  - c2: enter master from right, pose idle
  - c3: pose worker idle
- 문장 (Int1):
  1. "Long ago, a man walked far from his home." — c1, k1
  2. "He found work with a kind master in the south." — c2
  3. "He agreed to work for him for three years." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s2 — The fields
- 배경: bg-02
- 등장: worker work [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose worker work
  - c2: fx day passes
  - c3: pose worker idle
- 문장 (Int1):
  1. "He worked hard in the fields every day." — c1
  2. "He rose at dawn and worked till night." — c2
  3. "His hands grew strong and his back grew tired." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Asking for wages
- 배경: bg-03
- 등장: worker ask [0.3, 0.7]; master idle [0.7, 0.7]
- 카메라: k1 zoom-in worker 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter worker from left, pose ask
  - c2: enter master from right, pose idle
  - c3: pose worker ask
- 문장 (Int1):
  1. "After three years, he asked the master for his wages." — c1, c2
  2. "'Please give me my pay,' he said." — c3
  3. "'I want to go home to my wife and children.'" — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c2

## s4 — Master has nothing
- 배경: bg-03
- 등장: master shake-head [0.5, 0.7]; worker idle [0.3, 0.7]
- 카메라: k1 zoom-in master 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose master shake-head
  - c2: pose master shake-head
  - c3: react worker idle
- 문장 (Int1):
  1. "But the master shook his head and said he had no money." — c1, k1
  2. "'I have no grain, no land and no animals to give you,' he said." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Walking home
- 배경: bg-01
- 등장: worker carry-bundle [0.2, 0.7]
- 카메라: k1 pan left 0.4
- 연출:
  - c1: enter worker from right, pose carry-bundle
  - c2: move worker to [0.8, 0.7], pose carry-bundle
  - c3: emphasise worker carry-bundle
- 문장 (Int1):
  1. "The worker took his bundle and walked home with empty hands." — c1, c2, k1
  2. "He said no bad word about his master." — c3
  3. "He trusted the master and went on his way." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c2, c3

## s6 — The reward
- 배경: bg-04
- 등장: master generous [0.3, 0.7]; worker happy [0.7, 0.7]; donkey loaded [0.5, 0.6]
- 카메라: k1 zoom-out master 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter master from left, pose generous
  - c2: enter worker from right, pose happy
  - c3: enter donkey from left, pose loaded
  - c4: fx donkey bells
- 문장 (Int1):
  1. "Some days later, the master came to the worker's home." — c1, k1
  2. "He brought the wages and three donkeys full of food, drink and sweet fruit." — c3, c4
  3. "It was a gift, for the worker had trusted him." — c1, c2
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3, c4 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c1, c2, c3 · 4→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the master pay the worker?' · 선택지: Yes, No · 정답: Yes · 힌트: The master is kind but has no money now.
- i2: quiz, after s4 — 'How many years did the worker work for the master?' · 선택지: One, Two, Three · 정답: Three · 힌트: They agreed for three years.
- i3: tap, after s2 — 'Tap the worker to see him labour.' · 대상: worker · 반응: work react
- i4: tap, after s5 — 'Tap the worker to see him walk home.' · 대상: worker · 반응: carry-bundle react
- i5: tap, after s6 — 'Tap the donkeys to hear their bells.' · 대상: donkey · 반응: loaded react

## 오디오
- 내레이션: 영국식 영어, warm and steady voice
- 효과음: s2 field work sounds, s4 sad tone, s6 donkey bells and cheerful music

## 일러스트 명세
- 배경 (4장): bg-01 long dusty road; bg-02 wide wheat fields; bg-03 farmyard with barn; bg-04 small cottage garden
- 인물 포즈: worker idle, walk, work, ask, carry-bundle, happy; master idle, shake-head, generous; donkey loaded
- 핵심 사물: bundle carried; bundle empty; wages withheld; wages given
- 총 파일 수: 18개 (상한 24개)
