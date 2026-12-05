# scorpion-saves-goat — How the Scorpion Saved the Goat — 연출 가이드

*교훈: Even a small friend with courage can give great help. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- scorpion — 외형: 작은 갈색 전갈, 집게발과 독침 있음 · 포즈: idle, scurry, sting, brave
- goat — 외형: 온순한 흰 염소, 뿔 있음 · 포즈: idle, graze, frightened, grateful, safe
- hyena — 외형: 굶주린 점박이 하이에나, 날카로운 이빨 · 포즈: idle, prowl, growl, yelp, flee

## 사물 시트
- 없음

## s1 — The grazing goat
- 배경: bg-01
- 등장: goat graze [0.5, 0.7]
- 카메라: k1 zoom-in goat 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter goat from left, pose graze
  - c2: fx warm sunlight
  - c3: fx birds singing
- 문장 (Int1):
  1. "A gentle goat grazed on lush green grass." — c1
  2. "The bright sun warmed the quiet meadow gently." — c2
  3. "Colourful birds sang softly above the peaceful scene." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — The hyena approaches
- 배경: bg-01
- 등장: goat frightened [0.5, 0.7]; hyena prowl [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter hyena from left, pose prowl
  - c2: move hyena to [0.5, 0.7], pose prowl
  - c3: pose goat frightened
  - c4: fx low growl
- 문장 (Int1):
  1. "A very hungry hyena crept near the grazing goat." — c1, c2, k1
  2. "The frightened goat lifted its head in sudden alarm." — c3
  3. "A low growl echoed loudly across the open plain." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3 · 3→c4
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c4

## s3 — The scorpion hurries
- 배경: bg-01
- 등장: scorpion scurry [0.1, 0.8]; hyena prowl [0.5, 0.7]; goat frightened [0.5, 0.7]
- 카메라: k1 zoom-in scorpion 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter scorpion from bottom, pose scurry
  - c2: move scorpion to [0.4, 0.7], pose scurry
  - c3: emphasise scorpion brave
  - c4: fx determined scurry
- 문장 (Int1):
  1. "A tiny scorpion noticed the looming danger very nearby." — c1
  2. "It scurried quickly toward the menacing hyena with purpose." — c2, k1
  3. "The brave scorpion felt great courage despite its small size." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s4 — The sting
- 배경: bg-01
- 등장: scorpion sting [0.4, 0.7]; hyena yelp [0.5, 0.7]; goat grateful [0.5, 0.7]
- 카메라: k1 focus hyena 1.2x 1200ms
- 연출:
  - c1: pose scorpion sting
  - c2: react hyena yelp
  - c3: move hyena to [0.7, 0.7], pose flee
  - c4: pose goat grateful
- 문장 (Int1):
  1. "The sharp scorpion stung the hyena sharply on the paw." — c1, k1
  2. "The hyena yelped loudly and turned away very fast." — c2, c3
  3. "The grateful goat watched the brave rescue unfold." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s5 — Peace returns
- 배경: bg-01
- 등장: hyena flee [0.5, 0.7]; goat safe [0.5, 0.7]; scorpion idle [0.4, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move hyena to [1.0, 0.7], pose flee
  - c2: exit hyena to right
  - c3: pose goat safe
  - c4: pose scorpion idle
  - c5: fx peaceful meadow ambience
- 문장 (Int1):
  1. "The hyena fled swiftly across the wide open plain." — c1, c2, k1
  2. "The goat stood safe and calm once more." — c3
  3. "Peace returned gently to the quiet meadow at last." — c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3 · 3→c4, c5
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c4, c5 · 4→c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will the tiny scorpion do?' · 선택지: Run away, Help the goat, Hide in fear · 정답: Help the goat · 힌트: The scorpion is brave despite its size.
- i2: tap, after s3 — 'Tap the scorpion to see it scurry.' · 대상: scorpion · 반응: scurry react
- i3: tap, after s4 — 'Tap the hyena to hear it yelp.' · 대상: hyena · 반응: yelp react
- i4: quiz, after s5 — 'Who stung the hyena to save the goat?' · 선택지: The goat, The scorpion, The birds · 정답: The scorpion

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 새소리, s2 하이에나 으르렁거림, s3 전갈 바스락거림, s4 독침 소리와 비명, s5 평화로운 풀밭 분위기

## 일러스트 명세
- 배경 (1장): bg-01 sunny meadow
- 인물 포즈: scorpion idle, scurry, sting, brave; goat idle, graze, frightened, grateful, safe; hyena idle, prowl, growl, yelp, flee
- 핵심 사물: 없음
- 총 파일 수: 15개 (상한 24개)
