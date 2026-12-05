# girl-and-ogre — The Girl and the Ogre — 연출 가이드

*교훈: Wit finds a way out of danger. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- girl — 외형: curious girl in simple dress · 포즈: walk, brave, ill, climb, run, happy, smile
- ogre — 외형: towering ogre with rough skin · 포즈: idle, smile, rumble, frown, walk, lead
- mother — 외형: kind-faced woman · 포즈: hug

## 사물 시트
- rope — 상태: tied → hanging
- window — 상태: open
- door — 상태: open

## s1 — The meeting
- 배경: bg-01
- 등장: girl walk [0.2, 0.7]; ogre idle [0.8, 0.7]
- 카메라: k1 zoom-in ogre 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter girl from left, pose walk
  - c2: enter ogre from right, pose idle
  - c3: pose ogre smile
  - c4: pose girl brave
- 문장 (Int1):
  1. "A girl walked near the forest and met an ogre." — c1, c2
  2. "The ogre smiled and asked her to follow." — c3, k1
  3. "She felt brave despite the giant's size." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s2 — To the house
- 배경: bg-02
- 등장: girl walk [0.3, 0.7]; ogre lead [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move girl to [0.5, 0.7], pose walk
  - c2: move ogre to [0.7, 0.7], pose walk
  - c3: pose ogre idle
- 문장 (Int1):
  1. "The ogre led the girl to his house." — c1, c2, k1
  2. "Inside the house the air felt cold." — c2
  3. "The walls were made of thick mud." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3

## s3 — Pretends ill
- 배경: bg-03
- 등장: girl ill [0.4, 0.6]; ogre frown [0.6, 0.6]
- 연출:
  - c1: pose girl ill
  - c2: pose ogre frown
  - c3: pose ogre idle
  - c4: fx soft groaning sound
- 문장 (Int1):
  1. "The girl pretended to be ill and lay down." — c1, c4
  2. "She whispered that she needed rest." — c1
  3. "Her eyes stayed closed while she listened." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c1 · 3→c2, c3

## s4 — Ogre leaves
- 배경: bg-03
- 등장: girl smile [0.3, 0.6]; ogre walk [0.7, 0.6]; door open [0.9, 0.5]
- 연출:
  - c1: pose ogre rumble
  - c2: pose girl smile
  - c3: exit ogre to left
  - c4: pose door open
  - c5: fx heavy steps fading
- 문장 (Int1):
  1. "The ogre left to fetch firewood for the stove." — c1
  2. "He promised to return before night." — c2
  3. "The forest echoed with his heavy steps." — c3, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c5

## s5 — Escape
- 배경: bg-02
- 등장: girl climb [0.5, 0.4]; window open [0.5, 0.4]; rope hanging [0.5, 0.5]
- 카메라: k1 zoom-in girl 1.0x → 1.3x 1500ms
- 연출:
  - c1: move girl to [0.5, 0.4], pose climb
  - c2: pose window open
  - c3: pose rope hanging
  - c4: move girl to [0.5, 0.7], pose climb
  - c5: move girl to [0.2, 0.7], pose run
- 문장 (Int1):
  1. "The girl climbed through the window and ran." — c1, c2
  2. "She hurried along the path toward home." — c3, c4
  3. "Moonlight guided her steps through the trees." — c5, k1
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c5, k1

## s6 — Home safe
- 배경: bg-04
- 등장: girl run [0.3, 0.7]; mother hug [0.5, 0.7]
- 연출:
  - c1: enter girl from left, pose run
  - c2: enter mother from right, pose hug
  - c3: pose girl happy
  - c4: fx cheering sound
- 문장 (Int1):
  1. "The girl reached her home safely at last." — c1
  2. "Her mother hugged her with great relief." — c2
  3. "Peace returned to the quiet village night." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the girl escape before the ogre returns?' · 선택지: Yes, No · 정답: Yes · 힌트: She has a clever plan with the rope.
- i2: tap, after s2 — 'Tap the ogre to hear him rumble.' · 대상: ogre · 반응: rumble react
- i3: tap, after s5 — 'Tap the girl to see her run home.' · 대상: girl · 반응: run react
- i4: quiz, after s6 — 'What did the girl tie to the bed?' · 선택지: A rope, A blanket, Her dress · 정답: A rope · 힌트: She used it to climb down the window.

## 오디오
- 내레이션: 영국식 영어, clear and steady voice
- 효과음: s3 soft groaning sound, s4 heavy steps fading, s6 cheering sound

## 일러스트 명세
- 배경 (4장): bg-01 forest edge; bg-02 ogre house exterior; bg-03 ogre house interior; bg-04 village home exterior
- 인물 포즈: girl walk, brave, ill, climb, run, happy, smile; ogre idle, smile, rumble, frown, walk, lead; mother hug
- 핵심 사물: rope tied; rope hanging; window open; door open
- 총 파일 수: 22개 (상한 24개)
