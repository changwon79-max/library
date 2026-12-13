# abraham-and-the-stars — Abraham and the Stars — 연출 가이드

*교훈: God keeps his promises, even when we wait. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- abraham — 외형: 흰 수염의 노인, 갈색 옷 · 포즈: idle, look-up, kneel, smile, walk
- sarah — 외형: 긴 머리의 할머니, 붉은 옷 · 포즈: idle, smile, laugh, hold-baby
- visitors — 외형: 여행자 세 사람 · 포즈: idle, walk
- baby — 외형: 포대기에 싸인 아기 · 포즈: sleep

## 사물 시트
- stars — 상태: twinkle
- tent — 상태: standing
- light — 상태: glow

## s1 — A promise of family
- 배경: bg-01
- 등장: abraham idle [0.4, 0.75]; sarah idle [0.6, 0.75]; tent standing [0.8, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter abraham from left, pose idle
  - c2: enter sarah from right, pose idle
  - c3: emphasise tent standing
  - c4: react abraham
- 문장 (Int1):
  1. "Abraham loved God and followed him to a new land." — c1, k1
  2. "But Abraham and Sarah had no children." — c1, c2
  3. "God promised, 'I will make you a great family.'" — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c3, c4

## s2 — Count the stars
- 배경: bg-02
- 등장: abraham look-up [0.45, 0.8]; stars twinkle [0.6, 0.3]; light glow [0.3, 0.35]; tent standing [0.88, 0.8]
- 카메라: k1 zoom-out stars 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose abraham look-up
  - c2: emphasise stars twinkle
  - c3: enter light from fade
  - c4: enter tent from fade
- 문장 (Int1):
  1. "One night, God took Abraham outside his tent." — c1, c4
  2. "'Look up and count the stars,' God said." — c1, c2
  3. "Abraham could not count them; there were too many." — c2
- Starter 연결: 1→c1, c2 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c2, k1

## s3 — Visitors bring news
- 배경: bg-03
- 등장: abraham idle [0.6, 0.75]; visitors idle [0.35, 0.75]; tent standing [0.85, 0.7]; sarah idle [0.12, 0.75]; baby sleep [0.5, 0.75]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter visitors from left, pose walk
  - c2: pose abraham smile
  - c3: pose visitors idle
  - c4: enter sarah from left, pose idle
  - c5: enter baby from right, pose sleep
- 문장 (Int1):
  1. "Years passed, and Abraham and Sarah grew very old." — c3, c4
  2. "One day, three visitors came to their tent." — c1
  3. "They said, 'Next year Sarah will have a son.'" — c3
- Starter 연결: 1→c1 · 2→c3, c4, c5
- Easy 연결: 1→c1 · 2→c3, c4, c5
- Int2 연결: 1→c3 · 2→c1 · 3→c3, c4, c5

## s4 — Sarah laughs
- 배경: bg-04
- 등장: sarah laugh [0.45, 0.75]; tent standing [0.7, 0.7]; light glow [0.3, 0.35]; baby sleep [0.88, 0.75]
- 카메라: k1 zoom-in sarah 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sarah laugh
  - c2: enter light from fade
  - c3: emphasise light glow
  - c4: enter baby from right, pose sleep
- 문장 (Int1):
  1. "Sarah laughed quietly behind the tent door." — c1
  2. "'I am too old for a baby,' she thought." — c1, c4
  3. "God asked, 'Is anything too hard for me?'" — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c4 · 3→c2, c3

## s5 — Isaac is born
- 배경: bg-03
- 등장: sarah hold-baby [0.45, 0.75]; baby sleep [0.55, 0.65]; abraham smile [0.7, 0.75]
- 카메라: k1 zoom-in baby 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sarah hold-baby
  - c2: idle baby sleep
  - c3: pose abraham smile
  - c4: fx happy laughter
- 문장 (Int1):
  1. "At last, just as God promised, Isaac was born." — c1, c2
  2. "Sarah held her baby and laughed with joy." — c4
  3. "Abraham named the baby Isaac, which means laughter." — c3
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2 · 2→c4 · 3→c3

## s6 — Thanking God
- 배경: bg-02
- 등장: abraham look-up [0.45, 0.8]; stars twinkle [0.6, 0.3]; light glow [0.12, 0.8]
- 카메라: k1 zoom-out stars 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose abraham look-up
  - c2: emphasise stars twinkle
  - c3: pose abraham kneel
  - c4: enter light from fade
- 문장 (Int1):
  1. "That night Abraham looked up at the stars." — c1, c2
  2. "He remembered God's promise under the twinkling sky." — c2
  3. "God keeps his promises, even when we wait." — c3
- Starter 연결: 1→c3 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2, c4 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the stars.' · 대상: stars · 반응: twinkle react
- i2: predict, after s3 — 'Will Sarah have a baby?' · 선택지: Yes, she will / No, she will not · 정답: Yes, she will · 힌트: God promised.
- i3: tap, after s5 — 'Tap the baby.' · 대상: baby · 반응: sleep react
- i4: quiz, after s6 — 'What did God tell Abraham to count?' · 선택지: The stars / The sheep · 정답: The stars · 힌트: Look at the night sky.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 밤 벌레 소리, s5 아기 웃음소리

## 일러스트 명세
- 배경 (4장): bg-01 천막과 들판; bg-02 별이 빛나는 밤하늘; bg-03 낮의 천막 앞; bg-04 천막 문 앞
- 인물 포즈: abraham idle, look-up, kneel, smile, walk; sarah idle, smile, laugh, hold-baby; visitors idle, walk; baby sleep
- 핵심 사물: stars twinkle; tent standing; light glow
- 총 파일 수: 19개 (상한 24개)
