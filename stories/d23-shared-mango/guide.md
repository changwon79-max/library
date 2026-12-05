# shared-mango — The Shared Mango — 연출 가이드

*교훈: Sharing makes one mango taste like two. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, hold-up, smile, cut, eat
- Opolot — 외형: 소년 · 포즈: idle, wave, eat
- Auma — 외형: 소녀 · 포즈: idle, wave, eat
- Jajja — 외형: 할머니 · 포즈: idle, watch, speak
- Nono — 외형: 염소 · 포즈: idle, walk, sniff
- Simba — 외형: 개 · 포즈: idle, lie

## 사물 시트
- mango — 상태: whole → held → cut → eaten

## s1 — The mango discovered
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; mango whole [0.5, 0.6]
- 카메라: k1 zoom-in mango 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose mango whole
  - c3: pose Akello hold-up
  - c4: pose mango held
  - c5: pose Akello smile
- 문장 (Int1):
  1. "One sunny morning, Akello found one ripe mango under the big mango tree." — c1, c2
  2. "'What a lovely mango!' said Akello with a big smile." — c3, c5
  3. "She held it up to the morning sun." — c4, k1
- Starter 연결: 1→c1, c2 · 2→c4, k1
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c5, c4

## s2 — Nono the goat visits
- 배경: bg-01
- 등장: Akello hold-up [0.3, 0.65]; mango held [0.35, 0.6]; Nono idle [0.8, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose Akello hold-up
  - c2: enter Nono from right, pose walk
  - c3: move Nono to [0.6, 0.7], pose sniff
  - c4: pose Akello smile
  - c5: emphasise mango held
- 문장 (Int1):
  1. "The mango smelt sweet in the warm air." — c1
  2. "Nono the goat walked near and sniffed the mango." — c2, c3, k1
  3. "'No, Nono, this mango is not for you,' Akello laughed." — c4, c5
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c3

## s3 — Friends arrive
- 배경: bg-01
- 등장: Akello hold-up [0.4, 0.65]; mango held [0.45, 0.6]; Opolot wave [0.2, 0.7]; Auma wave [0.7, 0.7]
- 카메라: k1 zoom-in mango 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Opolot from left, pose wave
  - c2: enter Auma from right, pose wave
  - c3: pose Akello hold-up
  - c4: pose mango held
- 문장 (Int1):
  1. "Soon her friends Opolot and Auma came to visit her." — c1, c2
  2. "'Hello, Akello!' they called happily." — c1, c2
  3. "Akello held up the mango so they could see it." — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4, k1
- Int2 연결: 1→c1, c2 · 2→c1, c2 · 3→c3, c4 · 4→c1

## s4 — Sharing the mango
- 배경: bg-01
- 등장: Akello smile [0.4, 0.65]; mango held [0.45, 0.6]; Opolot idle [0.2, 0.7]; Auma idle [0.7, 0.7]
- 연출:
  - c1: pose Akello smile
  - c2: pose Akello cut
  - c3: pose mango cut
  - c4: emphasise mango cut
  - c5: pose Opolot eat
  - c6: pose Auma eat
- 문장 (Int1):
  1. "'Let us share this mango,' said Akello kindly." — c1
  2. "She cut the mango into three equal pieces." — c2, c3
  3. "One piece for Opolot, one for Auma and one for herself." — c4, c5, c6
- Starter 연결: 1→c1 · 2→c2, c3, c4
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5, c6

## s5 — Eating together
- 배경: bg-01
- 등장: Akello eat [0.3, 0.7]; Opolot eat [0.5, 0.7]; Auma eat [0.7, 0.7]; Simba lie [0.4, 0.8]; mango eaten [0.5, 0.65]
- 연출:
  - c1: pose Akello eat
  - c2: pose Opolot eat
  - c3: pose Auma eat
  - c4: pose Simba lie
  - c5: pose mango eaten
  - c6: pose Akello smile
- 문장 (Int1):
  1. "The three friends sat under the tree and ate together." — c1, c2, c3
  2. "'Mmm, it is so sweet!' said Auma." — c3
  3. "Juice ran down their chins and they all laughed." — c1, c2, c6
- Starter 연결: 1→c1, c2, c3 · 2→c1, c2, c6
- Easy 연결: 1→c1, c2, c3 · 2→c3, c1, c6
- Int2 연결: 1→c1, c2, c3 · 2→c2 · 3→c1, c2, c3

## s6 — The moral
- 배경: bg-01
- 등장: Jajja watch [0.5, 0.6]; Akello smile [0.3, 0.7]; Opolot eat [0.5, 0.7]; Auma eat [0.7, 0.7]; mango eaten [0.5, 0.65]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Jajja watch
  - c2: pose Jajja speak
  - c3: pose Akello smile
  - c4: pose Opolot eat
  - c5: pose Auma eat
- 문장 (Int1):
  1. "Jajja watched the happy friends from her chair." — c1
  2. "'You see, my children,' said Jajja, 'Sharing makes one mango taste like two.'" — c2, k1
  3. "Akello smiled and felt warm inside." — c3
- Starter 연결: 1→c4, c5 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c2, k1 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello share her mango with her friends?' · 선택지: Yes, No · 정답: Yes · 힌트: She has a kind plan in her heart.
- i2: tap, after s2 — 'Tap Nono to see him sniff the mango.' · 대상: Nono · 반응: sniff react
- i3: quiz, after s4 — 'How many pieces did Akello cut the mango into?' · 선택지: Two, Three, Four · 정답: Three · 힌트: One for each friend and one for herself.
- i4: tap, after s6 — 'Tap Jajja to hear the moral again.' · 대상: Jajja · 반응: speak react
- i5: tap, after s1 — 'Tap Akello to see her smile.' · 대상: Akello · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, warm and soft voice
- 효과음: s2 goat bleat sound, s4 knife cutting sound, s5 eating sound, s6 chair creak sound

## 일러스트 명세
- 배경 (1장): bg-01 sunny yard with big mango tree
- 인물 포즈: Akello idle, hold-up, smile, cut, eat; Opolot idle, wave, eat; Auma idle, wave, eat; Jajja idle, watch, speak; Nono idle, walk, sniff; Simba idle, lie
- 핵심 사물: mango whole; mango held; mango cut; mango eaten
- 총 파일 수: 24개 (상한 24개)
