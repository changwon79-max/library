# lie-that-is-allowed — The Lie That Is Allowed — 연출 가이드

*교훈: A lie that saves a life is allowed. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: 수염을 기른 노인, 소박한 옷차림 · 포즈: idle, listen, calm, speak, walk, nod
- man — 외형: 평범한 옷차림의 남성 · 포즈: idle, run, knock, beg, whisper, hide, safe, thank, walk
- pursuer — 외형: 검을 찬 거친 남성 · 포즈: arrive, angry, leave

## 사물 시트
- trapdoor — 상태: closed → open → covered

## s1 — Man runs to rabbi's house
- 배경: bg-01
- 등장: man run [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter man from left, pose run
  - c2: move man to [0.5, 0.7], pose knock
  - c3: fx loud knock sound
  - c4: pose man idle
- 문장 (Int1):
  1. "A frightened man ran to the rabbi's house." — c1, k1
  2. "He knocked loudly on the wooden door." — c2, c3
  3. "His heart pounded as he reached the threshold." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s2 — Man asks rabbi for help
- 배경: bg-02
- 등장: man beg [0.3, 0.7]; rabbi listen [0.7, 0.7]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left, pose beg
  - c2: pose man whisper
  - c3: enter rabbi from right, pose listen
  - c4: pose rabbi nod
- 문장 (Int1):
  1. "The man begged the rabbi for help." — c1
  2. "He whispered that a killer chased him." — c2, k1
  3. "The rabbi listened with a gentle nod." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s3 — Rabbi hides the man
- 배경: bg-03
- 등장: rabbi walk [0.3, 0.7]; man hide [0.7, 0.7]; trapdoor closed [0.5, 0.5]
- 카메라: k1 focus trapdoor 1.2x 1200ms
- 연출:
  - c1: enter rabbi from left, pose walk
  - c2: enter man from right, pose hide
  - c3: pose trapdoor open
  - c4: move man to [0.5, 0.8], pose hide
  - c5: pose trapdoor covered
  - c6: fx damp cellar sound
- 문장 (Int1):
  1. "The rabbi found a place to hide the man." — c1, c2
  2. "He covered the entrance with a rug." — c3, c4, c5
  3. "The cellar was dark but dry." — c5, c6
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3, c5
- Int2 연결: 1→c1, c2 · 2→c3, c4, c5 · 3→c5, c6

## s4 — Pursuer arrives and asks
- 배경: bg-01
- 등장: pursuer arrive [0.2, 0.7]; rabbi calm [0.7, 0.7]
- 카메라: k1 zoom-in pursuer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter pursuer from left, pose arrive
  - c2: pose pursuer angry
  - c3: fx sword glint sound
  - c4: enter rabbi from right, pose calm
- 문장 (Int1):
  1. "Soon a pursuer arrived and asked about the man." — c1, k1
  2. "The pursuer looked angry and impatient." — c2
  3. "He held a sword that glinted in moonlight." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Rabbi tells a lie
- 배경: bg-01
- 등장: rabbi speak [0.5, 0.7]; pursuer leave [0.7, 0.7]
- 카메라: k1 zoom-out rabbi 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose rabbi speak
  - c2: pose pursuer leave
  - c3: exit pursuer to right
  - c4: pose rabbi calm
- 문장 (Int1):
  1. "The rabbi answered that he had not seen anyone." — c1
  2. "He spoke calmly and the pursuer left." — c2, c3, k1
  3. "The lie felt heavy but necessary." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4

## s6 — Man is safe
- 배경: bg-01
- 등장: man safe [0.3, 0.7]; rabbi walk [0.5, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter man from left, pose safe
  - c2: pose man thank
  - c3: enter rabbi from right, pose walk
  - c4: move man to [0.8, 0.7], pose walk
  - c5: move rabbi to [0.2, 0.7], pose walk
  - c6: fx morning bird sound
- 문장 (Int1):
  1. "The man stayed safe until night fell." — c1
  2. "He thanked the rabbi for his courage." — c2, c3
  3. "A lie that saves a life is allowed." — c4, c5, c6
- Starter 연결: 1→c1 · 2→c4, c5, c6
- Easy 연결: 1→c1, c2 · 2→c3, c6
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5, k1 · 4→c4, c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the rabbi hide the man?' · 선택지: Yes, No · 정답: Yes · 힌트: The rabbi listened with a gentle nod.
- i2: tap, after s3 — 'Tap the rabbi to see him cover the entrance.' · 대상: rabbi · 반응: calm react
- i3: quiz, after s5 — 'What did the rabbi say to the pursuer?' · 선택지: 'I have not seen anyone.', 'He is in the cellar.', 'Go away.' · 정답: 'I have not seen anyone.' · 힌트: The rabbi spoke calmly.
- i4: tap, after s6 — 'Tap the man to hear him thank the rabbi.' · 대상: man · 반응: thank react

## 오디오
- 내레이션: 영국식 영어, calm and measured voice
- 효과음: s1 loud knock, s3 trapdoor creak, s4 sword glint, s5 night wind, s6 morning birds

## 일러스트 명세
- 배경 (3장): bg-01 outside rabbi's house; bg-02 inside rabbi's house; bg-03 cellar entrance
- 인물 포즈: rabbi idle, listen, calm, speak, walk, nod; man idle, run, knock, beg, whisper, hide, safe, thank, walk; pursuer arrive, angry, leave
- 핵심 사물: trapdoor closed; trapdoor open; trapdoor covered
- 총 파일 수: 24개 (상한 24개)
