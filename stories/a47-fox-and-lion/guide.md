# fox-and-lion — The Fox and the Lion — 연출 가이드

*교훈: Time makes the unfamiliar familiar. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- fox — 외형: 붉은 털과 덥수룩한 꼬리를 가진 여우 · 포즈: idle, run, tremble, walk, speak, happy, grin, watch
- lion — 외형: 황금 갈기와 근육질 몸을 가진 사자 · 포즈: idle, watch, nod, smile, speak, happy, listen

## 사물 시트
- 없음

## s1 — First meeting
- 배경: bg-01
- 등장: fox idle [0.3, 0.7]; lion idle [0.7, 0.7]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fox from left, pose idle
  - c2: enter lion from right, pose idle
  - c3: pose fox tremble
  - c4: move fox to [0.1, 0.7], pose run
  - c5: react lion watch
- 문장 (Int1):
  1. "A fox saw a lion for the first time today." — c1, c2
  2. "The fox ran away quickly because he felt fear." — c3, c4
  3. "He trembled as he ran fast away." — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, k1

## s2 — Watching from the hill
- 배경: bg-02
- 등장: fox idle [0.3, 0.6]; lion idle [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter fox from left, pose idle
  - c2: enter lion from right, pose idle
  - c3: pose fox watch
  - c4: emphasise lion idle
  - c5: fx soft heartbeat sound
- 문장 (Int1):
  1. "Later the fox saw the lion again on the hill." — c1, c2
  2. "He watched from a safe distance and felt curious." — c3, c4, k1
  3. "His heart beat fast but he stayed calm." — c3, c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, c5

## s3 — Brave approach
- 배경: bg-03
- 등장: fox walk [0.3, 0.7]; lion idle [0.7, 0.7]
- 카메라: k1 zoom-in fox 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter fox from left, pose walk
  - c2: enter lion from right, pose idle
  - c3: move fox to [0.5, 0.7], pose speak
  - c4: pose lion nod
  - c5: react lion listen
- 문장 (Int1):
  1. "The brave fox moved close to the lion slowly." — c1, c3
  2. "Speaking softly, he said, 'Hello.'" — c3, c4
  3. "The lion nodded and listened quietly to him." — c4, c5, k1
- Starter 연결: 1→c1, c3 · 2→c3, c4
- Easy 연결: 1→c1, c3 · 2→c3, c4
- Int2 연결: 1→c1, c3 · 2→c3 · 3→c4, c5 · 4→c4, k1

## s4 — Kind answer
- 배경: bg-03
- 등장: lion speak [0.5, 0.7]; fox happy [0.3, 0.7]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose lion smile
  - c2: pose lion speak
  - c3: react fox happy
  - c4: pose fox grin
- 문장 (Int1):
  1. "The lion answered kindly, with a smile." — c1
  2. "'Hello, little fox,' said the lion." — c2, k1
  3. "The fox thanked him with a big grin." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s5 — Friends at last
- 배경: bg-03
- 등장: fox happy [0.4, 0.7]; lion happy [0.6, 0.7]
- 카메라: k1 zoom-out fox 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose fox happy
  - c2: pose lion happy
  - c3: react fox happy
  - c4: fx cheerful chime
  - c5: emphasise fox happy
- 문장 (Int1):
  1. "The fox realised the lion was not scary at all." — c1
  2. "They became good friends and played together happily." — c1, c2
  3. "They shared sweet berries under the bright warm sun." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c1, c2
- Easy 연결: 1→c1 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, c3 · 4→c5, c4, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the fox become friends with the lion?' · 선택지: Yes, No · 정답: Yes · 힌트: The fox feels curious and less afraid.
- i2: tap, after s3 — 'Tap the fox to hear him say hello.' · 대상: fox · 반응: speak react
- i3: quiz, after s4 — 'What did the fox say to the lion?' · 선택지: 'Hello.', 'Goodbye.', 'Run away.' · 정답: 'Hello.' · 힌트: The fox spoke softly.
- i4: tap, after s5 — 'Tap the lion to see him smile.' · 대상: lion · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 부드럽고 따뜻한 목소리
- 효과음: s1 여우 발소리, s3 나직한 말소리, s5 경쾌한 종소리

## 일러스트 명세
- 배경 (3장): bg-01 forest path; bg-02 grassy hill; bg-03 sunny clearing under trees
- 인물 포즈: fox idle, run, tremble, walk, speak, happy, grin, watch; lion idle, watch, nod, smile, speak, happy, listen
- 핵심 사물: 없음
- 총 파일 수: 18개 (상한 24개)
