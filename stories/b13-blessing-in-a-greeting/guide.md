# blessing-in-a-greeting — A Blessing in a Greeting — 연출 가이드

*교훈: A kind greeting is a blessing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: 친절한 랍비, 따뜻한 눈 · 포즈: idle, greet, smile, explain
- traveller — 외형: 지친 여행자, 무거운 가방 · 포즈: walk, tired, look-around, surprised, question, happy, greet

## 사물 시트
- 없음

## s1 — The rabbi in town
- 배경: bg-01
- 등장: rabbi idle [0.3, 0.7]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rabbi from left, pose idle
  - c2: pose rabbi greet
  - c3: emphasise rabbi smile
- 문장 (Int1):
  1. "Long ago, a kind rabbi lived in a small town." — c1
  2. "Every morning, he greeted everyone he met with a smile." — c2
  3. "His warm words made the whole town feel happy." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — The traveller on the road
- 배경: bg-02
- 등장: traveller walk [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter traveller from left, pose walk
  - c2: pose traveller tired
  - c3: pose traveller look-around
- 문장 (Int1):
  1. "One morning, a tired traveller walked along the dusty road." — c1, k1
  2. "His feet ached and his bag felt heavy." — c2
  3. "He longed for a friendly face in the strange town." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — The greeting at the gate
- 배경: bg-03
- 등장: rabbi idle [0.3, 0.7]; traveller tired [0.7, 0.7]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rabbi from left, pose idle
  - c2: enter traveller from right, pose tired
  - c3: pose rabbi greet
  - c4: emphasise rabbi smile
- 문장 (Int1):
  1. "At the town gate, the rabbi saw the traveller." — c1, c2
  2. "'Good morning, and may you have a wonderful day and a safe journey!'" — c3, k1
  3. "The rabbi's eyes shone as he spoke." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3, k1 · 4→c4

## s4 — The traveller asks why
- 배경: bg-03
- 등장: traveller surprised [0.4, 0.7]; rabbi smile [0.6, 0.7]
- 카메라: k1 focus traveller 1.2x 1200ms
- 연출:
  - c1: pose traveller surprised
  - c2: pose traveller question
  - c3: pose rabbi smile
- 문장 (Int1):
  1. "The traveller stopped in surprise." — c1
  2. "'Why do you greet me when we are strangers?'" — c2
  3. "'You do not even know my name,' he added." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c3, k1

## s5 — The rabbi explains
- 배경: bg-03
- 등장: rabbi smile [0.5, 0.7]; traveller question [0.5, 0.7]
- 카메라: k1 focus rabbi 1.2x 1200ms
- 연출:
  - c1: pose rabbi smile
  - c2: pose rabbi explain
  - c3: emphasise rabbi smile
- 문장 (Int1):
  1. "The rabbi smiled kindly." — c1
  2. "'Every greeting is a blessing,' he explained." — c2, k1
  3. "'My words wish you a good day, so they are a gift.'" — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2, k1 · 4→c3

## s6 — Blessings spread
- 배경: bg-01
- 등장: traveller walk [0.2, 0.7]; rabbi idle [0.8, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move traveller to [0.7, 0.7], pose walk
  - c2: pose traveller happy
  - c3: pose traveller greet
- 문장 (Int1):
  1. "The traveller walked on with a happy heart." — c1, c2
  2. "He greeted everyone he met, just like the rabbi." — c3
  3. "Soon, kind greetings filled the whole town." — c2, c3, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c2, c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the traveller ask the rabbi?' · 선택지: Why do you greet me?, Where is the market?, What is your name? · 정답: Why do you greet me? · 힌트: The traveller is surprised by the greeting.
- i2: tap, after s4 — 'Tap the rabbi to hear his wisdom.' · 대상: rabbi · 반응: explain react
- i3: quiz, after s5 — 'What did the rabbi say every greeting is?' · 선택지: A blessing, A gift, A prayer · 정답: A blessing · 힌트: The rabbi explained his simple wisdom.
- i4: tap, after s6 — 'Tap the traveller to see him greet.' · 대상: traveller · 반응: greet react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 부드러운 종소리, s6 즐거운 허밍 소리

## 일러스트 명세
- 배경 (3장): bg-01 small town street; bg-02 dusty road; bg-03 town gate
- 인물 포즈: rabbi idle, greet, smile, explain; traveller walk, tired, look-around, surprised, question, happy, greet
- 핵심 사물: 없음
- 총 파일 수: 14개 (상한 24개)
