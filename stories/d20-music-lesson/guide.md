# music-lesson — The Music Lesson — 연출 가이드

*교훈: Sing even when you forget the words. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀, 노란 꽃무늬 드레스 · 포즈: idle, eat, wave, walk, sing-loud, sing-hum, sing-smile
- Madam Rose — 외형: 교사, 따뜻한 표정 · 포즈: idle, lead, praise-smile
- Etop — 외형: 어린 소년, 남동생 · 포즈: idle, chase
- Opolot — 외형: 소년, 아켈로의 친구 · 포즈: idle, walk, sing
- Auma — 외형: 소녀, 아켈로의 친구 · 포즈: idle, walk, sing
- Nono — 외형: 염소 · 포즈: idle
- Children — 외형: 조립된 아이들 무리 · 포즈: idle, sing

## 사물 시트
- 없음

## s1 — Morning at home
- 배경: bg-01
- 등장: Akello eat [0.3, 0.7]; Etop chase [0.6, 0.7]; Nono idle [0.7, 0.75]
- 카메라: k1 zoom-in Akello 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter Akello from left, pose eat
  - c2: enter Etop from right, pose chase
  - c3: enter Nono from right, pose idle
  - c4: pose Akello wave
  - c5: move Akello to [0.9, 0.7], pose walk
  - c6: fx goat bleat sound
- 문장 (Int1):
  1. "One sunny morning in the dry season, Akello ate her porridge quickly." — c1, c2, c3
  2. "'Hurry up,' said her little brother Etop, patting the goat Nono." — c2
  3. "Akello packed her small cloth bag and waved goodbye." — c4, c5
- Starter 연결: 1→c1 · 2→c1, c2, c3
- Easy 연결: 1→c1 · 2→c1, c2, c3 · 3→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c2, c3 · 3→c4, c5

## s2 — Walk to school
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]; Opolot walk [0.4, 0.7]; Auma walk [0.6, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Opolot from right, pose walk
  - c3: enter Auma from right, pose walk
  - c4: pose Opolot sing
  - c5: pose Auma sing
  - c6: move Akello to [0.5, 0.7], pose walk
  - c7: move Opolot to [0.5, 0.7], pose walk
  - c8: move Auma to [0.5, 0.7], pose walk
- 문장 (Int1):
  1. "On the road, Akello met her friends Opolot and Auma." — c1, c2, c3
  2. "They practised the new song for assembly as they walked." — c4, c5, c6
  3. "'Sing with me,' laughed Opolot." — c4
- Starter 연결: 1→c1, c2, c3 · 2→c4, c5
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5, c6
- Int2 연결: 1→c2, c4, c5 · 2→c6, c7, c8 · 3→c5

## s3 — Assembly begins
- 배경: bg-03
- 등장: Madam Rose lead [0.5, 0.5]; Akello idle [0.3, 0.7]; Children idle [0.7, 0.6]
- 카메라: k1 zoom-in Madam Rose 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Madam Rose from left, pose lead
  - c2: enter Akello from right, pose idle
  - c3: enter Children from top, pose idle
  - c4: pose Madam Rose lead
  - c5: pose Akello sing-loud
  - c6: pose Children sing
  - c7: fx hush sound
- 문장 (Int1):
  1. "At school, all the children stood in lines for assembly." — c1, c2, c3
  2. "Madam Rose began to lead the new song." — c4, k1
  3. "Akello opened her mouth and sang loudly." — c5, c6
- Starter 연결: 1→c1, c4
- Easy 연결: 1→c1, c4 · 2→c4, c5, c6
- Int2 연결: 1→c1, c4, k1 · 2→c7 · 3→c5, c6

## s4 — Forgets words
- 배경: bg-03
- 등장: Akello sing-hum [0.3, 0.7]; Madam Rose lead [0.5, 0.5]; Children sing [0.7, 0.6]
- 카메라: k1 focus Akello 1.2x 1200ms
- 연출:
  - c1: pose Akello sing-hum
  - c2: emphasise Akello sing-hum
  - c3: react Children sing
  - c4: fx heartbeat sound
- 문장 (Int1):
  1. "Suddenly Akello forgot the words of the song." — c1, k1
  2. "Her heart beat fast, but she did not stop." — c2, c4
  3. "She sang 'la, la, la' and kept going." — c1, c3
- Starter 연결: 1→c1, k1 · 2→c1, c3
- Easy 연결: 1→c1, k1 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c1, c3

## s5 — Remembers and sings strong
- 배경: bg-03
- 등장: Akello sing-smile [0.3, 0.7]; Opolot sing [0.2, 0.7]; Auma sing [0.4, 0.7]; Children sing [0.7, 0.6]
- 카메라: k1 zoom-out Akello 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose Akello sing-smile
  - c2: enter Opolot from left, pose sing
  - c3: enter Auma from right, pose sing
  - c4: react Children sing
  - c5: emphasise Akello sing-smile
- 문장 (Int1):
  1. "Then the words came back to Akello." — c1, k1
  2. "She remembered the song and sang to the very end." — c1, c5
  3. "Her friends smiled at her." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c1, c5
- Easy 연결: 1→c1 · 2→c1, c5
- Int2 연결: 1→c1, k1 · 2→c1, c5 · 3→c2, c3, c4

## s6 — Praise and moral
- 배경: bg-03
- 등장: Madam Rose praise-smile [0.5, 0.5]; Akello sing-smile [0.3, 0.7]; Children sing [0.7, 0.6]
- 카메라: k1 focus Madam Rose 1.2x 1500ms
- 연출:
  - c1: fx applause sound
  - c2: move Madam Rose to [0.4, 0.6], pose praise-smile
  - c3: pose Akello sing-smile
  - c4: emphasise Madam Rose praise-smile
  - c5: react Children sing
- 문장 (Int1):
  1. "After assembly, Madam Rose put her hand on Akello's shoulder." — c2
  2. "'You kept singing,' said Madam Rose with a warm smile." — c4, k1
  3. "'That was very brave of you.'" — c3, c5
- Starter 연결: 1→c2, c4 · 2→c4
- Easy 연결: 1→c2, c4 · 2→c4 · 3→c3
- Int2 연결: 1→c1, c5 · 2→c2 · 3→c4, k1 · 4→c4, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello forget the song words?' · 선택지: Yes, No · 정답: Yes · 힌트: Her tummy feels fluttery.
- i2: quiz, after s5 — 'What did Akello eat for breakfast?' · 선택지: Porridge, Bread, Fruit · 정답: Porridge · 힌트: She drank it quickly in the morning.
- i3: tap, after s1 — 'Tap the goat Nono to hear him bleat.' · 대상: Nono · 반응: idle react
- i4: tap, after s4 — 'Tap Akello to hear her hum.' · 대상: Akello · 반응: sing-hum react
- i5: tap, after s6 — 'Tap Madam Rose to hear her praise.' · 대상: Madam Rose · 반응: praise-smile react

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s1 goat bleat sound, s3 hush sound, s4 heartbeat sound, s6 applause sound

## 일러스트 명세
- 배경 (3장): bg-01 Akello's home exterior with mud-brick house and mango tree; bg-02 red road to school with borehole; bg-03 school assembly courtyard
- 인물 포즈: Akello idle, eat, wave, walk, sing-loud, sing-hum, sing-smile; Madam Rose idle, lead, praise-smile; Etop idle, chase; Opolot idle, walk, sing; Auma idle, walk, sing; Nono idle; Children idle, sing
- 핵심 사물: 없음
- 총 파일 수: 24개 (상한 24개)
