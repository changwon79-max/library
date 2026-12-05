# filial-devotion-beyond-price — Filial Devotion Beyond Price — 연출 가이드

*교훈: Honour your parents. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- son — 외형: 젊은 남성, 겸손한 옷차림 · 포즈: idle, worried, firm, sit, smile
- father — 외형: 나이 든 남성, 침대에 누움 · 포즈: sleep
- neighbours — 외형: 마을 사람들 · 포즈: wonder

## 사물 시트
- red-cow — 상태: newborn → sold
- jewel-box — 상태: locked
- key — 상태: under-pillow
- precious-stone — 상태: in-box

## s1 — The rich men arrive
- 배경: bg-01
- 등장: son idle [0.3, 0.7]; father sleep [0.7, 0.3]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose son idle
  - c2: pose son worried
  - c3: emphasise precious-stone in-box
- 문장 (Int1):
  1. "A poor son kept a precious jewel in a small box." — c1, c3
  2. "'We will pay much money for the jewel,' said the rich men." — c2, c3
- Starter 연결: 1→c1, c3 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c3 · 2→c2, c3

## s2 — The key under pillow
- 배경: bg-01
- 등장: son idle [0.3, 0.7]; father sleep [0.7, 0.3]
- 연출:
  - c1: pose son worried
  - c2: emphasise key under-pillow
  - c3: pose father sleep
- 문장 (Int1):
  1. "The key to the box lay under his father's pillow." — c2
  2. "His father was fast asleep." — c3
  3. "'I must not wake him,' thought the son." — c1
- Starter 연결: 1→c2 · 2→c3
- Easy 연결: 1→c2 · 2→c1, c3
- Int2 연결: 1→c2 · 2→c1, c3

## s3 — Refusal to wake father
- 배경: bg-01
- 등장: son idle [0.3, 0.7]; father sleep [0.7, 0.3]
- 카메라: k1 zoom-in son 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose son worried
  - c2: pose son firm
  - c3: emphasise father sleep
- 문장 (Int1):
  1. "'We will give you more money,' said the rich men." — c1, c2, k1
  2. "'No, I will not wake my father,' the son replied." — c2, c3
- Starter 연결: 1→c1, c2 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2 · 3→c2, c3
- Int2 연결: 1→c1, c2, k1 · 2→c2, c3

## s4 — Buyers leave
- 배경: bg-01
- 등장: son idle [0.3, 0.7]; father sleep [0.7, 0.3]
- 연출:
  - c1: fx footsteps fading away
  - c2: move son to [0.5, 0.6], pose sit
  - c3: pose son smile
  - c4: fx warm glow
- 문장 (Int1):
  1. "The rich men went away with nothing." — c1
  2. "The son sat quietly beside his sleeping father." — c1, c2
  3. "He felt warm and happy." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, c4

## s5 — Red cow born
- 배경: bg-02
- 등장: son idle [0.3, 0.7]; red-cow newborn [0.5, 0.6]
- 카메라: k1 zoom-in red-cow 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter red-cow from left, pose newborn
  - c2: fx coins clinking
  - c3: pose red-cow sold
  - c4: emphasise precious-stone in-box
- 문장 (Int1):
  1. "Soon a fine red cow was born on the son's land." — c1, k1
  2. "The same men came back and paid a great price for it." — c2, c3
  3. "It was worth far more than the jewel." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c3, c4

## s6 — Greatest reward
- 배경: bg-01
- 등장: son idle [0.5, 0.7]; neighbours wonder [0.3, 0.5]; father sleep [0.7, 0.3]
- 연출:
  - c1: pose neighbours wonder
  - c2: pose son smile
  - c3: emphasise father sleep
- 문장 (Int1):
  1. "'Honouring my father brought the greatest reward,' the son said with joy." — c1
  2. "Honour your parents." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the son wake his father for the money?' · 선택지: Yes, No · 정답: No · 힌트: He loves his father more than gold.
- i2: tap, after s3 — 'Tap the son to see his firm stance.' · 대상: son · 반응: firm react
- i3: tap, after s5 — 'Tap the red cow to see it sold.' · 대상: red-cow · 반응: sold react
- i4: quiz, after s6 — 'What did the son value more than the jewel?' · 선택지: His father, The cow, Gold · 정답: His father · 힌트: He would not wake his father.

## 오디오
- 내레이션: 영국식 영어, 부드럽고 따뜻한 목소리
- 효과음: s4 따뜻한 빛 소리, s5 소 울음소리, s6 환호 소리

## 일러스트 명세
- 배경 (2장): bg-01 humble house interior; bg-02 small farm
- 인물 포즈: son idle, worried, firm, sit, smile; father sleep; neighbours wonder
- 핵심 사물: red-cow newborn; red-cow sold; jewel-box locked; key under-pillow; precious-stone in-box
- 총 파일 수: 14개 (상한 24개)
