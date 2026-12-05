# church-sunday — The Church Sunday — 연출 가이드

*교훈: Sing with a happy heart. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: wake, speak, walk, wave, wear-dress, take-bag, smile, worried, brushed-hair
- Apio — 외형: 어머니 · 포즈: help-dress
- Etop — 외형: 오빠 · 포즈: chase
- Nono — 외형: 염소 · 포즈: graze
- Okello — 외형: 소년 · 포즈: smile
- Jajja — 외형: 할머니 · 포즈: smile
- Opolot — 외형: 소년 친구 · 포즈: walk, smile
- Auma — 외형: 소녀 친구 · 포즈: walk, smile
- Madam Rose — 외형: 합창 지휘자 · 포즈: raise-hand, conduct

## 사물 시트
- yellow-flower-dress — 상태: unworn → worn
- two-braids — 상태: unbrushed → brushed
- cloth-bag — 상태: at-home → carried

## s1 — Sunday morning at home
- 배경: bg-01
- 등장: Akello wake [0.3, 0.7]; Etop chase [0.7, 0.7]; Nono graze [0.75, 0.75]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose wake
  - c2: enter Etop from right, pose chase
  - c3: enter Nono from right, pose graze
  - c7: pose Akello speak
- 문장 (Int1):
  1. "It was Sunday morning in the village near Soroti." — c1, k1
  2. "Akello fed Nono the goat while Simba watched." — c3, c7
  3. "'Today I sing at church,' Akello told Etop." — c7, c2
- Starter 연결: 1→c1 · 2→c7
- Easy 연결: 1→c1 · 2→c7
- Int2 연결: 1→c1 · 2→c3, c7 · 3→c7, c2
## s2 — Getting dressed with Apio
- 배경: bg-01
- 등장: Akello wear-dress [0.5, 0.7]; Apio help-dress [0.45, 0.65]; Okello smile [0.7, 0.6]; Jajja smile [0.3, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Apio help-dress
  - c3: pose Akello wear-dress
  - c4: pose Akello brushed-hair
  - c6: pose Akello take-bag
  - c7: pose Akello wave
  - c8: react Jajja smile
  - c9: pose Okello smile
- 문장 (Int1):
  1. "Apio helped Akello put on her favourite yellow flower dress." — c1, c3, c4
  2. "Okello smiled and said, 'You look beautiful.'" — c9
  3. "Akello took her small cloth bag and waved to Jajja." — c6, c7, c8
- Starter 연결: 1→c3 · 2→c1
- Easy 연결: 1→c1, c3 · 2→c6
- Int2 연결: 1→c1, c3, c4 · 2→c9 · 3→c6, c7, c8
## s3 — Walking to church with friends
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.35, 0.7]; Auma walk [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from left, pose walk
  - c3: enter Auma from left, pose walk
  - c4: pose Akello speak
  - c5: react Opolot smile
  - c6: react Auma smile
  - c7: move Akello to [0.7, 0.7], pose walk
  - c8: move Opolot to [0.7, 0.7], pose walk
  - c9: move Auma to [0.7, 0.7], pose walk
  - c10: fx dust rising
- 문장 (Int1):
  1. "On the dusty road, Akello met her friends Opolot and Auma." — c1, c2, c3
  2. "'Are you ready to sing?' Auma asked with a laugh." — c4, c5, c6
  3. "'Yes, I practised the song all week,' Akello answered." — c7, c8, c9
- Starter 연결: 1→c1, c2, c3 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5, c6 · 3→c7, c8, c10

## s4 — The choir sings
- 배경: bg-03
- 등장: Madam Rose raise-hand [0.5, 0.3]; Akello speak [0.4, 0.65]; Opolot smile [0.3, 0.65]; Auma smile [0.6, 0.65]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Madam Rose raise-hand
  - c2: emphasise Akello worried
  - c3: pose Opolot smile
  - c4: pose Auma smile
  - c5: pose Akello speak
- 문장 (Int1):
  1. "At church, Madam Rose stood before the children's choir." — c1, k1
  2. "Akello and the choir began to sing with joy." — c5
  3. "Everyone clapped along to the sweet music." — c3, c4
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4, c5
## s5 — Akello forgets the words
- 배경: bg-03
- 등장: Akello worried [0.5, 0.6]; Madam Rose conduct [0.5, 0.3]; Opolot smile [0.3, 0.6]; Auma smile [0.7, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello worried
  - c2: pose Akello smile
  - c3: pose Madam Rose conduct
  - c4: fx clapping sound
- 문장 (Int1):
  1. "Suddenly Akello forgot the words of the song." — c1, k1
  2. "Her heart jumped, but she kept singing with a big smile." — c2
  3. "'La, la, la,' Akello sang until the words came back." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3 · 4→c4

## s6 — Jajja's praise
- 배경: bg-04
- 등장: Jajja smile [0.5, 0.5]; Akello smile [0.4, 0.6]
- 카메라: k1 zoom-out Jajja 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Jajja smile
  - c2: pose Akello smile
  - c3: fx cheering sound
- 문장 (Int1):
  1. "After church, Jajja hugged Akello and shared a sweet mango." — c1, c2
  2. "'You forgot the words, but you kept smiling,' Jajja said." — c1
  3. "'Sing with a happy heart,' Jajja told Akello." — c1
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello remember all the words of the song?' · 선택지: Yes, No · 정답: No · 힌트: She feels nervous on the dusty road.
- i2: tap, after s4 — 'Tap Madam Rose to hear the music start.' · 대상: Madam Rose · 반응: raise-hand react
- i3: tap, after s5 — 'Tap Akello to see her smile.' · 대상: Akello · 반응: smile react
- i4: quiz, after s6 — 'What did Jajja tell Akello to remember?' · 선택지: 'Sing with a happy heart.', 'Practise every day.', 'Listen to Madam Rose.' · 정답: 'Sing with a happy heart.' · 힌트: The moral of the story.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 교회 종소리, s5 박수 소리, s6 기쁜 종소리

## 일러스트 명세
- 배경 (4장): bg-01 Akello's home in the village; bg-02 dusty road to church; bg-03 church interior; bg-04 church exterior
- 인물 포즈: Akello wake, speak, walk, wave, wear-dress, take-bag, smile, worried, brushed-hair; Apio help-dress; Etop chase; Nono graze; Okello smile; Jajja smile; Opolot walk, smile; Auma walk, smile; Madam Rose raise-hand, conduct
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)