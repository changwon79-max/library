# mufaros-beautiful-daughters — Mufaro's Beautiful Daughters — 연출 가이드

*교훈: Kindness brings blessing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Nyasha — 외형: 부드러운 눈과 따뜻한 미소를 가진 소녀 · 포즈: idle, walk, give-food, kind, queen, hug
- Manyara — 외형: 높은 턱과 날카로운 눈매를 가진 소녀 · 포즈: idle, walk, cross, sorry, hug
- Mufaro — 외형: 수염 난 친절한 아버지 · 포즈: idle, smile
- old man — 외형: 지팡이를 짚은 허름한 노인 · 포즈: ask-food, bless
- Snake — 외형: 나무 위에 말린 지혜로운 뱀 · 포즈: speak, transform
- King — 외형: 왕관을 쓴 위엄 있는 왕 · 포즈: reveal

## 사물 시트
- basket — 상태: full → empty

## s1 — The sisters at home
- 배경: bg-01
- 등장: Nyasha idle [0.3, 0.6]; Manyara idle [0.7, 0.6]
- 카메라: k1 focus Nyasha 1.2x 1500ms; k2 focus Manyara 1.2x 1500ms
- 연출:
  - c1: enter Nyasha from left, pose idle
  - c2: enter Manyara from right, pose idle
  - c3: pose Nyasha kind
  - c4: pose Manyara cross
  - c5: emphasise Manyara cross
- 문장 (Int1):
  1. "Nyasha and Manyara lived with their father, Mufaro, in a sunny village." — c1, c2, k1
  2. "Nyasha was kind to everyone, but Manyara was proud and cross." — c3, c4
  3. "'One day I will be queen,' Manyara said." — c5, k2
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5, k2

## s2 — The journey begins
- 배경: bg-02
- 등장: Nyasha walk [0.2, 0.65]; Manyara walk [0.4, 0.65]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Nyasha from left, pose walk
  - c2: enter Manyara from left, pose walk
  - c3: move Manyara to [0.8, 0.6], pose walk
  - c4: exit Manyara to right
- 문장 (Int1):
  1. "That morning the king called every girl to his city." — c1, c2
  2. "Mufaro sent both sisters travelling down the long, dusty road." — c1, c2, k1
  3. "Manyara hurried ahead to be first." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1

## s3 — Manyara meets the strangers
- 배경: bg-02
- 등장: Manyara walk [0.2, 0.65]; old man ask-food [0.6, 0.6]; Snake speak [0.5, 0.3]
- 카메라: k1 focus old man 1.2x 1500ms; k2 focus Snake 1.2x 1500ms
- 연출:
  - c1: enter Manyara from left, pose walk
  - c2: enter old man from right, pose ask-food
  - c3: pose Manyara cross
  - c4: emphasise Manyara cross
  - c5: enter Snake from top, pose speak
  - c6: react Manyara cross
  - c7: move Manyara to [0.9, 0.6], pose walk
  - c8: exit Manyara to right
- 문장 (Int1):
  1. "On the road, an old man asked Manyara for food." — c1, c2, k1
  2. "'No! It is mine,' she said, and walked on." — c3, c4
  3. "A snake in a tree spoke, but she just laughed." — c5, c6, k2
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1 · 2→c1, c2, c3 · 3→c5, c6
- Int2 연결: 1→c1, c2, k1 · 2→c4 · 3→c5, c6, k2

## s4 — Nyasha meets the strangers
- 배경: bg-02
- 등장: Nyasha walk [0.2, 0.65]; old man ask-food [0.6, 0.6]; Snake speak [0.5, 0.3]
- 카메라: k1 focus old man 1.2x 1500ms; k2 focus Snake 1.2x 1500ms
- 연출:
  - c1: enter Nyasha from left, pose walk
  - c2: pose Nyasha kind
  - c3: enter old man from right, pose ask-food
  - c4: pose Nyasha give-food
  - c5: react old man bless
  - c6: pose basket empty
  - c7: enter Snake from top, pose speak
  - c8: pose Nyasha idle
  - c9: emphasise Snake speak
- 문장 (Int1):
  1. "Later, Nyasha walked the same road." — c1, c2
  2. "She gave the old man her food, and he smiled." — c3, c4, k1
  3. "She was kind to the snake too, and it hissed, 'Thank you.'" — c7, c8, k2
- Starter 연결: 1→c4 · 2→c7, c8
- Easy 연결: 1→c3, c4, k1 · 2→c7, c8, k2
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c7, c8, k2

## s5 — The palace revelation
- 배경: bg-03
- 등장: Nyasha idle [0.3, 0.6]; Snake speak [0.7, 0.5]; King reveal [0.5, 0.5]
- 카메라: k1 zoom-in Snake 1.0x → 1.3x 2000ms; k2 focus King 1.2x 1500ms
- 연출:
  - c1: enter Nyasha from left, pose idle
  - c2: enter Snake from right, pose speak
  - c3: pose Snake transform
  - c4: pose King reveal
  - c5: pose King reveal
  - c6: pose Nyasha queen
  - c7: emphasise King reveal
- 문장 (Int1):
  1. "At the palace, the snake stood up and became the king." — c1, c2
  2. "'I was the old man too,' he said gently." — c3, c4, k1
  3. "'Your kind heart will make you a fine queen.'" — c6, c7, k2
- Starter 연결: 1→c5 · 2→c7
- Easy 연결: 1→c2, c5 · 2→c7
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5, k2 · 4→c6, c7, k2

## s6 — Peace at home
- 배경: bg-01
- 등장: Manyara sorry [0.2, 0.6]; Nyasha idle [0.5, 0.6]; Mufaro smile [0.7, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Manyara from left, pose sorry
  - c2: enter Nyasha from right, pose idle
  - c3: pose Manyara sorry
  - c4: pose Nyasha hug
  - c5: react Manyara hug
  - c6: enter Mufaro from left, pose smile
  - c8: emphasise Mufaro smile
- 문장 (Int1):
  1. "Manyara went back home, quiet and sad." — c1
  2. "'I am sorry, Nyasha,' she said, and Nyasha hugged her." — c3, c4, c5
  3. "Mufaro smiled and said, 'Kindness brings blessing.'" — c6, c8, k1
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c3, c4, c5 · 3→c8
- Int2 연결: 1→c1 · 2→c3, c4, c5 · 3→c6, c8, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Nyasha to see her kind smile.' · 대상: Nyasha · 반응: kind react
- i2: tap, after s3 — 'Tap the snake to hear his warning.' · 대상: Snake · 반응: speak react
- i3: predict, after s4 — 'Will the king choose Nyasha as queen?' · 선택지: Yes, No · 정답: Yes · 힌트: The snake whispered she has a beautiful heart.
- i4: quiz, after s5 — 'Who was the old man on the road?' · 선택지: The king, A wizard, A farmer · 정답: The king · 힌트: The king explained he was the old man too.
- i5: tap, after s6 — 'Tap Manyara to see her learn kindness.' · 대상: Manyara · 반응: sorry react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s3 뱀 소리, s5 변신 소리, s6 포옹 소리

## 일러스트 명세
- 배경 (3장): bg-01 quiet village home; bg-02 dusty road to the city; bg-03 royal palace garden
- 인물 포즈: Nyasha idle, walk, give-food, kind, queen, hug; Manyara idle, walk, cross, sorry, hug; Mufaro idle, smile; old man ask-food, bless; Snake speak, transform; King reveal
- 핵심 사물: basket full; basket empty
- 총 파일 수: 23개 (상한 24개)