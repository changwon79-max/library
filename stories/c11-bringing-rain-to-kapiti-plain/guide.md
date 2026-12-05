# bringing-rain-to-kapiti-plain — Bringing the Rain to Kapiti Plain — 연출 가이드

*교훈: Small helps together do great things. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Kipat — 외형: 어린 목동 · 포즈: idle, walk, climb, whisper, look-down, smile
- animals — 외형: 평원의 여러 동물 무리 · 포즈: cheer, drink
- elephant — 외형: 큰 귀와 엄니를 가진 코끼리 · 포즈: idle, lower-back, trumpet, walk
- giraffe — 외형: 긴 목과 반점을 가진 기린 · 포즈: stretch-neck, whisper
- monkey — 외형: 긴 꼬리를 가진 원숭이 · 포즈: idle, swing, push, chatter

## 사물 시트
- cloud — 상태: near → raining

## s1 — The dry plain
- 배경: bg-01
- 등장: Kipat idle [0.4, 0.7]
- 카메라: k1 zoom-in Kipat 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Kipat from left, pose idle
  - c2: pose Kipat look-down
  - c3: fx hot wind dust
- 문장 (Int1):
  1. "The Kapiti Plain lay dry under a hot sun." — c1
  2. "Kipat watched the cracked earth and felt sad." — c2, k1
  3. "The wind blew hot dust across the land." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s2 — The climb begins
- 배경: bg-02
- 등장: Kipat walk [0.3, 0.7]
- 카메라: k1 pan up 0.3
- 연출:
  - c1: pose Kipat climb
  - c2: pose Kipat whisper
  - c3: move Kipat to [0.8, 0.5], pose walk
- 문장 (Int1):
  1. "Kipat decided to climb up to the sky." — c1, k1
  2. "He whispered, 'I will bring rain.'" — c2
  3. "He packed a small bag and set off." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s3 — Elephant helps
- 배경: bg-02
- 등장: Kipat climb [0.4, 0.6]; elephant idle [0.7, 0.65]
- 카메라: k1 pan up 0.4
- 연출:
  - c1: enter elephant from right, pose idle
  - c2: pose elephant lower-back
  - c3: move Kipat to [0.55, 0.55], pose climb
  - c4: pose elephant trumpet
  - c5: move elephant to [0.55, 0.35], pose walk
- 문장 (Int1):
  1. "An elephant saw Kipat and offered his strong back." — c1, c2
  2. "Kipat climbed onto the elephant and rose higher." — c3, c5
  3. "The elephant trumpeted loudly as they rose." — c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, c5 · 3→c4, k1

## s4 — Giraffe joins the climb
- 배경: bg-03
- 등장: giraffe stretch-neck [0.5, 0.4]; elephant walk [0.5, 0.7]; Kipat climb [0.5, 0.6]
- 카메라: k1 zoom-in giraffe 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter giraffe from right, pose stretch-neck
  - c2: move giraffe to [0.5, 0.35], pose stretch-neck
  - c3: move elephant to [0.5, 0.55], pose walk
  - c4: move Kipat to [0.5, 0.5], pose climb
  - c5: pose giraffe whisper
- 문장 (Int1):
  1. "A giraffe stretched her long neck and joined them." — c1, c2, k1
  2. "Together they reached the clouds." — c3, c4
  3. "The giraffe smiled and whispered encouragement." — c5
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5

## s5 — Monkey adds final push
- 배경: bg-04
- 등장: monkey swing [0.5, 0.3]; giraffe stretch-neck [0.5, 0.5]; elephant walk [0.5, 0.7]; Kipat climb [0.5, 0.6]; cloud near [0.5, 0.2]
- 카메라: k1 zoom-in cloud 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter monkey from top, pose swing
  - c2: pose monkey push
  - c3: pose cloud raining
  - c4: pose monkey chatter
  - c5: fx rain falling sound
- 문장 (Int1):
  1. "A monkey swung down and gave a final push." — c1, c2
  2. "The sky opened and rain began to fall." — c3, k1, c5
  3. "The monkey chattered happily while pushing upward." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3, k1, c5 · 3→c4

## s6 — Rain falls on Kapiti Plain
- 배경: bg-01
- 등장: Kipat smile [0.5, 0.7]; animals cheer [0.5, 0.5]; elephant idle [0.3, 0.6]; giraffe stretch-neck [0.7, 0.6]; monkey idle [0.5, 0.4]; cloud raining [0.5, 0.2]
- 카메라: k1 zoom-out cloud 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise cloud raining
  - c2: pose Kipat smile
  - c3: react animals cheer
  - c4: pose animals drink
  - c5: fx rain and cheering sound
- 문장 (Int1):
  1. "Rain fell on the Kapiti Plain and the grass grew green." — c1, k1, c5
  2. "Kipat smiled and the animals cheered." — c2, c3
  3. "All the creatures drank the fresh water." — c4
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1, c5 · 2→c2, c3
- Int2 연결: 1→c1, k1, c5 · 2→c2, c3 · 3→c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the giraffe help them reach the clouds?' · 선택지: Yes, No · 정답: Yes · 힌트: The giraffe stretches her long neck.
- i2: tap, after s4 — 'Tap the giraffe to hear her whisper.' · 대상: giraffe · 반응: whisper react
- i3: tap, after s5 — 'Tap the monkey to see him chatter.' · 대상: monkey · 반응: chatter react
- i4: quiz, after s6 — 'Who pushed the cloud to make it rain?' · 선택지: The elephant, The giraffe, The monkey · 정답: The monkey · 힌트: The monkey swung down from a fig branch.
- i5: tap, after s6 — 'Tap the animals to see them drink.' · 대상: animals · 반응: drink react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 꾸준한 목소리
- 효과음: s3 코끼리 울음소리, s4 기린 속삭임, s5 원숭이 재잘거림, s6 빗소리와 환호

## 일러스트 명세
- 배경 (4장): bg-01 dry kapiti plain; bg-02 acacia grove at horizon; bg-03 baobab trees; bg-04 cloud level near fig tree
- 인물 포즈: Kipat idle, walk, climb, whisper, look-down, smile; animals cheer, drink; elephant idle, lower-back, trumpet, walk; giraffe stretch-neck, whisper; monkey idle, swing, push, chatter
- 핵심 사물: cloud near; cloud raining
- 총 파일 수: 24개 (상한 24개)
