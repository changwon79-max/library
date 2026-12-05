# living-sea — The Living Sea — 연출 가이드

*교훈: Give as you receive, and you will truly live. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- sea — 외형: 넓은 파란 바다, 부드러운 파도 · 포즈: idle, smile, send-water, gentle-smile
- river — 외형: 맑은 물이 흐르는 작은 강 · 포즈: idle, call, ask, flow, happy

## 사물 시트
- water — 상태: in-sea → rising → rain → in-river
- clouds — 상태: clear → heavy

## s1 — River meets sea
- 배경: bg-01
- 등장: river idle [0.2, 0.7]; sea idle [0.7, 0.6]
- 카메라: k1 zoom-in river 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter river from left, pose idle
  - c2: enter sea from right, pose idle
  - c3: pose river call
  - c4: pose sea smile
- 문장 (Int1):
  1. "A little river ran down from the green hills to the wide sea." — c1, c2
  2. "'Hello, big sea,' called the river." — c3, k1
  3. "'I have travelled far to meet you.'" — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — River asks sea
- 배경: bg-01
- 등장: river ask [0.3, 0.7]; sea idle [0.7, 0.6]
- 카메라: k1 focus sea 1.2x 1200ms
- 연출:
  - c1: pose river ask
  - c2: idle sea idle
  - c3: pose river ask
- 문장 (Int1):
  1. "The river asked, 'Why do you never fill up?'" — c1, k1
  2. "'Every day rivers run into you, yet you stay the same.'" — c1
  3. "'How can that be?'" — c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c3

## s3 — Sea answers
- 배경: bg-01
- 등장: sea smile [0.7, 0.6]; river idle [0.3, 0.7]
- 카메라: k1 zoom-in sea 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sea smile
  - c2: pose sea gentle-smile
  - c3: fx gentle rumble sound
- 문장 (Int1):
  1. "The sea smiled and answered, 'I stay fresh because I give my water away.'" — c1, k1
  2. "'Giving keeps me alive,' it said." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s4 — Sea sends water to clouds
- 배경: bg-02
- 등장: sea send-water [0.5, 0.7]; water rising [0.5, 0.4]; clouds clear [0.5, 0.2]
- 카메라: k1 pan up 0.4; k2 zoom-in clouds 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose sea send-water
  - c2: move water to [0.5, 0.3], pose rising
  - c3: pose clouds heavy
- 문장 (Int1):
  1. "The sea sent its water up to the clouds in the sky." — c1, c2, k1
  2. "'Take my water, dear clouds,' it called." — c1, c3, k2
  3. "'I am happy to share.'" — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c1, c3, k2 · 3→c3

## s5 — Rain fills river
- 배경: bg-03
- 등장: clouds heavy [0.5, 0.3]; water rain [0.5, 0.5]; river flow [0.5, 0.8]
- 카메라: k1 pan down 0.3
- 연출:
  - c1: pose clouds heavy
  - c2: move water to [0.5, 0.7], pose rain
  - c3: pose river flow
  - c4: move river to [0.5, 0.75], pose flow
- 문장 (Int1):
  1. "The clouds grew heavy and made rain." — c1, c2, k1
  2. "The rain fell on the hills and filled the little river again." — c2, c3, k1
  3. "'Thank you,' said the river to the sea." — c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2, c3, k1 · 3→c4

## s6 — Living together
- 배경: bg-01
- 등장: sea gentle-smile [0.7, 0.6]; river happy [0.3, 0.7]
- 카메라: k1 zoom-out sea 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose sea gentle-smile
  - c2: pose river happy
  - c3: pose river happy
  - c4: pose sea idle
  - c5: pose river idle
- 문장 (Int1):
  1. "'Now you know my secret,' said the sea." — c1, k1
  2. "'I give as I receive, so I never die.'" — c1
  3. "The river and the sea lived on together, happy and full of life." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c4, c5, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the river to see it flow.' · 대상: river · 반응: flow react
- i2: predict, after s3 — 'What will the sea do with its water?' · 선택지: Keep it, Give it away, Drink it · 정답: Give it away · 힌트: The sea stays fresh by giving.
- i3: tap, after s4 — 'Tap the clouds to make rain.' · 대상: clouds · 반응: heavy react
- i4: quiz, after s5 — 'Where does the rain fall?' · 선택지: On the hills, In the sea, On the clouds · 정답: On the hills · 힌트: The rain fills the river again.
- i5: tap, after s6 — 'Tap the sea to see it smile.' · 대상: sea · 반응: gentle-smile react

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s3 부드러운 울림 소리, s5 빗소리

## 일러스트 명세
- 배경 (3장): bg-01 river mouth at sea; bg-02 sea and sky; bg-03 hills under cloudy sky
- 인물 포즈: sea idle, smile, send-water, gentle-smile; river idle, call, ask, flow, happy
- 핵심 사물: water in-sea; water rising; water rain; water in-river; clouds clear; clouds heavy
- 총 파일 수: 18개 (상한 24개)
