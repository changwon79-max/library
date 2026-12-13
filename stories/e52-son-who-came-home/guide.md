# son-who-came-home — The Son Who Came Home — 연출 가이드

*교훈: God welcomes us home when we come back to him. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- father — 외형: 흰 수염의 따뜻한 아버지, 긴 옷 · 포즈: idle, run, hug, plead
- younger-son — 외형: 젊은 남자, 여행 옷 · 포즈: ask, walk, sad, hug
- older-son — 외형: 젊은 남자, 일하는 옷 · 포즈: idle, angry, listen

## 사물 시트
- money — 상태: given → gone
- robe — 상태: folded → worn

## s1 — The younger son asks
- 배경: bg-01
- 등장: father idle [0.35, 0.75]; younger-son ask [0.6, 0.75]; money given [0.88, 0.8]
- 카메라: k1 zoom-in younger-son 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter father from left, pose idle
  - c2: enter younger-son from right, pose ask
  - c3: emphasise money given
  - c4: enter money from fade
  - c5: react father
- 문장 (Int1):
  1. "A kind father lived with his two sons." — c1
  2. "The younger son said, 'Father, give me my share.'" — c2
  3. "The father gave him money, though his heart was sad." — c3, k1, c4, c5
- Starter 연결: 1→c1 · 2→c3, c4, c5
- Easy 연결: 1→c1 · 2→c3, c4, c5
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1, c4, c5

## s2 — Money spent far away
- 배경: bg-02
- 등장: younger-son walk [0.5, 0.75]; money given [0.12, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter younger-son from left, pose walk
  - c2: emphasise money given
  - c3: pose younger-son sad
  - c4: emphasise money gone
  - c5: enter money from fade
- 문장 (Int1):
  1. "The son packed his things and travelled far away." — c1
  2. "In the far country, he spent money on parties." — c2, c5
  3. "Soon all his money was gone." — c4, k1
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c4, c5
- Int2 연결: 1→c1 · 2→c2, c5 · 3→c4, k1

## s3 — Hungry among the pigs
- 배경: bg-03
- 등장: younger-son sad [0.5, 0.75]
- 카메라: k1 zoom-out younger-son 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter younger-son from right, pose sad
  - c2: fx dry wind over the fields
  - c3: pose younger-son sad
- 문장 (Int1):
  1. "Then hard times came, and food became scarce." — c1
  2. "He found work feeding pigs in the fields." — c2
  3. "He was so hungry, even pig food looked good." — c3, k1
- Starter 연결: 1→c1 · 2→c3, k1
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Father runs to meet him
- 배경: bg-04
- 등장: younger-son walk [0.3, 0.75]; father run [0.7, 0.75]
- 카메라: k1 zoom-in father 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter younger-son from left, pose walk
  - c2: enter father from right, pose run
  - c3: pose father hug
  - c4: pose younger-son hug
- 문장 (Int1):
  1. "'I will go home,' he said sadly." — c1
  2. "While he was still far away, his father saw him." — c2
  3. "The father ran, hugged him, and kissed him." — c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c2 · 3→c4, k1

## s5 — Robe, ring and feast
- 배경: bg-01
- 등장: father idle [0.35, 0.75]; younger-son hug [0.6, 0.75]; robe folded [0.5, 0.6]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose father idle
  - c2: emphasise robe folded
  - c3: emphasise robe worn
  - c4: fx joyful music and dancing
- 문장 (Int1):
  1. "'Bring the best robe and a ring,' said Father." — c1
  2. "Put shoes on his feet and prepare a feast." — c2
  3. "'My son was lost, but now he is found.'" — c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c2 · 3→c4, k1

## s6 — The older son outside
- 배경: bg-01
- 등장: older-son angry [0.6, 0.75]; father plead [0.35, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter older-son from right, pose angry
  - c2: pose older-son angry
  - c3: enter father from left, pose plead
  - c4: pose older-son listen
- 문장 (Int1):
  1. "The older son came from the fields, hearing music." — c1
  2. "He felt angry and would not go in." — c2, k1
  3. "'Please come,' said Father. 'Your brother is home.'" — c4
- Starter 연결: 1→c1, k1 · 2→c4
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the younger son.' · 대상: younger-son · 반응: ask react
- i2: predict, after s3 — 'What will the son do now?' · 선택지: go home / stay hungry · 정답: go home · 힌트: Think about his father's house.
- i3: tap, after s4 — 'Tap the father.' · 대상: father · 반응: hug react
- i4: quiz, after s6 — 'What did the father do when he saw his son?' · 선택지: ran and hugged him / shut the door · 정답: ran and hugged him · 힌트: Think about the long road home.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 달려가는 발걸음, s5 잔치 음악

## 일러스트 명세
- 배경 (4장): bg-01 집과 마당이 있는 빈 장소; bg-02 먼 나라 마을 거리; bg-03 돼지 우리와 들판; bg-04 집으로 이어지는 긴 길
- 인물 포즈: father idle, run, hug, plead; younger-son ask, walk, sad, hug; older-son idle, angry, listen
- 핵심 사물: money given; money gone; robe folded; robe worn
- 총 파일 수: 19개 (상한 24개)
