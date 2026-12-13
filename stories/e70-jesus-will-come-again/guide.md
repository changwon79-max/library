# jesus-will-come-again — Jesus Will Come Again — 연출 가이드

*교훈: One day Jesus will come and make everything new. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- john — 외형: 흰 수염의 노인, 단순한 옷 · 포즈: look-up, smile, pray
- jesus — 외형: 갈색 머리의 남자, 흰 옷 · 포즈: idle, smile, wave
- people — 외형: 여러 나라의 사람들 · 포즈: happy, sing

## 사물 시트
- light — 상태: glow
- city — 상태: shine
- river — 상태: flow
- tree — 상태: fruit

## s1 — John sees a vision
- 배경: bg-01
- 등장: john look-up [0.5, 0.75]; light glow [0.5, 0.3]; jesus idle [0.12, 0.75]; people happy [0.88, 0.75]
- 카메라: k1 zoom-in john 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter john from fade, pose look-up
  - c2: enter light from fade
  - c3: emphasise light glow
  - c4: enter jesus from left, pose idle
  - c5: enter people from right, pose happy
  - c6: react john
- 문장 (Int1):
  1. "Jesus promised his friends that he will come again." — c1, k1, c4
  2. "One day, John saw a wonderful vision." — c1, c2
  3. "He saw what God will do one day." — c3, c6
- Starter 연결: 1→c1, c4 · 2→c1, c2, c6
- Easy 연결: 1→c1, k1, c4 · 2→c1, c2, c6
- Int2 연결: 1→c1, k1, c4 · 2→c1, c2 · 3→c2, c3, c5, c6

## s2 — A new heaven and earth
- 배경: bg-02
- 등장: people happy [0.5, 0.75]; light glow [0.5, 0.3]; john look-up [0.12, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter people from fade, pose happy
  - c2: idle light glow
  - c3: fx soft breeze, birds singing
  - c4: enter john from left, pose look-up
- 문장 (Int1):
  1. "John saw a new heaven and a new earth." — c2, k1, c4
  2. "God will live with his people for ever." — c1, c2
  3. "They will be his people, and he will be their God." — c1, c3
- Starter 연결: 1→c2, k1 · 2→c1, c2
- Easy 연결: 1→c2, k1 · 2→c1, c2
- Int2 연결: 1→c2, k1, c4 · 2→c1, c2 · 3→c1, c2

## s3 — No more tears
- 배경: bg-02
- 등장: people happy [0.5, 0.75]; light glow [0.5, 0.3]
- 카메라: k1 zoom-out people 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise light glow
  - c2: pose people happy
  - c3: fx gentle, peaceful music
- 문장 (Int1):
  1. "God will wipe away every tear from their eyes." — c1, c2
  2. "There will be no more death or crying." — c2, c3
  3. "There will be no more pain or sadness." — c2, c3, k1
- Starter 연결: 1→c1, c2 · 2→c2, c3, k1
- Easy 연결: 1→c1, c2 · 2→c2, c3, k1
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c2, c3, k1

## s4 — The shining city
- 배경: bg-03
- 등장: city shine [0.5, 0.55]; light glow [0.5, 0.3]; john look-up [0.2, 0.8]; jesus idle [0.88, 0.8]
- 카메라: k1 zoom-in city 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter city from fade
  - c2: emphasise city shine
  - c3: emphasise light glow
  - c4: enter jesus from right, pose idle
  - c5: react john
- 문장 (Int1):
  1. "John saw a beautiful city shining with God's light." — c1, c2, k1
  2. "The city needs no sun or moon." — c2, c3
  3. "Jesus himself is the light of the city." — c3, c4, c5
- Starter 연결: 1→c1, c2 · 2→c3, c5
- Easy 연결: 1→c1, c2, k1 · 2→c2, c5
- Int2 연결: 1→c1, c2, k1 · 2→c2, c3 · 3→c3, c4, c5

## s5 — The river and the tree of life
- 배경: bg-03
- 등장: river flow [0.5, 0.85]; tree fruit [0.7, 0.6]; people happy [0.3, 0.75]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter river from bottom
  - c2: enter tree from bottom
  - c3: emphasise tree fruit
  - c4: fx clear water flowing gently
  - c5: react people
- 문장 (Int1):
  1. "A river of life flows through the city." — c1, c4, k1
  2. "The tree of life grows beside the river." — c2
  3. "Its leaves bring healing to all the nations." — c3, c5
- Starter 연결: 1→c1, c4 · 2→c2, c3, c5
- Easy 연결: 1→c1, c4 · 2→c2, c3, c5
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3, c5

## s6 — Come, Lord Jesus
- 배경: bg-02
- 등장: jesus smile [0.5, 0.7]; people sing [0.25, 0.8]; john smile [0.75, 0.8]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter jesus from fade, pose smile
  - c2: pose jesus wave
  - c3: pose people sing
  - c4: pose john pray
- 문장 (Int1):
  1. "'I am coming soon,' Jesus says to everyone." — c1, c2
  2. "One day he will make everything new." — c1, k1
  3. "Amen! Come, Lord Jesus, come soon!" — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c1, k1 · 3→c3, c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will God wipe away?' · 선택지: every tear / every smile · 정답: every tear · 힌트: God comforts his people.
- i2: tap, after s4 — 'Tap the light.' · 대상: light · 반응: glow react
- i3: tap, after s5 — 'Tap the tree.' · 대상: tree · 반응: fruit react
- i4: quiz, after s6 — 'What does Jesus say?' · 선택지: I am coming soon / I am going away · 정답: I am coming soon · 힌트: Think about the end of the story.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 잔잔한 평화로운 음악, s5 맑은 물 흐르는 소리

## 일러스트 명세
- 배경 (3장): bg-01 하늘을 보는 언덕, 빈 풍경; bg-02 새 땅의 초록 초원, 빈 풍경; bg-03 빛나는 성의 거리, 빈 풍경
- 인물 포즈: john look-up, smile, pray; jesus idle, smile, wave; people happy, sing
- 핵심 사물: light glow; city shine; river flow; tree fruit
- 총 파일 수: 15개 (상한 24개)
