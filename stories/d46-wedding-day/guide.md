# wedding-day — The Wedding Day — 연출 가이드

*교훈: Joy is better when shared. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: young girl with two small braids · 포즈: idle, walk, scatter-flowers, wash-hands, share, happy
- Apio — 외형: woman in kitenge · 포즈: idle, brush-hair, proud
- Opolot — 외형: boy in bright shirt · 포즈: walk, smile
- Auma — 외형: girl in bright dress · 포즈: walk, smile
- Okello — 외형: man in kitenge · 포즈: walk
- Etop — 외형: child in simple clothes · 포즈: watch
- Jajja — 외형: elderly woman in kitenge · 포즈: teach
- Nono — 외형: brown goat · 포즈: watch
- Bride — 외형: woman in bright kitenge · 포즈: idle
- Guests — 외형: villagers in colourful clothes · 포즈: sing, cheer

## 사물 시트
- braids — 상태: loose → tied
- flowers — 상태: in-basket → scattered → on-ground

## s1 — Morning preparation
- 배경: bg-01
- 등장: Akello idle [0.35, 0.65]; Apio idle [0.65, 0.65]; Etop watch [0.85, 0.55]
- 카메라: k1 zoom-in Akello 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Apio from right, pose idle
  - c3: pose Apio brush-hair
  - c5: emphasise Apio proud
- 문장 (Int1):
  1. "It was a bright morning in Akello's village." — c1, c2
  2. "Apio brushed Akello's two small braids." — c3, k1
  3. "'You look beautiful today,' said Apio." — c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c5
## s2 — Walk to wedding
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Okello walk [0.15, 0.72]; Etop watch [0.1, 0.7]; Nono watch [0.9, 0.6]; Opolot walk [0.7, 0.68]; Auma walk [0.75, 0.68]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Okello from left, pose walk
  - c5: pose Nono watch
  - c6: enter Opolot from right, pose walk
  - c7: enter Auma from right, pose walk
- 문장 (Int1):
  1. "Akello walked to the wedding with Okello, Apio and Etop." — c1, c2, k1
  2. "On the way, Akello met her best friends Opolot and Auma." — c6, c7
  3. "'We can walk together,' said Akello, smiling at her friends." — c6, c7
- Starter 연결: 1→c1, c2 · 2→c6, c7
- Easy 연결: 1→c1, c2, k1 · 2→c6, c7
- Int2 연결: 1→c1, c2, k1 · 2→c6, c7 · 3→c6, c7
## s3 — Ceremony
- 배경: bg-03
- 등장: Akello scatter-flowers [0.3, 0.65]; Bride idle [0.55, 0.6]; Guests sing [0.5, 0.45]; Opolot smile [0.2, 0.55]; Auma smile [0.8, 0.55]
- 카메라: k1 focus Bride 1.2x 1200ms
- 연출:
  - c1: enter Akello from left, pose scatter-flowers
  - c2: enter Bride from right, pose idle
  - c4: pose Guests sing
  - c6: move Akello to [0.5, 0.65], pose scatter-flowers
  - c7: emphasise flowers on-ground
  - c8: react Opolot smile
  - c9: react Auma smile
- 문장 (Int1):
  1. "At the ceremony, everyone sang and clapped for the couple." — c4, c2, k1
  2. "Flower girl Akello scattered flowers along the path." — c1, c6
  3. "The petals looked like red stars on the ground." — c7, c8, c9
- Starter 연결: 1→c4 · 2→c1, c6
- Easy 연결: 1→c4, k1 · 2→c1, c6
- Int2 연결: 1→c4, c1, c6 · 2→c7, c4 · 3→c2, k1 · 4→c6
## s4 — The big feast
- 배경: bg-04
- 등장: Akello idle [0.3, 0.7]; Okello walk [0.45, 0.7]; Apio idle [0.55, 0.7]; Etop watch [0.2, 0.75]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Okello from left, pose walk
  - c3: enter Apio from left, pose idle
  - c4: enter Etop from left, pose watch
  - c6: pose Akello idle
  - c7: fx tummy rumble sound
- 문장 (Int1):
  1. "After the ceremony came a big feast under the trees." — c1, k1
  2. "The table was full of posho, cassava and chicken." — k1
  3. "Akello's tummy rumbled at the smell of the tasty food." — c6, c7
- Starter 연결: 1→c1 · 2→c6, c7
- Easy 연결: 1→c1, k1 · 2→c6, c7
- Int2 연결: 1→c1, k1 · 2→k1 · 3→c6, c7
## s5 — Jajja teaches manners
- 배경: bg-04
- 등장: Jajja teach [0.4, 0.7]; Akello wash-hands [0.6, 0.7]
- 카메라: k1 zoom-in Jajja 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Jajja from left, pose teach
  - c2: pose Jajja teach
  - c3: pose Akello wash-hands
  - c4: pose Akello happy
- 문장 (Int1):
  1. "Jajja sat beside Akello at the long table." — c1
  2. "'Good girls wash their hands and wait for others,' said Jajja." — c2, k1
  3. "Akello washed her hands and used her best manners." — c3, c4
- Starter 연결: 1→c2, k1 · 2→c3, c4
- Easy 연결: 1→c2, k1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s6 — Sharing joy
- 배경: bg-04
- 등장: Akello share [0.4, 0.7]; Opolot smile [0.3, 0.7]; Auma smile [0.5, 0.7]; Guests cheer [0.5, 0.5]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello share
  - c2: react Opolot smile
  - c3: react Auma smile
  - c4: pose Akello happy
  - c5: react Guests cheer
- 문장 (Int1):
  1. "Akello shared her chicken with Opolot and Auma." — c1
  2. "'Thank you, Akello!' the friends said with happy smiles." — c2, c3
  3. "Akello learned that joy is better when shared." — c4, c5, k1
- Starter 연결: 1→c1 · 2→c4, c5
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello share her food with her friends?' · 선택지: Yes, No · 정답: Yes · 힌트: Jajja teaches her to wait and share.
- i2: tap, after s4 — 'Tap Akello to see her happy at the feast.' · 대상: Akello · 반응: happy react
- i3: tap, after s5 — 'Tap Jajja to see her teach.' · 대상: Jajja · 반응: teach react
- i4: quiz, after s6 — 'What did Akello learn at the wedding?' · 선택지: Joy is better when shared, Food tastes better alone · 정답: Joy is better when shared · 힌트: The last page says it.
- i5: tap, after s6 — 'Tap the guests to hear them cheer.' · 대상: Guests · 반응: cheer react

## 오디오
- 내레이션: 영국식 영어, warm gentle voice
- 효과음: s3 flower scatter sound, s4 tummy rumble, s5 water washing sound, s6 cheerful chatter

## 일러스트 명세
- 배경 (4장): bg-01 Akello's home morning; bg-02 village path; bg-03 ceremony path; bg-04 feast under trees
- 인물 포즈: Akello idle, walk, scatter-flowers, wash-hands, share, happy; Apio idle, brush-hair, proud; Opolot walk, smile; Auma walk, smile; Okello walk; Etop watch; Jajja teach; Nono watch; Bride idle; Guests sing, cheer
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)