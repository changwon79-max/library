# lost-dog — The Lost Dog — 연출 가이드

*교훈: Friends help you find what is lost. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: idle, call, hug, run
- Opolot — 외형: 소년 · 포즈: idle, play, help
- Auma — 외형: 소녀 · 포즈: idle, listen, point, play
- Simba — 외형: 갈색 개 · 포즈: idle, stuck, wag-tail
- Apio — 외형: 여성, 토마토와 양파를 파는 상인 · 포즈: sell
- Nono — 외형: 염소 · 포즈: wonder
- Jajja — 외형: 노인 · 포즈: smile
- women — 외형: 물을 긷는 마을 여성들 · 포즈: shake-head

## 사물 시트
- mango — 상태: on-tree → fallen

## s1 — The missing dog
- 배경: bg-01
- 등장: Akello call [0.3, 0.7]; Nono wonder [0.7, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose call
  - c2: enter Nono from right, pose wonder
  - c3: emphasise Akello call
  - c4: fx shouting sound
- 문장 (Int1):
  1. "One morning Akello could not find her dog Simba." — c1, k1
  2. "'Simba!' she called, but the dog did not come home." — c3, c4
  3. "Akello felt sad and ran to look for her friends." — c1
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c2

## s2 — Friends agree to help
- 배경: bg-02
- 등장: Akello run [0.2, 0.7]; Opolot play [0.5, 0.7]; Auma play [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose run
  - c2: enter Opolot from right, pose play
  - c3: enter Auma from right, pose play
  - c4: pose Akello call
  - c5: pose Opolot help
  - c6: pose Auma idle
- 문장 (Int1):
  1. "'Opolot, Auma, my dog is lost,' said Akello." — c4
  2. "'We will help you find Simba,' said Opolot." — c5, c6
  3. "The three friends started to look everywhere in the village." — c1, c2, c3
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c4 · 3→c5, c6
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5, c6

## s3 — Search at borehole
- 배경: bg-03
- 등장: Akello idle [0.2, 0.7]; Opolot idle [0.4, 0.7]; Auma idle [0.6, 0.7]; women shake-head [0.8, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Opolot from left, pose idle
  - c3: enter Auma from left, pose idle
  - c4: enter women from right, pose shake-head
  - c5: pose Auma point
  - c6: react women shake-head
  - c7: move Akello to [0.3, 0.7], pose idle
  - c8: move Opolot to [0.5, 0.7], pose idle
- 문장 (Int1):
  1. "First they walked to the borehole to look for Simba." — c1, c2, k1
  2. "'Simba! Simba!' they called, but no dog came." — c5, c6
  3. "Auma said, 'Let us look along the market road.'" — c5
- Starter 연결: 1→c1, c4 · 2→c7
- Easy 연결: 1→c1, c4, k1 · 2→c5
- Int2 연결: 1→c1, c2, k1 · 2→c5, c6 · 3→c7, c8

## s4 — Market road and big garden
- 배경: bg-04
- 등장: Akello idle [0.2, 0.7]; Opolot idle [0.4, 0.7]; Auma idle [0.6, 0.7]; Apio sell [0.8, 0.6]
- 카메라: k1 zoom-in Apio 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Opolot from left, pose idle
  - c3: enter Auma from left, pose idle
  - c4: enter Apio from right, pose sell
  - c5: fx boda boda sound
  - c6: pose Akello call
  - c7: move Akello to [0.3, 0.7], pose idle
  - c8: move Opolot to [0.5, 0.7], pose idle
  - c9: move Auma to [0.7, 0.7], pose idle
- 문장 (Int1):
  1. "The children walked past the market road and the big garden." — c1, c4, k1
  2. "They asked people but nobody had seen the little dog." — c5, c7, c8
  3. "Akello felt tired, but her friends said, 'Do not stop.'" — c6
- Starter 연결: 1→c7, c8 · 2→c1
- Easy 연결: 1→c1, c7, c8 · 2→c2
- Int2 연결: 1→c1, c4, k1 · 2→c5, c7, c8 · 3→c6

## s5 — Found behind mango tree
- 배경: bg-01
- 등장: Akello idle [0.2, 0.7]; Opolot idle [0.4, 0.7]; Auma listen [0.6, 0.7]; Simba wag-tail [0.8, 0.7]
- 카메라: k1 focus Simba 1.2x 1200ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Opolot from left, pose idle
  - c3: enter Auma from left, pose listen
  - c4: pose Auma point
  - c5: enter Simba from right, pose wag-tail
  - c6: pose Akello hug
  - c7: move Akello to [0.5, 0.7], pose hug
- 문장 (Int1):
  1. "Then Auma heard a small sound behind the mango tree." — c3
  2. "'Listen!' she said. 'I can hear something there.'" — c4
  3. "The children ran and found Simba behind the tree." — c5, c6, k1
- Starter 연결: 1→c3 · 2→c5
- Easy 연결: 1→c3 · 2→c5
- Int2 연결: 1→c3 · 2→c4 · 3→c5, c6, k1

## s6 — Happy reunion
- 배경: bg-01
- 등장: Akello hug [0.3, 0.7]; Simba wag-tail [0.5, 0.7]; Opolot idle [0.2, 0.7]; Auma idle [0.4, 0.7]; Jajja smile [0.7, 0.6]
- 카메라: k1 zoom-out Simba 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Akello from left, pose hug
  - c2: enter Simba from right, pose wag-tail
  - c3: enter Opolot from left, pose idle
  - c4: enter Auma from left, pose idle
  - c5: enter Jajja from right, pose smile
  - c6: emphasise Akello hug
  - c7: fx cheering sound
- 문장 (Int1):
  1. "Simba jumped up and licked Akello's happy face." — c1, c2
  2. "'Thank you, my friends,' said Akello. 'You helped me find him.'" — c6, c3, c4
  3. "The friends walked home together with Simba wagging his tail." — c5, c7
- Starter 연결: 1→c2 · 2→c6
- Easy 연결: 1→c1, c2 · 2→c7 · 3→c6
- Int2 연결: 1→c1, c2 · 2→c6, c3, c4 · 3→c5, c7

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the children find Simba at the borehole?' · 선택지: Yes, No · 정답: No · 힌트: They search but Simba is not there.
- i2: quiz, after s4 — 'What did Akello\'s mother Apio sell at the market?' · 선택지: Tomatoes and onions, Mangoes, Cassava · 정답: Tomatoes and onions · 힌트: She sold tomatoes and onions at the market road.
- i3: tap, after s3 — 'Tap the women to see them shake their heads.' · 대상: women · 반응: shake-head react
- i4: tap, after s5 — 'Tap Simba to see him wag his tail.' · 대상: Simba · 반응: wag-tail react
- i5: tap, after s6 — 'Tap Jajja to see her smile.' · 대상: Jajja · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s2 오토바이 소리, s3 물 긷는 소리, s5 작은 소리, s6 환호 소리

## 일러스트 명세
- 배경 (4장): bg-01 home compound; bg-02 village road; bg-03 borehole; bg-04 market road and big garden
- 인물 포즈: Akello idle, call, hug, run; Opolot idle, play, help; Auma idle, listen, point, play; Simba idle, stuck, wag-tail; Apio sell; Nono wonder; Jajja smile; women shake-head
- 핵심 사물: mango on-tree; mango fallen
- 총 파일 수: 24개 (상한 24개)