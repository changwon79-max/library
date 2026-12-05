# quarrel — The Quarrel — 연출 가이드

*교훈: Friends say sorry first. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 마을 소녀, 땋은 머리 · 포즈: idle, jump, shout, sad, walk, sorry, happy
- Auma — 외형: 마을 소녀, 짧은 머리 · 포즈: idle, turn-rope, jump, angry, run, listen, smile, sorry, happy

## 사물 시트
- skipping-rope — 상태: turning → still → turning-again

## s1 — The skipping game
- 배경: bg-01
- 등장: Akello jump [0.3, 0.7]; Auma turn-rope [0.7, 0.7]
- 카메라: k1 zoom-in Auma 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose jump
  - c2: enter Auma from right, pose turn-rope
  - c3: pose Auma smile
- 문장 (Int1):
  1. "One afternoon, Akello and Auma played a skipping game under the big mango tree." — c1, c2
  2. "'This game is fun!' laughed Auma." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — Turn quarrel
- 배경: bg-01
- 등장: Akello shout [0.3, 0.7]; Auma jump [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose Akello shout
  - c2: pose Auma jump
  - c3: emphasise Akello shout
- 문장 (Int1):
  1. "Then Akello wanted her turn with the rope." — c1
  2. "But Auma kept jumping and did not stop." — c2
  3. "'Wait, Auma! It is my turn!' called Akello." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s3 — The quarrel and run away
- 배경: bg-01
- 등장: Akello shout [0.3, 0.7]; Auma angry [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms; k2 pan right 0.3
- 연출:
  - c1: pose Akello shout
  - c2: pose Auma angry
  - c3: move Auma to [0.9, 0.7], pose run
  - c4: exit Auma to right
- 문장 (Int1):
  1. "The two girls quarrelled over the game." — c1, c2
  2. "'You never share the rope!' shouted Akello." — c1
  3. "Auma was angry and ran away." — c3, c4, k2
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3, c4, k2

## s4 — Sad alone
- 배경: bg-01
- 등장: Akello sad [0.5, 0.7]; skipping-rope still [0.5, 0.8]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 2000ms
- 연출:
  - c1: pose Akello sad
  - c2: pose skipping-rope still
  - c3: emphasise Akello sad
- 문장 (Int1):
  1. "Akello sat alone in the yard and felt sad." — c1
  2. "The rope lay still under the big mango tree." — c2
  3. "'I miss my friend Auma,' said Akello quietly." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — Apology
- 배경: bg-02
- 등장: Akello walk [0.3, 0.7]; Auma listen [0.7, 0.7]
- 카메라: k1 focus Akello 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: pose Akello sorry
  - c3: pose Auma listen
- 문장 (Int1):
  1. "The next morning, Akello went to find Auma first." — c1
  2. "'I am sorry I shouted at you,' said Akello." — c2, k1
  3. "Auma listened with big eyes." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s6 — Reconciliation
- 배경: bg-01
- 등장: Akello happy [0.3, 0.7]; Auma smile [0.7, 0.7]; skipping-rope turning-again [0.5, 0.8]
- 카메라: k1 zoom-out skipping-rope 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Auma smile
  - c2: pose Akello happy
  - c3: pose skipping-rope turning-again
  - c4: fx munching sound
- 문장 (Int1):
  1. "'I am sorry too,' said Auma with a smile." — c1
  2. "The two friends played the skipping game together again." — c2, c3
  3. "They shared a ripe mango, took turns, and laughed all afternoon." — c2, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2, c3 · 4→c2, c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Akello and Auma stop quarrelling?' · 선택지: Yes, No · 정답: No · 힌트: Auma runs away angry.
- i2: tap, after s3 — 'Tap Auma as she runs.' · 대상: Auma · 반응: run react
- i3: tap, after s4 — 'Tap Akello to comfort her.' · 대상: Akello · 반응: idle react
- i4: quiz, after s5 — 'What did Akello say to Auma?' · 선택지: 'I am sorry', 'I am angry', 'Let us play' · 정답: 'I am sorry' · 힌트: Akello went to Auma first.
- i5: tap, after s6 — 'Tap the skipping rope to play.' · 대상: skipping-rope · 반응: turning-again react

## 오디오
- 내레이션: 영국식 영어, gentle and warm voice
- 효과음: s3 footsteps running, s6 happy laughter, s6 munching

## 일러스트 명세
- 배경 (2장): bg-01 village yard with big mango tree; bg-02 Auma's house entrance
- 인물 포즈: Akello idle, jump, shout, sad, walk, sorry, happy; Auma idle, turn-rope, jump, angry, run, listen, smile, sorry, happy
- 핵심 사물: skipping-rope turning; skipping-rope still; skipping-rope turning-again
- 총 파일 수: 21개 (상한 24개)
