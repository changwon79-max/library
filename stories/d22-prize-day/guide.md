# prize-day — The Prize Day — 연출 가이드

*교훈: Kindness is the best prize. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 작은 소녀, 땋은 머리 · 포즈: idle, walk, share, happy
- Madam Rose — 외형: 교사, 따뜻한 미소 · 포즈: stand, give, speak
- Opolot — 외형: 소년, 밝은 표정 · 포즈: walk, win
- Auma — 외형: 소녀, 조용한 성격 · 포즈: walk, sad
- Jajja — 외형: 할머니, 다정한 눈 · 포즈: idle, tie-braids
- Apio — 외형: 어머니, 바쁜 손 · 포즈: pack
- Okello — 외형: 아버지, 자랑스러운 표정 · 포즈: clap
- Simba — 외형: 개, 꼬리 흔들기 · 포즈: trot
- Nono — 외형: 염소, 얌전한 모습 · 포즈: stay

## 사물 시트
- mango — 상태: packed → half
- kindness-book — 상태: hidden → given

## s1 — Morning at home
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Jajja idle [0.5, 0.65]; Apio pack [0.7, 0.7]
- 카메라: k1 zoom-in mango 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Jajja from right, pose idle
  - c3: enter Apio from right, pose pack
  - c4: pose Jajja tie-braids
  - c5: emphasise mango packed
- 문장 (Int1):
  1. "Akello woke up early on prize day morning." — c1
  2. "'Be kind today, my girl,' Jajja said, tying Akello's braids." — c2, c4
  3. "Mum Apio packed a sweet mango in her small cloth bag." — c3, c5, k1
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1 · 2→c2, c4 · 3→c3, c5
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c2, c4 · 4→c3, c5, k1

## s2 — Walk to school
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.35, 0.7]; Auma walk [0.5, 0.7]; Simba trot [0.15, 0.75]; Nono stay [0.8, 0.7]; Jajja idle [0.85, 0.65]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from left, pose walk
  - c3: enter Auma from left, pose walk
  - c4: enter Simba from left, pose trot
  - c5: pose Nono stay
  - c6: emphasise Opolot walk
- 문장 (Int1):
  1. "Akello walked to school with Opolot and Auma." — c1, c2, c3
  2. "Simba the dog followed them, and Nono the goat stayed with Jajja." — c4, c5
  3. "'Hurry, the assembly starts soon!' Opolot said." — c6
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c6
- Int2 연결: 1→c1, c2 · 2→c4, c5 · 3→c1, c2 · 4→c3

## s3 — Assembly under the tree
- 배경: bg-03
- 등장: Madam Rose stand [0.5, 0.6]; Akello idle [0.3, 0.7]; Opolot walk [0.4, 0.7]; Auma walk [0.6, 0.7]
- 카메라: k1 focus kindness-book 1.2x 1200ms
- 연출:
  - c1: enter Madam Rose from right, pose stand
  - c2: pose Akello idle
  - c3: emphasise kindness-book hidden
- 문장 (Int1):
  1. "Many parents and children sat under a big tree." — c1
  2. "Madam Rose stood beside a table of prizes." — c1, c3, k1
  3. "Akello smiled, but her heart beat fast." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, c3, k1 · 3→c2

## s4 — Prizes for marks
- 배경: bg-03
- 등장: Madam Rose give [0.5, 0.6]; Opolot win [0.4, 0.65]; Akello happy [0.3, 0.7]
- 카메라: k1 zoom-in Opolot 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Madam Rose give
  - c2: pose Opolot win
  - c3: react Akello happy
- 문장 (Int1):
  1. "Madam Rose gave prizes for the best marks." — c1
  2. "Opolot won a new book for the best marks in mathematics." — c2, k1
  3. "'Well done, Opolot,' Akello said and clapped." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s5 — Sharing the mango
- 배경: bg-02
- 등장: Auma sad [0.4, 0.7]; Akello share [0.5, 0.7]
- 카메라: k1 zoom-in mango 1.0x → 1.4x 1800ms
- 연출:
  - c1: pose Auma sad
  - c2: pose Akello share
  - c3: emphasise mango half
- 문장 (Int1):
  1. "Auma sat alone and looked very sad." — c1
  2. "Akello sat beside her and shared her sweet mango." — c2, c3, k1
  3. "'Don't cry, Auma. We are friends,' Akello said." — c2
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3, k1
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c2

## s6 — Kindness prize
- 배경: bg-03
- 등장: Madam Rose speak [0.5, 0.6]; Akello happy [0.4, 0.65]; Okello clap [0.3, 0.7]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Madam Rose speak
  - c2: pose Akello happy
  - c3: emphasise kindness-book given
  - c4: react Okello clap
- 문장 (Int1):
  1. "Madam Rose called Akello to the front." — c1
  2. "'This prize is for kindness. Kindness is the best prize,' Madam Rose said." — c1, c3
  3. "Everyone clapped, and Akello held her prize high." — c2, c4, k1
- Starter 연결: 1→c1 · 2→c1, c3
- Easy 연결: 1→c1 · 2→c1, c3 · 3→c2, c4
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c2, c4, k1 · 4→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What prize will Akello get?' · 선택지: A book, A mango, A kindness prize · 정답: A kindness prize · 힌트: Jajja told her to be kind.
- i2: tap, after s2 — 'Tap Simba to hear him bark.' · 대상: Simba · 반응: trot react
- i3: tap, after s5 — 'Tap the mango to see it shared.' · 대상: mango · 반응: half react
- i4: quiz, after s6 — 'What did Madam Rose say is the best prize?' · 선택지: Kindness, Marks, Books · 정답: Kindness · 힌트: She said it at the end.

## 오디오
- 내레이션: 영국식 영어, warm and soft voice
- 효과음: s1 cloth bag sound, s5 mango splitting sound, s6 applause sound

## 일러스트 명세
- 배경 (3장): bg-01 Akello home morning; bg-02 dusty path to school; bg-03 school under big tree
- 인물 포즈: Akello idle, walk, share, happy; Madam Rose stand, give, speak; Opolot walk, win; Auma walk, sad; Jajja idle, tie-braids; Apio pack; Okello clap; Simba trot; Nono stay
- 핵심 사물: mango packed; mango half; kindness-book hidden; kindness-book given
- 총 파일 수: 24개 (상한 24개)
