# afraid-of-dark — Afraid of the Dark — 연출 가이드

*교훈: Brave means doing it even when you are afraid. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 아홉 살 소녀 · 포즈: sit, afraid, walk, listen, brave, smile
- Jajja — 외형: 할머니 · 포즈: sit, tell-story, smile
- Simba — 외형: 개 · 포즈: worried-bark, wag-tail, wait
- Etop — 외형: 어린 남동생 · 포즈: sleep

## 사물 시트
- 없음

## s1 — Evening at home
- 배경: bg-01
- 등장: Akello sit [0.3, 0.6]; Etop sleep [0.7, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose sit
  - c2: enter Etop from right, pose sleep
  - c3: pose Akello afraid
- 문장 (Int1):
  1. "Evening fell over the mud-brick house and the big mango tree." — c1, k1
  2. "Akello sat inside the house." — c1
  3. "She did not like the dark." — c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c3, k1 · 3→c2

## s2 — Jajja calls outside
- 배경: bg-02
- 등장: Jajja sit [0.4, 0.6]; Akello walk [0.6, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Jajja from left, pose sit
  - c2: enter Akello from right, pose walk
  - c3: move Akello to [0.5, 0.6], pose sit
  - c4: pose Jajja tell-story
- 문장 (Int1):
  1. "Jajja called her outside." — c1
  2. "'Come and sit with me, Akello,' she said." — c2, c3
  3. "The moon was small and bright above the trees." — k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c4 · 2→c4
- Int2 연결: 1→c1, c4 · 2→c2, c3 · 3→k1

## s3 — Jajja tells story
- 배경: bg-02
- 등장: Jajja tell-story [0.4, 0.6]; Akello listen [0.6, 0.6]
- 연출:
  - c1: pose Jajja tell-story
  - c2: pose Akello listen
  - c3: emphasise Jajja tell-story
  - c4: fx cricket-sound
- 문장 (Int1):
  1. "Jajja told a story about a girl who walked in the dark." — c1, c2
  2. "'The night is full of friends, not scary things,' said Jajja." — c3
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c1, c4

## s4 — Akello asks Jajja
- 배경: bg-02
- 등장: Akello listen [0.3, 0.7]; Jajja tell-story [0.7, 0.7]
- 카메라: k1 focus Jajja 1.2x 1200ms
- 연출:
  - c1: pose Akello listen
  - c2: pose Jajja tell-story
  - c3: pose Jajja smile
- 문장 (Int1):
  1. "'Was the girl afraid?' asked Akello." — c1
  2. "'Yes, but brave means doing it even when you are afraid,' said Jajja." — c2, k1
  3. "'She learned to walk with the moon.'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s5 — Simba barks in the dark
- 배경: bg-02
- 등장: Akello afraid [0.3, 0.7]; Jajja sit [0.7, 0.7]; Simba worried-bark [0.5, 0.8]
- 카메라: k1 zoom-in Simba 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Simba worried-bark
  - c2: pose Akello brave
  - c3: pose Akello afraid
  - c4: fx dog bark sound
- 문장 (Int1):
  1. "Then Simba barked loudly in the dark yard." — c1, c4, k1
  2. "'He needs me,' said Akello." — c2
  3. "Her heart beat fast." — c3
- Starter 연결: 1→c1, c4 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s6 — Akello finds Simba
- 배경: bg-03
- 등장: Akello walk [0.2, 0.7]; Simba wait [0.8, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms; k2 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: move Akello to [0.7, 0.7], pose walk
  - c2: pose Akello brave
  - c3: pose Akello smile
  - c4: pose Simba wag-tail
- 문장 (Int1):
  1. "Akello walked on the moonlit path to find him." — c1, k1
  2. "She held her bracelet." — c2
  3. "'I am brave,' she whispered, and Simba wagged his tail." — c3, c4, k2
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1, k1 · 2→c3, c4 · 3→c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c3, c4 · 4→c3, c4, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Akello go into the dark yard?' · 선택지: Yes, No · 정답: Yes · 힌트: She loves Simba and wants to help him.
- i2: tap, after s4 — 'Tap Jajja to hear her smile.' · 대상: Jajja · 반응: smile react
- i3: tap, after s5 — 'Tap Simba to hear him bark.' · 대상: Simba · 반응: worried-bark react
- i4: quiz, after s6 — 'What did Jajja say brave means?' · 선택지: 'Doing it even when you are afraid', 'Not being scared', 'Running fast' · 정답: 'Doing it even when you are afraid' · 힌트: Jajja told Akello in the story.
- i5: tap, after s6 — 'Tap Akello to see her smile.' · 대상: Akello · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s5 개 짖는 소리, s6 발걸음 소리

## 일러스트 명세
- 배경 (3장): bg-01 inside mud-brick home; bg-02 outside house yard; bg-03 moonlit path mango tree
- 인물 포즈: Akello sit, afraid, walk, listen, brave, smile; Jajja sit, tell-story, smile; Simba worried-bark, wag-tail, wait; Etop sleep
- 핵심 사물: 없음
- 총 파일 수: 16개 (상한 24개)