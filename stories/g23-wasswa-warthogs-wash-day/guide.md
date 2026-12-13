# wasswa-warthogs-wash-day — Wasswa Warthog's Wash Day — 연출 가이드

*교훈: Keep yourself clean. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Wash, Wasswa, wash!"이 나올 때마다 Wasswa가 꼬리를 흔들며 통통 (지금 포즈 그대로), s2에서는 창문의 엄마가 통통, 글자 배지 fx "W w — wash!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). W로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- wasswa — 외형: 어린 혹멧돼지, 흔들리는 꼬리, 하얀 엄니 · 포즈: idle, wallow, grumble, wash, clean, cheer
- mama — 외형: Mama Warthog, 창가에서 지켜봄 · 포즈: watch
- friends — 외형: 학교 친구들 · 포즈: wow

## 사물 시트
- bucket — 물이 든 양동이와 비누 · 상태: water
- window — 찾기 장면 그림: window · 상태: shown
- watch — 찾기 장면 그림: watch · 상태: shown
- wheel — 찾기 장면 그림: wheel · 상태: shown
- web — 찾기 장면 그림: web · 상태: shown
- whistle — 찾기 장면 그림: whistle · 상태: shown

## s1 — Wasswa loves mud
- 배경: bg-01
- 등장: wasswa wallow [0.45, 0.82]
- 카메라: k1 zoom-in wasswa 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wasswa from left, pose wallow
  - c2: fx Squelch, squelch!
- 문장 (Int1):
  1. "Wasswa is a young warthog with a wiggly tail." — c1
  2. "He loves to wallow in warm, wet mud." — c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — A school day
- 배경: bg-02
- 등장: wasswa idle [0.35, 0.8]; mama watch [0.7, 0.58]
- 카메라: k1 zoom-in mama 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise mama watch
  - c2: react wasswa idle
  - c3: react mama watch
  - c4: fx W w — wash!
- 문장 (Int1):
  1. "It is a school day, and Wasswa is covered in mud." — c2
  2. "Mama Warthog looks out of the window." — c1, k1
  3. "Wash, Wasswa, wash!" — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c2 · 2→c1 · 3→c3, c4, k1
- Int2 연결: 1→c2 · 2→c1, k1 · 3→c3, c4

## s3 — To the well
- 배경: bg-03
- 등장: wasswa grumble [0.22, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move wasswa to [0.6, 0.8], pose grumble
  - c2: fx Grumble, grumble!
- 문장 (Int1):
  1. "Wasswa walks slowly to the well with a bucket." — c1, k1
  2. "'I want to stay muddy,' he whines." — c2
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2

## s4 — Wash day
- 배경: bg-04
- 등장: wasswa wash [0.45, 0.8]; bucket water [0.62, 0.86]
- 카메라: k1 zoom-in wasswa 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wasswa wash
  - c2: fx Splish! Bubbles!
  - c3: pose wasswa clean
  - c4: react wasswa
  - c5: fx W w — wash!
- 문장 (Int1):
  1. "He washes his face, his ears and his tail." — c1
  2. "Soon he is wet, warm and clean." — c3, k1
  3. "Wash, Wasswa, wash!" — c4, c5
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4, c5

## s5 — Wonderful Wasswa
- 배경: bg-05
- 등장: wasswa clean [0.4, 0.8]; friends wow [0.72, 0.8]
- 카메라: k1 zoom-out wasswa 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter friends from right, pose wow
  - c2: react wasswa clean
  - c3: pose wasswa wallow
  - c4: react wasswa
  - c5: fx W w — wash!
- 문장 (Int1):
  1. "At school, everyone says Wasswa looks wonderful." — c1, c2, k1
  2. "After school, he wallows again, and then he washes again." — c3
  3. "Wash, Wasswa, wash!" — c4, c5
- Starter 연결: 1→c1, c2 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2, k1 · 2→c2 · 3→c4, c5
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4, c5

## s6 — Find the w things
- 배경: bg-06
- 등장: window shown [0.18, 0.82]; watch shown [0.36, 0.62]; wheel shown [0.55, 0.82]; web shown [0.72, 0.62]; whistle shown [0.88, 0.82]; wasswa idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise window shown
  - c2: emphasise watch shown
  - c3: emphasise wheel shown
  - c4: emphasise web shown
  - c5: emphasise whistle shown
  - c6: react wasswa idle
  - c7: fx Find the w things!
- 문장 (Int1):
  1. "Look around and find things that begin with w." — c6, c7
  2. "There is a window, a watch, a wheel and a web." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Ww Cheer
- 배경: bg-05
- 등장: wasswa cheer [0.4, 0.78]; friends wow [0.7, 0.8]; window shown [0.12, 0.2]; watch shown [0.5, 0.2]; wheel shown [0.88, 0.2]
- 카메라: k1 zoom-out wasswa 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx W w!
  - c2: pose wasswa cheer
  - c3: emphasise window shown
  - c4: emphasise watch shown
  - c5: emphasise wheel shown
  - c6: react friends wow
- 문장 (Int1):
  1. "W is for Wasswa, the warthog." — c1, c2
  2. "W is for wash, water and wet." — c1
  3. "W is for wallow and well." — c1
  4. "Clap for W and w!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap Wasswa.' · 대상: wasswa · 반응: idle react
- i2: predict, after s3 — 'What will Wasswa do?' · 선택지: Wash with water / Stay muddy for school · 정답: Wash with water · 힌트: It is a school day.
- i3: tap, after s6 — 'Tap the window.' · 대상: window · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with w?' · 선택지: sun / water / cat · 정답: water · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Wash, Wasswa, wash!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- W로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s1 철벅철벅, s3 투덜투덜, s4 첨벙·보글보글, s5 와!, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (6장): bg-01 진흙 웅덩이; bg-02 창문이 있는 Wasswa의 집; bg-03 우물 가는 길; bg-04 우물가; bg-05 학교 앞; bg-06 w로 시작하는 물건이 가득한 마을
- 인물 포즈: wasswa idle, wallow, grumble, wash, clean, cheer; mama watch; friends wow
- 핵심 사물: bucket water; window shown; watch shown; wheel shown; web shown; whistle shown
- s6 찾기 장면: window, watch, wheel, web, whistle — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 20개 (상한 24개)
