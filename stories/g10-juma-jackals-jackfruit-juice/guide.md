# juma-jackals-jackfruit-juice — Juma Jackal's Jackfruit Juice — 연출 가이드

*교훈: Always be honest. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Jolly juice! Jackfruit juice!"이 나올 때마다 Juma가 주스 병을 들고 외치는 포즈(call)로 통통, 글자 배지 fx "J j — juice!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). J로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- juma — 외형: 자칼, 앞치마, 웃는 얼굴 · 포즈: idle, call, think, run, happy, cheer
- jamila — 외형: 기린 Jamila, 손가방 · 포즈: pay, idle, happy
- customers — 외형: 가게 앞에 줄 선 동물 손님들 · 포즈: queue

## 사물 시트
- juice — 잭프루트 주스가 든 큰 주전자와 병 · 상태: jugs
- coins — 동전 몇 개 (하나 더 많게) · 상태: extra
- jar — 찾기 장면 그림: jar · 상태: shown
- jeep — 찾기 장면 그림: jeep · 상태: shown
- jacket — 찾기 장면 그림: jacket · 상태: shown
- jumper — 찾기 장면 그림: jumper · 상태: shown
- jelly — 찾기 장면 그림: jelly · 상태: shown

## s1 — Juma's juice
- 배경: bg-01
- 등장: juma idle [0.38, 0.78]; juice jugs [0.62, 0.8]
- 카메라: k1 zoom-in juice 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter juma from left, pose idle
  - c2: emphasise juice jugs
  - c3: react juma call
  - c4: fx J j — juice!
- 문장 (Int1):
  1. "Juma Jackal makes jackfruit juice in big jugs." — c1, c2, k1
  2. "He sells it at his stall by the road." — c2
  3. "Jolly juice! Jackfruit juice!" — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3, c4, k1
- Easy 연결: 1→c1, c2 · 2→c2 · 3→c3, c4, k1
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3, c4

## s2 — Come and buy!
- 배경: bg-01
- 등장: juma call [0.38, 0.78]; juice jugs [0.62, 0.8]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose juma call
  - c2: fx Phew, it is hot!
  - c3: react juma call
  - c4: fx J j — juice!
- 문장 (Int1):
  1. "'Come and buy my juice!' calls Juma." — c1
  2. "Jolly juice! Jackfruit juice!" — c3, c4
  3. "It is a hot day." — c2, k1
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c3, c4, k1
- Int2 연결: 1→c1 · 2→c3, c4 · 3→c2, k1

## s3 — Too much money
- 배경: bg-01
- 등장: juma idle [0.3, 0.78]; juice jugs [0.44, 0.8]; coins extra [0.56, 0.84]; jamila pay [0.74, 0.7]
- 카메라: k1 zoom-in coins 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter jamila from right, pose pay
  - c2: emphasise coins extra
  - c4: emphasise juice jugs
  - c3: exit jamila to right
- 문장 (Int1):
  1. "Jamila Giraffe buys a jug of jackfruit juice." — c1, c4
  2. "She gives Juma too much money by mistake." — c2, k1
  3. "Then she walks away." — c3
- Starter 연결: 1→c1, c4 · 2→c2, k1
- Easy 연결: 1→c1, c4 · 2→c2, c3, k1
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c3

## s4 — This is yours!
- 배경: bg-02
- 등장: juma think [0.2, 0.78]; jamila idle [0.78, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose juma think
  - c2: move juma to [0.56, 0.78], pose run
  - c3: pose jamila happy
- 문장 (Int1):
  1. "Juma looks at the extra money." — c1
  2. "He could keep it, but he jogs after Jamila." — c1, c2, k1
  3. "'Jamila, this is yours!' he says." — c3
- Starter 연결: 1→c2, k1 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c1, c2, k1 · 3→c3

## s5 — Honest Juma
- 배경: bg-01
- 등장: juma happy [0.3, 0.78]; juice jugs [0.46, 0.8]; customers queue [0.68, 0.78]; jamila happy [0.88, 0.7]
- 카메라: k1 zoom-out juma 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jamila happy
  - c2: enter customers from right, pose queue
  - c3: react juma happy
  - c4: emphasise juice jugs
  - c5: react juma call
  - c6: fx J j — juice!
- 문장 (Int1):
  1. "Jamila tells all her friends about honest Juma." — c1, c3
  2. "Jolly juice! Jackfruit juice!" — c5, c6
  3. "Now his stall is the busiest on the road." — c2, k1
- Starter 연결: 1→c2, c1 · 2→c5, c6, k1
- Easy 연결: 1→c1, c3 · 2→c5, c6 · 3→c2, k1
- Int2 연결: 1→c1, c3, c4 · 2→c5, c6, k1 · 3→c2, c3, c4

## s6 — Find the j things
- 배경: bg-03
- 등장: jar shown [0.18, 0.82]; jeep shown [0.36, 0.62]; jacket shown [0.55, 0.82]; jumper shown [0.72, 0.62]; jelly shown [0.88, 0.82]; juma idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise jar shown
  - c2: emphasise jeep shown
  - c3: emphasise jacket shown
  - c4: emphasise jumper shown
  - c5: emphasise jelly shown
  - c6: react juma idle
  - c7: fx Find the j things!
- 문장 (Int1):
  1. "Look around and find things that begin with j." — c6, c7
  2. "There is a jar, a jeep, a jacket and a jumper." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Jj Cheer
- 배경: bg-01
- 등장: juma cheer [0.4, 0.78]; jamila happy [0.7, 0.7]; juice jugs [0.55, 0.82]; jar shown [0.12, 0.2]; jeep shown [0.31, 0.2]; jacket shown [0.5, 0.2]; jumper shown [0.69, 0.2]; jelly shown [0.88, 0.2]
- 카메라: k1 zoom-out juma 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx J j!
  - c2: pose juma cheer
  - c3: emphasise jar shown
  - c4: emphasise jeep shown
  - c5: emphasise jacket shown
  - c6: emphasise jumper shown
  - c7: emphasise jelly shown
  - c8: react jamila happy
- 문장 (Int1):
  1. "J is for Juma, the jackal." — c1, c2
  2. "J is for jackfruit, juice and jug." — c1
  3. "J is for jar and jeep." — c1, c3, c4
  4. "Clap for J and j!" — c8, k1
- Starter 연결: 1→c1, c2 · 2→c8, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c8, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1, c3, c4 · 4→c1, c5, c6 · 5→c8, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the juice.' · 대상: juice · 반응: jugs react
- i2: predict, after s3 — 'What will Juma do with the extra money?' · 선택지: Give it back / Keep it · 정답: Give it back · 힌트: Juma is honest.
- i3: tap, after s6 — 'Tap the jar.' · 대상: jar · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with j?' · 선택지: pen / cat / juice · 정답: juice · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Jolly juice! Jackfruit juice!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- J로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s1 주스 따르는 소리, s3 동전 짤랑, s4 다다닥 뛰는 소리, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (3장): bg-01 잭프루트 나무 아래 길가 주스 가게; bg-02 가게에서 이어지는 길; bg-03 j로 시작하는 물건이 가득한 시장
- 인물 포즈: juma idle, call, think, run, happy, cheer; jamila pay, idle, happy; customers queue
- 핵심 사물: juice jugs; coins extra; jar shown; jeep shown; jacket shown; jumper shown; jelly shown
- s6 찾기 장면: jar, jeep, jacket, jumper, jelly — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 20개 (상한 24개)
