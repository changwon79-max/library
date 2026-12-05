# child-is-precious — A Child Is Precious — 연출 가이드

*교훈: Every child is precious. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- father — 외형: 젊은 아버지, 평범한 옷차림 · 포즈: idle, run, cry, determined, carry-baby, speak, hold-baby
- baby — 외형: 작은 아기, 담요에 싸여 있음 · 포즈: sleep, cry, safe
- neighbours — 외형: 마을 사람들, 여러 명 · 포즈: shout, ask, gather
- rabbi — 외형: 수염 난 랍비, 전통 의상 · 포즈: speak

## 사물 시트
- fire — 상태: burning → dying → out
- house — 상태: burning → damaged
- cot — 상태: in-house → found
- smoke — 상태: thick → clearing

## s1 — Fire breaks out
- 배경: bg-01
- 등장: neighbours shout [0.5, 0.6]; fire burning [0.5, 0.4]
- 카메라: k1 zoom-in fire 1.0x → 1.3x 1500ms
- 연출:
  - c1: fx flames appear at village roofs
  - c2: pose fire burning
  - c3: react neighbours shout
- 문장 (Int1):
  1. "One night, a fire broke out in a small village." — c1
  2. "The flames glowed red against the dark sky." — c2, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s2 — Father realises baby is inside
- 배경: bg-02
- 등장: father run [0.3, 0.7]; neighbours shout [0.7, 0.6]; house burning [0.5, 0.4]; baby sleep [0.5, 0.3]
- 카메라: k1 zoom-in father 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter father from right, pose run
  - c2: pose father cry
  - c3: emphasise father cry
- 문장 (Int1):
  1. "A father ran out into the street." — c1
  2. "Then he remembered his baby was still inside the house." — c2
  3. "'My baby is inside!' he cried." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3, k1

## s3 — Father runs into the fire
- 배경: bg-02
- 등장: father determined [0.3, 0.7]; neighbours shout [0.6, 0.6]; house burning [0.5, 0.4]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: react neighbours shout
  - c2: pose father determined
  - c3: move father to [0.8, 0.7], pose run
- 문장 (Int1):
  1. "'Do not go in!' the neighbours shouted." — c1
  2. "But the father did not listen." — c2
  3. "He ran towards the burning house." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c3, k1

## s4 — Father rescues baby
- 배경: bg-03
- 등장: father carry-baby [0.5, 0.6]; baby safe [0.5, 0.5]; cot found [0.5, 0.4]; smoke clearing [0.5, 0.5]
- 카메라: k1 zoom-out father 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose smoke thick
  - c2: move father to [0.5, 0.6], pose carry-baby
  - c3: pose baby safe
- 문장 (Int1):
  1. "Inside, the smoke was thick and black." — c1
  2. "The father found his baby in the cot and carried him out." — c2
  3. "At last, they were safe." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3, k1

## s5 — Neighbours ask why
- 배경: bg-01
- 등장: father hold-baby [0.4, 0.6]; neighbours ask [0.6, 0.6]; house damaged [0.5, 0.4]
- 카메라: k1 focus father 1.2x 1200ms
- 연출:
  - c1: react neighbours ask
  - c2: pose father speak
  - c3: pose father hold-baby
- 문장 (Int1):
  1. "'Why did you take such a risk?' the neighbours asked." — c1
  2. "'He is my child,' said the father." — c2
  3. "'My child is more precious than my life.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c3, k1

## s6 — Rabbi teaches the village
- 배경: bg-01
- 등장: rabbi speak [0.5, 0.5]; neighbours gather [0.5, 0.7]; father hold-baby [0.3, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rabbi from left, pose speak
  - c2: emphasise rabbi speak
  - c3: pose rabbi speak
- 문장 (Int1):
  1. "The next day, the rabbi spoke to the village." — c1
  2. "'Every child is precious,' he said." — c2, k1
  3. "'A father's love is the strongest love in the world.'" — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the father run into the burning house?' · 선택지: Yes, No · 정답: Yes · 힌트: He loves his child more than his life.
- i2: tap, after s3 — 'Tap the father to see him run.' · 대상: father · 반응: run react
- i3: tap, after s4 — 'Tap the baby to see him safe.' · 대상: baby · 반응: safe react
- i4: quiz, after s5 — 'What did the father say is more precious than his life?' · 선택지: His child, His house, His money · 정답: His child · 힌트: The father held his son close.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s1 불 타는 소리, s3 이웃들 외치는 소리, s4 연기 소리, s6 조용한 박수 소리

## 일러스트 명세
- 배경 (3장): bg-01 village; bg-02 street outside house; bg-03 inside burning house
- 인물 포즈: father idle, run, cry, determined, carry-baby, speak, hold-baby; baby sleep, cry, safe; neighbours shout, ask, gather; rabbi speak
- 핵심 사물: fire burning, fire dying, fire out; house burning, house damaged; cot in-house, cot found; smoke thick, smoke clearing
- 총 파일 수: 21개 (상한 24개)
