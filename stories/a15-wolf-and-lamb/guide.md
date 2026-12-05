# wolf-and-lamb — The Wolf and the Lamb — 연출 가이드

*교훈: Bullies always find an excuse. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- wolf — 외형: 회색 털과 날카로운 이빨을 가진 큰 늑대 · 포즈: idle, walk, watch, snarl, growl, lunge, eat, accuse
- lamb — 외형: 흰 털과 작은 뿔을 가진 어린 양 · 포즈: idle, drink, surprised, point, shake-head, tremble, whisper

## 사물 시트
- water — 상태: clear → muddy → restored

## s1 — Meeting at stream
- 배경: bg-01
- 등장: wolf idle [0.3, 0.7]; lamb drink [0.7, 0.7]
- 카메라: k1 zoom-in lamb 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter wolf from left, pose idle
  - c2: enter lamb from right, pose drink
  - c3: pose wolf watch
- 문장 (Int1):
  1. "A wolf meets a lamb at a clear stream." — c1, c2
  2. "The wolf watches the lamb drink water." — c3, k1
  3. "The sun shines brightly over the quiet stream." — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1 · 2→c3 · 3→c1, c2

## s2 — False accusation
- 배경: bg-01
- 등장: wolf snarl [0.3, 0.7]; lamb surprised [0.7, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose wolf snarl
  - c2: react lamb surprised
  - c3: emphasise wolf growl
- 문장 (Int1):
  1. "The wolf says the lamb made the water muddy." — c1
  2. "The lamb looks surprised at the accusation." — c2
  3. "The wolf snarls and shows sharp teeth." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s3 — Downstream defence
- 배경: bg-01
- 등장: lamb point [0.5, 0.7]; wolf watch [0.3, 0.7]
- 카메라: k1 focus lamb 1.2x 1200ms
- 연출:
  - c1: pose lamb point
  - c2: react wolf watch
  - c3: fx water flowing gently
- 문장 (Int1):
  1. "The lamb replies that he stands downstream." — c1
  2. "The water flows from the wolf to the lamb." — c2, c3
  3. "The lamb stands firm beside the flowing water." — c1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c1

## s4 — Old lie
- 배경: bg-01
- 등장: wolf growl [0.3, 0.7]; lamb shake-head [0.7, 0.7]
- 카메라: k1 zoom-in wolf 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose wolf growl
  - c2: react lamb shake-head
  - c3: emphasise wolf accuse
- 문장 (Int1):
  1. "The wolf claims the lamb insulted him last year." — c1
  2. "The lamb shakes his head in denial." — c2
  3. "The wolf remembers a false story from before." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s5 — Truth ignored
- 배경: bg-01
- 등장: lamb tremble [0.5, 0.7]; wolf idle [0.3, 0.7]
- 카메라: k1 focus lamb 1.2x 1200ms
- 연출:
  - c1: pose lamb tremble
  - c2: pose lamb whisper
  - c3: react wolf idle
- 문장 (Int1):
  1. "The lamb says he was not born then." — c1
  2. "The wolf ignores the truth and growls." — c3
  3. "The lamb trembles but speaks with courage." — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1
- Int2 연결: 1→c1 · 2→c3 · 3→c1, c2

## s6 — Cruel end
- 배경: bg-01
- 등장: wolf lunge [0.3, 0.7]; lamb idle [0.7, 0.7]
- 카메라: k1 zoom-out wolf 1.3x → 1.0x 2000ms
- 연출:
  - c1: move wolf to [0.6, 0.7], pose lunge
  - c2: pose wolf eat
  - c3: exit lamb to fade
- 문장 (Int1):
  1. "The wolf grabs the lamb and eats him." — c1, c2
  2. "Bullies always find an excuse for cruelty." — c2
  3. "The forest falls silent after the cruel act." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the wolf accept the lamb's explanation?' · 선택지: Yes, No · 정답: No · 힌트: The wolf wants an excuse to eat the lamb.
- i2: quiz, after s5 — 'Where does the lamb stand relative to the wolf?' · 선택지: Upstream, Downstream · 정답: Downstream · 힌트: The current flows from the wolf to the lamb.
- i3: tap, after s1 — 'Tap the lamb to see it drink.' · 대상: lamb · 반응: drink react
- i4: tap, after s6 — 'Tap the wolf to see him snarl.' · 대상: wolf · 반응: snarl react

## 오디오
- 내레이션: 영국식 영어, 차갑고 위협적인 늑대 목소리, 부드러운 양 목소리
- 효과음: s1 물 흐르는 소리, s2 으르렁거리는 소리, s3 물 흐르는 소리, s4 낮은 으르렁거림, s5 떨리는 속삭임, s6 덮치는 소리와 정적

## 일러스트 명세
- 배경 (1장): bg-01 clear stream bank
- 인물 포즈: wolf idle, walk, watch, snarl, growl, lunge, eat, accuse; lamb idle, drink, surprised, point, shake-head, tremble, whisper
- 핵심 사물: water clear; water muddy; water restored
- 총 파일 수: 19개 (상한 24개)
