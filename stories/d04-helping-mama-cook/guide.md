# helping-mama-cook — Helping Mama Cook — 연출 가이드

*교훈: Little hands can help a lot. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 밝은 노란색 꽃무늬 드레스를 입은 소녀 · 포즈: idle, walk, stir, pull-back, smile, eat
- Apio — 외형: 요리하는 어머니 · 포즈: idle, light-fire, stir, demonstrate, warn, eat
- Jajja — 외형: 가족의 연로한 어른 · 포즈: nod, eat

## 사물 시트
- cooking-fire — 상태: lit
- water-bucket — 상태: full → carried
- wooden-spoon — 상태: held-by-apio → held-by-akello
- posho — 상태: smooth → served
- hot-pot — 상태: hot

## s1 — Fire lit
- 배경: bg-01
- 등장: Apio idle [0.3, 0.6]; Akello idle [0.7, 0.65]
- 카메라: k1 zoom-in cooking-fire 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Apio from left, pose idle
  - c2: enter Akello from right, pose idle
  - c3: pose Apio light-fire
  - c4: pose cooking-fire lit
  - c6: fx fire crackling sound
- 문장 (Int1):
  1. "Apio lit the cooking fire in the kitchen early in the morning." — c1, c3, c4
  2. "Thin smoke rose and curled around the black pots." — c6
  3. "Akello stood nearby wearing her bright yellow flower dress." — c2
- Starter 연결: 1→c1, c3 · 2→c2
- Easy 연결: 1→c1, c3, c4 · 2→c6
- Int2 연결: 1→c1, c3 · 2→c4 · 3→c2, c6

## s2 — Water fetched
- 배경: bg-02
- 등장: Akello walk [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: move Akello to [0.5, 0.7], pose walk
  - c3: pose water-bucket full
  - c4: pose water-bucket carried
  - c5: fx water splashing sound
- 문장 (Int1):
  1. "Akello walked ten minutes to the village borehole." — c1, k1
  2. "She lifted the heavy metal bucket with careful hands." — c2, c3
  3. "Cool clear water splashed as she carried it home." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3, c5
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5

## s3 — Stirring lesson
- 배경: bg-01
- 등장: Apio stir [0.3, 0.6]; Akello idle [0.6, 0.65]
- 카메라: k1 zoom-in wooden-spoon 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Apio stir
  - c4: pose wooden-spoon held-by-akello
  - c5: pose Akello stir
  - c6: fx bubbling sound
- 문장 (Int1):
  1. "Apio poured white maize flour into the boiling water." — c1
  2. "She handed Akello a smooth wooden spoon very gently." — c4
  3. "The thick mixture bubbled slowly under their steady hands." — c5, c6, k1
- Starter 연결: 1→c1 · 2→c5
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c4 · 3→c5, c6, k1

## s4 — Near burn
- 배경: bg-01
- 등장: Akello pull-back [0.5, 0.6]; Apio warn [0.3, 0.55]; hot-pot hot [0.4, 0.5]
- 카메라: k1 focus hot-pot 1.2x 1200ms
- 연출:
  - c1: pose Akello pull-back
  - c2: pose Apio warn
  - c3: pose hot-pot hot
  - c4: fx steam hissing sound
- 문장 (Int1):
  1. "Her hand went too near the hot pot." — c1, c3, k1
  2. "She pulled it back very quickly." — c1
  3. "The fire was very hot." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c1 · 3→c2, c4
- Int2 연결: 1→c1, c3, k1 · 2→c1 · 3→c2, c3, c4

## s5 — Careful stirring
- 배경: bg-01
- 등장: Apio demonstrate [0.3, 0.6]; Akello stir [0.55, 0.6]; posho smooth [0.4, 0.5]
- 연출:
  - c1: pose Apio demonstrate
  - c2: pose Akello stir
  - c4: pose posho smooth
  - c5: pose Akello smile
- 문장 (Int1):
  1. "Apio demonstrated a slow careful stirring technique with patience." — c1
  2. "Akello copied the motion and stirred slowly and carefully." — c2, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c5

## s6 — Family meal
- 배경: bg-01
- 등장: Akello eat [0.3, 0.7]; Apio eat [0.5, 0.7]; Jajja eat [0.7, 0.7]; posho served [0.5, 0.55]
- 카메라: k1 zoom-out posho 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello eat
  - c2: pose Apio eat
  - c3: pose Jajja nod
  - c4: pose posho served
  - c5: fx cheerful family sound
- 문장 (Int1):
  1. "The whole family gathered around the steaming posho bowl." — c1, c3, c4
  2. "Everyone enjoyed the warm meal together very happily." — c1, c2, c5
- Starter 연결: 1→c1, c4 · 2→c5
- Easy 연결: 1→c1, c2, c4 · 2→c3, c5
- Int2 연결: 1→c1, c3, k1 · 2→c1, c2, c5 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Akello learn to cook with Mama?' · 선택지: Posho, Bread, Soup · 정답: Posho · 힌트: They stir maize flour in boiling water.
- i2: tap, after s3 — 'Tap the wooden spoon to see Akello stir.' · 대상: wooden-spoon · 반응: stirring react
- i3: tap, after s5 — 'Tap Akello to see her smile.' · 대상: Akello · 반응: smile react
- i4: quiz, after s6 — 'What did Jajja say about little hands?' · 선택지: They are strong, They can help a lot, They are quick · 정답: They can help a lot · 힌트: Listen to the last sentence.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s1 불 타는 소리, s2 물 튀는 소리, s3 보글거리는 소리, s4 김 나는 소리, s6 가족 화기애애한 소리

## 일러스트 명세
- 배경 (2장): bg-01 kitchen with cooking fire and pots; bg-02 village borehole on dusty path
- 인물 포즈: Akello idle, walk, stir, pull-back, smile, eat; Apio idle, light-fire, stir, demonstrate, warn, eat; Jajja nod, eat
- 핵심 사물: cooking-fire lit; water-bucket full; water-bucket carried; wooden-spoon held-by-apio; wooden-spoon held-by-akello; posho smooth; posho served; hot-pot hot
- 총 파일 수: 24개 (상한 24개)