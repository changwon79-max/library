# christmas-party — The Christmas Party — 연출 가이드

*교훈: Christmas is giving. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 노란 꽃무늬 드레스를 입은 소녀 · 포즈: idle, walk, hold-present, give-present
- Jajja — 외형: 온화한 할머니 · 포즈: idle, give-present, hug
- Opolot — 외형: 소년 친구 · 포즈: walk
- Auma — 외형: 소녀 친구 · 포즈: walk
- Etop — 외형: 꼬마 소년 · 포즈: run
- Simba — 외형: 개 · 포즈: trot, rest
- Madam Rose — 외형: 교사 · 포즈: sing
- Nono — 외형: 염소 · 포즈: rest
- small girl — 외형: 작고 조용한 소녀 · 포즈: sad, open-present

## 사물 시트
- present — 상태: wrapped → held → given → opened

## s1 — Jajja gives the present
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Jajja idle [0.7, 0.7]
- 카메라: k1 zoom-in present 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose idle
  - c3: pose Jajja give-present
  - c4: pose Akello hold-present
  - c5: pose Jajja hug
- 문장 (Int1):
  1. "It was Christmas morning in the village near Soroti." — c1, c2
  2. "Akello put on her yellow flower dress and tied red ribbons in her braids." — c3, c4, k1
  3. "Jajja gave Akello a small present for the party." — c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4 · 3→c5
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5

## s2 — Walk to church
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.35, 0.7]; Auma walk [0.5, 0.7]; Etop run [0.65, 0.7]; Simba trot [0.8, 0.75]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from left, pose walk
  - c3: enter Auma from left, pose walk
  - c4: enter Etop from left, pose run
  - c5: enter Simba from left, pose trot
  - c6: move Akello to [0.6, 0.7], pose walk
  - c7: move Opolot to [0.75, 0.7], pose walk
  - c8: move Auma to [0.9, 0.7], pose walk
- 문장 (Int1):
  1. "Akello walked to church with her friends Opolot, Auma and little Etop." — c1, c2, c3
  2. "Simba trotted beside them wagging his tail." — c5
  3. "'Hurry, the party is starting!' Opolot called happily." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c4 · 3→c5
- Int2 연결: 1→c1, c2, c3 · 2→c6, c7, k1 · 3→c5

## s3 — Church singing
- 배경: bg-03
- 등장: Akello hold-present [0.3, 0.6]; Madam Rose sing [0.7, 0.5]; Opolot walk [0.2, 0.7]; Auma walk [0.8, 0.7]; Etop run [0.4, 0.75]; Simba trot [0.9, 0.75]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose hold-present
  - c2: enter Madam Rose from right, pose sing
  - c4: pose Akello hold-present
  - c5: move Akello to [0.5, 0.65], pose idle
- 문장 (Int1):
  1. "The church hall was bright with paper flowers and balloons." — c1, k1
  2. "Madam Rose led the children in a loud, happy song." — c2
  3. "Akello held the present close and sang too." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4, c5

## s4 — Girl alone
- 배경: bg-03
- 등장: Akello idle [0.4, 0.6]; small girl sad [0.7, 0.6]
- 카메라: k1 focus small girl 1.2x 1200ms
- 연출:
  - c1: pose Akello idle
  - c2: emphasise small girl sad
  - c3: pose Akello idle
- 문장 (Int1):
  1. "Then Akello saw a small girl sitting alone in a corner." — c1, k1
  2. "The girl had no present and her eyes were sad." — c2
  3. "Akello felt sorry for the quiet girl." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Giving the present
- 배경: bg-03
- 등장: Akello give-present [0.4, 0.6]; small girl open-present [0.6, 0.6]
- 카메라: k1 zoom-in present 1.0x → 1.4x 1500ms
- 연출:
  - c1: move Akello to [0.5, 0.6], pose give-present
  - c2: pose small girl open-present
  - c4: pose Akello idle
- 문장 (Int1):
  1. "Akello went to the girl and gave her the present." — c1, k1
  2. "'This is for you,' Akello said with a kind smile." — c1
  3. "The girl laughed and clapped her hands." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s6 — Home again
- 배경: bg-01
- 등장: Akello idle [0.4, 0.7]; Jajja idle [0.6, 0.7]; Nono rest [0.3, 0.8]; Simba rest [0.7, 0.8]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose idle
  - c3: enter Nono from fade, pose rest
  - c4: enter Simba from fade, pose rest
  - c5: pose Akello idle
  - c6: pose Jajja hug
  - c7: pose Akello idle
- 문장 (Int1):
  1. "Back home, Akello told Jajja about the girl." — c1, c2
  2. "'I gave my present away, Jajja,' Akello said." — c5
  3. "Jajja smiled and said, 'Christmas is giving, my child.'" — c6
- Starter 연결: 1→c1 · 2→c6
- Easy 연결: 1→c1, c2 · 2→c6
- Int2 연결: 1→c1, c2, c3 · 2→c5 · 3→c6 · 4→c7, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will Akello do when she sees the girl with no present?' · 선택지: Keep her present, Give her present away · 정답: Give her present away · 힌트: Jajja said Christmas is giving.
- i2: tap, after s4 — 'Tap the small girl to see her reaction.' · 대상: small girl · 반응: sad react
- i3: tap, after s5 — 'Tap the present to see it open.' · 대상: present · 반응: opened react
- i4: quiz, after s6 — 'What did Jajja say Christmas is?' · 선택지: Giving, Singing, Eating · 정답: Giving · 힌트: Jajja said it at the start and end.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 종이 포장지 소리, s2 먼지 길 발소리, s3 노래 소리, s6 저녁 벌레 소리

## 일러스트 명세
- 배경 (3장): bg-01 dry-season village under mango tree; bg-02 dusty road to church; bg-03 decorated church hall with paper flowers and balloons
- 인물 포즈: Akello idle, walk, hold-present, give-present; Jajja idle, give-present, hug; Opolot walk; Auma walk; Etop run; Simba trot, rest; Madam Rose sing; Nono rest; small girl sad, open-present
- 핵심 사물: present wrapped; present held; present given; present opened
- 총 파일 수: 23개 (상한 24개)