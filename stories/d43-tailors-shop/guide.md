# tailors-shop — The Tailor's Shop — 연출 가이드

*교훈: A small stitch saves a dress. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀, 좋아하는 드레스 착용 · 포즈: play, hold-tear, run, ride, walk, learn, practise, twirl
- Opolot — 외형: 소년, 아켈로의 친구 · 포즈: play
- Auma — 외형: 소녀, 아켈로의 친구 · 포즈: play
- Apio — 외형: 어머니, 토마토 정리함 · 포즈: sort-tomatoes, smile, speak, ride, lead
- Etop — 외형: 오빠, 아켈로의 형제 · 포즈: clap
- Jajja — 외형: 할머니 · 포즈: smile
- tailor — 외형: 친절한 노인 재단사 · 포즈: smile, thread-needle, stitch, teach

## 사물 시트
- dress — 상태: clean → torn → mended

## s1 — The tear
- 배경: bg-01
- 등장: Akello play [0.3, 0.6]; Opolot play [0.4, 0.6]; Auma play [0.5, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose play
  - c2: enter Opolot from right, pose play
  - c3: enter Auma from right, pose play
  - c4: pose Akello hold-tear
  - c5: emphasise dress torn
- 문장 (Int1):
  1. "Akello played outside her mud-brick house in her favourite dress." — c1, c2, c3
  2. "A nail caught the dress and made a big tear." — c4, c5
  3. "'Oh no!' said Akello, looking at the long tear." — c4
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c4

## s2 — Home to tailor
- 배경: bg-02
- 등장: Akello run [0.2, 0.6]; Apio sort-tomatoes [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Akello from left, pose run
  - c2: pose Akello hold-tear
  - c3: enter Apio from right, pose sort-tomatoes
  - c4: pose Apio smile
  - c6: pose Apio speak
- 문장 (Int1):
  1. "Akello ran home and found Apio sorting tomatoes beside the borehole." — c1, c2, c3
  2. "'Mum, my dress has a tear,' Akello said sadly." — c2, c4
  3. "'We will visit the tailor in Soroti,' Apio said." — c4, c6
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c3 · 2→c2, c4 · 3→c4, c6
- Int2 연결: 1→c1, c3 · 2→c2, c4 · 3→c4, c6

## s3 — Market day journey
- 배경: bg-03
- 등장: Akello ride [0.3, 0.6]; Apio ride [0.5, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose ride
  - c2: enter Apio from left, pose ride
  - c3: move Akello to [0.6, 0.6], pose walk
  - c4: move Apio to [0.7, 0.6], pose lead
- 문장 (Int1):
  1. "On market day, Akello and Apio rode a boda boda to Soroti." — c1, c2, k1
  2. "The road was busy with people selling mangoes and tomatoes." — c1, c2
  3. "They walked to the tailor's shop with the torn dress." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c1, c2 · 3→c3, c4

## s4 — The tailor mends the dress
- 배경: bg-03
- 등장: tailor smile [0.5, 0.5]; Akello hold-tear [0.3, 0.5]; Apio smile [0.7, 0.5]
- 카메라: k1 zoom-in dress 1.0x → 1.3x 1500ms
- 연출:
  - c2: pose tailor smile
  - c3: pose tailor thread-needle
  - c4: pose tailor stitch
  - c5: emphasise tailor smile
  - c6: fx sewing sound
- 문장 (Int1):
  1. "The tailor smiled and took a needle and thread." — c2, c3
  2. "'I will mend your dress,' the tailor said kindly." — c5
  3. "Small stitches closed the tear in the dress." — c4, c6, k1
- Starter 연결: 1→c4
- Easy 연결: 1→c2 · 2→c5 · 3→c4, c6
- Int2 연결: 1→c2 · 2→c3, c4 · 3→c5

## s5 — The tailor teaches sewing
- 배경: bg-03
- 등장: tailor teach [0.5, 0.5]; Akello learn [0.3, 0.5]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: pose tailor teach
  - c3: pose Akello learn
  - c4: pose Akello practise
  - c5: emphasise tailor teach
  - c6: fx needle click sound
- 문장 (Int1):
  1. "'Now I will teach you,' the tailor said." — c1, c5
  2. "Akello learnt to push a needle through a button." — c3, k1
  3. "'A button needs small stitches,' the tailor told Akello." — c5, c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1 · 2→c1, c5 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c5, c3 · 3→c4

## s6 — The mended dress at home
- 배경: bg-01
- 등장: Akello twirl [0.5, 0.6]; Jajja smile [0.5, 0.4]; Etop clap [0.3, 0.6]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello twirl
  - c3: pose Jajja smile
  - c4: react Etop clap
  - c6: fx happy chime
- 문장 (Int1):
  1. "At home, Akello wore her mended dress to show Jajja." — c1, k1
  2. "'You did well,' Jajja said with a smile." — c3
  3. "'Remember, a small stitch saves a dress,' Jajja said." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, c4 · 3→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the tailor mend Akello's dress?' · 선택지: Yes, No · 정답: Yes · 힌트: The tailor is kind and has a needle and thread.
- i2: tap, after s4 — 'Tap the tailor to see him stitch.' · 대상: tailor · 반응: stitch react
- i3: tap, after s5 — 'Tap Akello to see her practise.' · 대상: Akello · 반응: practise react
- i4: quiz, after s6 — 'What does Jajja say saves a dress?' · 선택지: A big stitch, A small stitch, A new dress · 정답: A small stitch · 힌트: Listen to Jajja's words at the end.

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s4 sewing sound, s5 needle click, s6 happy chime

## 일러스트 명세
- 배경 (3장): bg-01 mud-brick house exterior; bg-02 market road to Soroti; bg-03 tailor shop interior
- 인물 포즈: Akello play, hold-tear, run, ride, walk, learn, practise, twirl; Opolot play; Auma play; Apio sort-tomatoes, smile, speak, ride, lead; Etop clap; Jajja smile; tailor smile, thread-needle, stitch, teach
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)