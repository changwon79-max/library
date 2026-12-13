# baraka-baboons-bananas — Baraka Baboon's Bananas — 연출 가이드

*교훈: Sharing makes everyone happy. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Bananas for Baraka!"이 나올 때마다 Baraka가 바나나를 들고 신나서 통통 뜀(happy), 글자 배지 fx "B b — banana!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). B로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- baraka — 외형: 갈색 개코원숭이, 복슬복슬한 꼬리, 반짝이는 눈 · 포즈: idle, eat, full, carry, happy, cheer
- friends — 외형: 새·물소·부시벅 세 친구가 함께 서 있는 그림 · 포즈: idle, eat, cheer

## 사물 시트
- bananas — 노란 바나나 한 송이 · 상태: bunch, skins
- ball — 찾기 장면 그림: ball · 상태: shown
- bus — 찾기 장면 그림: bus · 상태: shown
- bicycle — 찾기 장면 그림: bicycle · 상태: shown
- bucket — 찾기 장면 그림: bucket · 상태: shown
- boat — 찾기 장면 그림: boat · 상태: shown

## s1 — Baraka the baboon
- 배경: bg-01
- 등장: baraka idle [0.45, 0.76]
- 카메라: k1 zoom-in baraka 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter baraka from top, pose idle
  - c2: react baraka happy
- 문장 (Int1):
  1. "Baraka is a big brown baboon with a bushy tail." — c1, k1
  2. "He lives beside a banana farm near the river." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c2, k1 · 2→c2

## s2 — A big bunch
- 배경: bg-02
- 등장: baraka idle [0.3, 0.78]; bananas bunch [0.64, 0.8]
- 카메라: k1 zoom-in bananas 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise bananas bunch
  - c2: pose baraka carry
  - c3: react baraka happy
  - c4: fx B b — banana!
- 문장 (Int1):
  1. "One morning, Baraka finds a big bunch of bright yellow bananas." — c1, k1
  2. "'These bananas are all for me!' he boasts." — c1, c2
  3. "Bananas for Baraka!" — c3, c4
- Starter 연결: 1→c1, k1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3, c4

## s3 — Too many bananas
- 배경: bg-02
- 등장: baraka eat [0.45, 0.78]; bananas skins [0.66, 0.84]
- 카메라: k1 zoom-in baraka 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose baraka eat
  - c2: emphasise bananas skins
  - c3: pose baraka full
- 문장 (Int1):
  1. "Baraka eats banana after banana until the bunch is gone." — c1, c2
  2. "His belly is big and round, and it hurts badly." — c3, k1
  3. "'Bad Baraka,' he moans." — c3
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3

## s4 — Bananas for friends
- 배경: bg-03
- 등장: baraka carry [0.22, 0.78]; friends idle [0.8, 0.78]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move baraka to [0.55, 0.78], pose carry
  - c2: enter friends from right, pose idle
  - c3: react baraka happy
  - c4: fx B b — banana!
- 문장 (Int1):
  1. "The next day, Baraka finds another bunch of bananas." — c1
  2. "This time, he carries the bunch to Bird, Buffalo and Bushbuck." — c2, k1
  3. "Bananas for Baraka!" — c3, c4
- Starter 연결: 1→c2, c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — Sharing on the bench
- 배경: bg-04
- 등장: baraka happy [0.3, 0.78]; bananas bunch [0.5, 0.84]; friends eat [0.68, 0.78]
- 카메라: k1 zoom-out baraka 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose friends eat
  - c2: emphasise bananas bunch
  - c3: react baraka happy
  - c4: react baraka happy
  - c5: fx B b — banana!
- 문장 (Int1):
  1. "The friends sit on a bench and share the bananas." — c1, c2, k1
  2. "'Sharing is best,' Baraka says." — c3
  3. "Bananas for Baraka!" — c4, c5
- Starter 연결: 1→c1 · 2→c4, c5, k1
- Easy 연결: 1→c1 · 2→c1, c2 · 3→c4, c5, k1
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c1, c2, c3 · 4→c4, c5

## s6 — Find the b things
- 배경: bg-05
- 등장: ball shown [0.18, 0.82]; bus shown [0.36, 0.62]; bicycle shown [0.55, 0.82]; bucket shown [0.72, 0.62]; boat shown [0.88, 0.82]; baraka idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise ball shown
  - c2: emphasise bus shown
  - c3: emphasise bicycle shown
  - c4: emphasise bucket shown
  - c5: emphasise boat shown
  - c6: react baraka idle
  - c7: fx Find the b things!
- 문장 (Int1):
  1. "Look around and find things that begin with b." — c6, c7
  2. "There is a ball, a bus, a bicycle and a bucket." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Bb Cheer
- 배경: bg-04
- 등장: baraka cheer [0.4, 0.78]; friends cheer [0.68, 0.78]; bananas bunch [0.12, 0.2]; ball shown [0.37, 0.2]; bus shown [0.63, 0.2]; bicycle shown [0.88, 0.2]
- 카메라: k1 zoom-out baraka 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx B b!
  - c2: pose baraka cheer
  - c3: emphasise bananas bunch
  - c4: emphasise ball shown
  - c5: emphasise bus shown
  - c6: emphasise bicycle shown
  - c7: react friends cheer
- 문장 (Int1):
  1. "B is for Baraka, big and brown." — c1, c2
  2. "B is for banana, bunch and belly." — c1, c3
  3. "B is for bird and buffalo." — c1
  4. "Clap for B and b!" — c7, k1
- Starter 연결: 1→c1, c2, c3 · 2→c7, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c7, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1 · 4→c1, c4, c5 · 5→c7, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the bananas.' · 대상: bananas · 반응: bunch react
- i2: predict, after s3 — 'What will Baraka do next time?' · 선택지: Share the bananas / Eat them all again · 정답: Share the bananas · 힌트: His belly hurts.
- i3: tap, after s6 — 'Tap the ball.' · 대상: ball · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with b?' · 선택지: sun / banana / cat · 정답: banana · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Bananas for Baraka!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- B로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s3 꿀꺽꿀꺽, 배 꾸르륵, s5 웃음, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (5장): bg-01 바나나 농장 옆 큰 나무; bg-02 바나나 나무 아래; bg-03 농장 길; bg-04 큰 나무 아래 나무 벤치; bg-05 b로 시작하는 물건이 가득한 농장
- 인물 포즈: baraka idle, eat, full, carry, happy, cheer; friends idle, eat, cheer
- 핵심 사물: bananas bunch, skins; ball shown; bus shown; bicycle shown; bucket shown; boat shown
- s6 찾기 장면: ball, bus, bicycle, bucket, boat — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 21개 (상한 24개)
