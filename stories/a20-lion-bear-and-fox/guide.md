# lion-bear-and-fox — The Lion, the Bear and the Fox — 연출 가이드

*교훈: When two quarrel, a third may gain. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- lion — 외형: 갈색 갈기를 가진 사자 · 포즈: idle, roar, sneer, fight, sad
- bear — 외형: 회색 털을 가진 곰 · 포즈: idle, growl, snort, fight, sad
- fox — 외형: 붉은 털과 덥수룩한 꼬리를 가진 여우 · 포즈: idle, perch, scheme, step-forward, grab, run

## 사물 시트
- meat — 상태: whole → fallen → taken

## s1 — The discovery
- 배경: bg-01
- 등장: lion idle [0.2, 0.7]; bear idle [0.8, 0.7]; meat whole [0.5, 0.5]
- 카메라: k1 zoom-in meat 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lion from left, pose idle
  - c2: enter bear from right, pose idle
  - c3: enter meat from top, pose whole
  - c4: pose lion idle
  - c5: pose bear idle
- 문장 (Int1):
  1. "A lion and a bear found a piece of meat." — c1, c2, c3
  2. "They looked at the meat with hungry eyes." — c4, c5
  3. "They felt happy about the lucky find." — c4, c5, k1
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c4, c5, k1

## s2 — The quarrel
- 배경: bg-01
- 등장: lion roar [0.3, 0.7]; bear growl [0.7, 0.7]; meat whole [0.5, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose lion roar
  - c2: pose bear growl
  - c3: emphasise meat whole
- 문장 (Int1):
  1. "The lion roared and claimed the meat." — c1, k1
  2. "The bear growled and wanted the meat too." — c2
  3. "Neither would give up the prize." — c1, c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c1, c2, c3

## s3 — The fox watches
- 배경: bg-01
- 등장: lion roar [0.3, 0.7]; bear growl [0.7, 0.7]; fox perch [0.5, 0.3]; meat whole [0.5, 0.5]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fox from top, pose perch
  - c2: pose fox scheme
  - c3: emphasise fox scheme
- 문장 (Int1):
  1. "A fox watched from a tall tree." — c1, k1
  2. "He smiled and planned a clever trick." — c2
  3. "He waited quietly for his chance." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s4 — The suggestion
- 배경: bg-01
- 등장: lion sneer [0.3, 0.7]; bear snort [0.7, 0.7]; fox step-forward [0.5, 0.5]; meat whole [0.5, 0.6]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose fox step-forward
  - c2: pose lion sneer
  - c3: pose bear snort
  - c4: pose fox scheme
- 문장 (Int1):
  1. "The fox called out, 'Let us share the meat.'" — c1, k1
  2. "The lion and the bear laughed at him." — c2, c3
  3. "He hoped they would listen to him." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s5 — The fight
- 배경: bg-01
- 등장: lion fight [0.4, 0.6]; bear fight [0.6, 0.6]; meat fallen [0.5, 0.7]
- 카메라: k1 zoom-out meat 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose lion fight
  - c2: pose bear fight
  - c3: pose meat fallen
  - c4: fx dust rising
- 문장 (Int1):
  1. "The lion and the bear fought fiercely." — c1, c2
  2. "The meat fell to the ground." — c3, c4, k1
  3. "Dust rose as the meat hit the ground." — c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1

## s6 — The fox gains
- 배경: bg-02
- 등장: fox grab [0.3, 0.5]; lion sad [0.2, 0.7]; bear sad [0.8, 0.7]; meat taken [0.3, 0.5]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms; k2 pan right 0.4
- 연출:
  - c1: enter fox from left, pose grab
  - c2: move fox to [0.8, 0.5], pose run
  - c3: pose lion sad
  - c4: pose bear sad
  - c5: pose meat taken
- 문장 (Int1):
  1. "The fox grabbed the meat quickly." — c1, c2, k1
  2. "He ran away into the forest." — c2, k2
  3. "'Next time we will share,' said the bear sadly." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2, k1 · 2→c2, k2 · 3→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2, k2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the lion to hear him roar.' · 대상: lion · 반응: roar react
- i2: predict, after s3 — 'Will the lion and bear listen to the fox?' · 선택지: Yes, No · 정답: No · 힌트: They are too angry to share.
- i3: quiz, after s5 — 'What happened to the meat during the fight?' · 선택지: It was eaten, It fell to the ground, It disappeared · 정답: It fell to the ground · 힌트: The text says it tumbled onto the grass.
- i4: tap, after s6 — 'Tap the fox to see him run.' · 대상: fox · 반응: run react

## 오디오
- 내레이션: 영국식 영어, 명확하고 꾸준한 목소리
- 효과음: s5 먼지 소리, s6 나뭇잎 바스락 소리

## 일러스트 명세
- 배경 (2장): bg-01 riverbank; bg-02 dense woods
- 인물 포즈: lion idle, roar, sneer, fight, sad; bear idle, growl, snort, fight, sad; fox idle, perch, scheme, step-forward, grab, run
- 핵심 사물: meat whole; meat fallen; meat taken
- 총 파일 수: 21개 (상한 24개)
