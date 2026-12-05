# fox-and-stork — The Fox and the Stork — 연출 가이드

*교훈: Treat others as you wish to be treated. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: 붉은 털과 덤불 같은 꼬리를 가진 여우 · 포즈: idle, invite, cook, eat, walk, push-nose, sorry
- stork — 외형: 긴 다리와 주황색 부리를 가진 흰 황새 · 포즈: idle, smile, look-curious, sad, eat, invite, polite

## 사물 시트
- plate — 상태: flat
- jar — 상태: tall
- soup — 상태: in-pot → on-plate
- fish — 상태: in-jar

## s1 — The invitation
- 배경: bg-01
- 등장: fox idle [0.3, 0.6]; stork idle [0.7, 0.6]
- 카메라: k1 zoom-in stork 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fox from left, pose idle
  - c2: enter stork from right, pose idle
  - c3: pose fox invite
  - c4: pose stork smile
- 문장 (Int1):
  1. "Fox invited Stork to a friendly dinner." — c1, c2, c3
  2. "Stork accepted the invitation with a smile." — c4
  3. "They chatted about the bright sunny day." — c3, c4
- Starter 연결: 1→c3
- Easy 연결: 1→c1, c2, c3 · 2→c3
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c3, c4

## s2 — The soup served
- 배경: bg-02
- 등장: fox cook [0.3, 0.6]; stork look-curious [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter fox from left, pose cook
  - c2: enter stork from right, pose look-curious
  - c3: pose fox cook
  - c4: emphasise plate flat
  - c5: fx pouring sound
- 문장 (Int1):
  1. "The fox made a big pot of soup." — c1, c3
  2. "He poured it onto a wide flat plate." — c4, c5
  3. "Stork looked at the plate with curiosity." — c2
- Starter 연결: 1→c1, c3, c4 · 2→c4, c5
- Easy 연결: 1→c1, c3, c4 · 2→c5
- Int2 연결: 1→c1, c3, c4 · 2→c2, c4 · 3→c4, c5

## s3 — The stork cannot eat
- 배경: bg-02
- 등장: fox eat [0.3, 0.6]; stork sad [0.7, 0.6]
- 카메라: k1 zoom-in stork 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose fox eat
  - c2: pose fox eat
  - c3: pose stork sad
  - c4: emphasise soup on-plate
  - c5: fx slurping sound
  - c6: exit stork to right
- 문장 (Int1):
  1. "Stork could not eat the soup with her beak." — c3, c4
  2. "Fox laughed loudly at the stork's trouble." — c1, c2, c5
  3. "Stork felt sad and very hungry then." — c3, c6
- Starter 연결: 1→c3, c4 · 2→c1, c2
- Easy 연결: 1→c3, c4 · 2→c3, c6 · 3→c1, c2, c5
- Int2 연결: 1→c3, c4 · 2→c1, c2, c5 · 3→c3, c6

## s4 — The return invitation
- 배경: bg-03
- 등장: fox walk [0.2, 0.6]; stork invite [0.8, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter fox from left, pose walk
  - c2: enter stork from right, pose invite
  - c3: move fox to [0.5, 0.6], pose walk
  - c4: move stork to [0.6, 0.6], pose smile
  - c5: pose stork invite
- 문장 (Int1):
  1. "Stork invited Fox to a return dinner." — c2, c5
  2. "Fox agreed and arrived soon after sunset." — c1
  3. "They shared funny stories while they waited." — c3, c4
- Starter 연결: 1→c2, c5
- Easy 연결: 1→c2, c5 · 2→c1
- Int2 연결: 1→c2, c5 · 2→c1 · 3→c3, c4

## s5 — The jar dinner
- 배경: bg-04
- 등장: fox push-nose [0.3, 0.6]; stork eat [0.7, 0.6]
- 카메라: k1 zoom-in jar 1.0x → 1.3x 1500ms; k2 zoom-in fox 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter fox from left, pose push-nose
  - c2: enter stork from right, pose eat
  - c3: emphasise jar tall
  - c4: emphasise fish in-jar
  - c5: pose fox push-nose
  - c6: pose stork polite
  - c7: pose stork eat
- 문장 (Int1):
  1. "Stork served tasty food in a tall jar." — c2, c3, c4
  2. "Fox stared at the narrow opening helplessly." — c1, c5
  3. "The jar stood firmly on the wooden table." — c3
- Starter 연결: 1→c3, c4 · 2→c1, c5
- Easy 연결: 1→c2, c3, c4 · 2→c1, c5
- Int2 연결: 1→c1, c3, c4 · 2→c6, c7 · 3→c1, c5, k2

## s6 — The apology
- 배경: bg-04
- 등장: fox sorry [0.4, 0.6]; stork smile [0.6, 0.6]
- 카메라: k1 zoom-out fox 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose fox sorry
  - c2: pose stork smile
  - c3: pose fox idle
  - c4: pose stork smile
  - c5: fx happy chime
- 문장 (Int1):
  1. "'I am sorry I played that trick,' said the fox sadly." — c1, c2
  2. "Stork smiled and said 'Treat others as you wish to be treated.'" — c2, c4
  3. "'That is all right,' said the stork, and they became good friends." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c2, c4 · 3→c3, c4
- Int2 연결: 1→c1, c2 · 2→c2, c4 · 3→c3, c4, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the stork invite the fox to dinner?' · 선택지: Yes, No · 정답: Yes · 힌트: The stork went home hungry.
- i2: quiz, after s5 — 'What did the fox serve the stork at the first dinner?' · 선택지: Soup on a flat plate, Fish in a jar, Bread and cheese · 정답: Soup on a flat plate · 힌트: The plate was wide and flat.
- i3: tap, after s2 — 'Tap the fox to see him pour soup.' · 대상: fox · 반응: cook react
- i4: tap, after s5 — 'Tap the stork to see her eat from the jar.' · 대상: stork · 반응: eat react
- i5: tap, after s6 — 'Tap the stork to see her smile.' · 대상: stork · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 명확한 목소리
- 효과음: s2 물 따르는 소리, s3 꿀꺽 소리, s5 병 부딪치는 소리, s6 부드러운 종소리

## 일러스트 명세
- 배경 (4장): bg-01 fox den interior; bg-02 kitchen at fox den; bg-03 riverbank path; bg-04 stork house interior
- 인물 포즈: fox idle, invite, cook, eat, walk, push-nose, sorry; stork idle, smile, look-curious, sad, eat, invite, polite
- 핵심 사물: plate flat; jar tall; soup in-pot; soup on-plate; fish in-jar
- 총 파일 수: 23개 (상한 24개)
