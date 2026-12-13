# lami-lizards-lunch — Lami Lizard's Lunch — 연출 가이드

*교훈: Be kind and share with a friend in need. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Lunch, lunch, lovely lunch!"이 나올 때마다 Lami가 도시락을 들고 냠냠 포즈(eat)로 통통, 글자 배지 fx "L l — lunch!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). L로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- lami — 외형: 작은 초록 도마뱀, 교복 · 포즈: idle, eat, share, laugh, cheer
- lila — 외형: 어린 표범 Lila, 교복 · 포즈: sad, eat, laugh, cheer

## 사물 시트
- lunchbox — 레몬·상추·렌틸콩이 든 도시락 · 상태: open
- leaf — 찾기 장면 그림: leaf · 상태: shown
- lamp — 찾기 장면 그림: lamp · 상태: shown
- ladder — 찾기 장면 그림: ladder · 상태: shown
- lorry — 찾기 장면 그림: lorry · 상태: shown

## s1 — Lami's lunch box
- 배경: bg-01
- 등장: lami idle [0.42, 0.78]; lunchbox open [0.62, 0.84]
- 카메라: k1 zoom-in lunchbox 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lami from left, pose idle
  - c2: emphasise lunchbox open
- 문장 (Int1):
  1. "Lami is a little green lizard at Leaf Lane School." — c1
  2. "Every day, she brings a lovely lunch in her lunch box." — c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — Lunchtime
- 배경: bg-02
- 등장: lami eat [0.36, 0.78]; lunchbox open [0.52, 0.84]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: fx Ring, ring!
  - c2: emphasise lunchbox open
  - c3: react lami eat
  - c4: fx L l — lunch!
- 문장 (Int1):
  1. "At last, the bell rings for lunch." — c1
  2. "Lunch, lunch, lovely lunch!" — c3, c4
  3. "Lami opens her lunch box." — c2, k1
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1 · 2→c3, c4, k1
- Int2 연결: 1→c1 · 2→c3, c4 · 3→c2, k1

## s3 — Lila's lunch is lost
- 배경: bg-02
- 등장: lami idle [0.3, 0.78]; lila sad [0.7, 0.78]
- 카메라: k1 zoom-in lila 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise lila sad
  - c2: fx Rumble, rumble!
- 문장 (Int1):
  1. "Then Lami sees her friend Lila Leopard." — c1
  2. "Lila looks in her bag, but her lunch is lost." — c1, k1
  3. "Her tummy rumbles loudly." — c2
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2

## s4 — Half for Lila
- 배경: bg-02
- 등장: lami share [0.4, 0.78]; lunchbox open [0.55, 0.84]; lila sad [0.72, 0.78]
- 카메라: k1 zoom-in lunchbox 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose lami share
  - c2: emphasise lunchbox open
  - c3: pose lila eat
  - c4: react lami eat
  - c5: fx L l — lunch!
- 문장 (Int1):
  1. "Lami looks at her lovely lunch." — c2
  2. "Then she gives half of it to Lila." — c1, c3, k1
  3. "Lunch, lunch, lovely lunch!" — c4, c5
- Starter 연결: 1→c1, c3, k1 · 2→c4, c5
- Easy 연결: 1→c2 · 2→c1, c3, k1 · 3→c4, c5
- Int2 연결: 1→c2 · 2→c1, c3, k1 · 3→c4, c5

## s5 — Lunch with a friend
- 배경: bg-02
- 등장: lami laugh [0.4, 0.78]; lila laugh [0.62, 0.78]
- 카메라: k1 zoom-out lami 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose lami laugh
  - c2: pose lila laugh
  - c3: fx Ha, ha!
  - c4: react lami eat
  - c5: fx L l — lunch!
- 문장 (Int1):
  1. "Lami and Lila eat together and laugh a lot." — c1, c2, c3
  2. "Lila gives Lami a lemon sweet." — c2
  3. "Lunch, lunch, lovely lunch!" — c4, c5, k1
- Starter 연결: 1→c1, c2, c3 · 2→c4, c5, k1
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5, k1
- Int2 연결: 1→c1, c2, c3 · 2→c2 · 3→c1, k1 · 4→c4, c5

## s6 — Find the l things
- 배경: bg-03
- 등장: leaf shown [0.18, 0.82]; lamp shown [0.36, 0.62]; ladder shown [0.55, 0.82]; lorry shown [0.72, 0.62]; lami idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise leaf shown
  - c2: emphasise lamp shown
  - c3: emphasise ladder shown
  - c4: emphasise lorry shown
  - c5: react lami idle
  - c6: fx Find the l things!
- 문장 (Int1):
  1. "Look around and find things that begin with l." — c5, c6
  2. "There is a leaf, a lamp, a log and a ladder." — c1, c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1
- Int2 연결: 1→c5, c6 · 2→c1, c2, k1

## s7 — Ll Cheer
- 배경: bg-02
- 등장: lami cheer [0.4, 0.78]; lila cheer [0.68, 0.78]; leaf shown [0.12, 0.2]; lamp shown [0.5, 0.2]; ladder shown [0.88, 0.2]
- 카메라: k1 zoom-out lami 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx L l!
  - c2: pose lami cheer
  - c3: emphasise leaf shown
  - c4: emphasise lamp shown
  - c5: emphasise ladder shown
  - c6: react lila cheer
- 문장 (Int1):
  1. "L is for Lami, the little lizard." — c1, c2
  2. "L is for lunch and lemon." — c1
  3. "L is for Lila the leopard." — c1
  4. "Clap for L and l!" — c6, k1
- Starter 연결: 1→c1, c2 · 2→c6, k1
- Easy 연결: 1→c1, c2 · 2→c1 · 3→c6, k1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c1 · 4→c1, c3, c4 · 5→c6, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the lunch box.' · 대상: lunchbox · 반응: open react
- i2: predict, after s3 — 'What will Lami do?' · 선택지: Share her lunch / Eat it all · 정답: Share her lunch · 힌트: Lila is hungry.
- i3: tap, after s6 — 'Tap the leaf.' · 대상: leaf · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with l?' · 선택지: lunch / pig / sun · 정답: lunch · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Lunch, lunch, lovely lunch!"은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- L로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 종소리, s3 꼬르륵, s5 웃음, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (3장): bg-01 Leaf Lane School 교실; bg-02 학교 마당 큰 나무 아래 통나무 의자; bg-03 l로 시작하는 물건이 가득한 학교 마당
- 인물 포즈: lami idle, eat, share, laugh, cheer; lila sad, eat, laugh, cheer
- 핵심 사물: lunchbox open; leaf shown; lamp shown; ladder shown; lorry shown
- s6 찾기 장면: leaf, lamp, ladder, lorry — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 17개 (상한 24개)
