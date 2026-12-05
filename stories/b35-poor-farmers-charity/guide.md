# poor-farmers-charity — The Poor Farmer's Charity — 연출 가이드

*교훈: Even the poor can give. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- farmer — 외형: patched clothes, worn coat · 포즈: idle, work, carry, give, smile, wipe-hands
- traveller — 외형: dusty coat · 포즈: idle, walk, surprised, ask, smile, give

## 사물 시트
- charity-box — 상태: empty → receiving → full
- coin — 상태: in-pocket → dropped → in-box
- field — 상태: dry-stony → growing → flourishing

## s1 — The farmer works
- 배경: bg-01
- 등장: farmer work [0.5, 0.7]
- 카메라: k1 zoom-in farmer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter farmer from left, pose work
  - c2: pose farmer work
  - c3: fx digging sound
- 문장 (Int1):
  1. "Long ago, a poor farmer worked hard in his little field." — c1, k1
  2. "He grew carrots, onions and beans with great care." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s2 — The farmer sells vegetables
- 배경: bg-02
- 등장: farmer carry [0.3, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter farmer from left, pose carry
  - c2: move farmer to [0.6, 0.7], pose idle
  - c3: fx selling sound
- 문장 (Int1):
  1. "Every day he carried his vegetables to the town." — c1, k1
  2. "He sold them for only a few coins." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s3 — The farmer gives to charity
- 배경: bg-02
- 등장: farmer give [0.4, 0.7]; charity-box empty [0.6, 0.6]; coin in-pocket [0.4, 0.65]
- 카메라: k1 focus charity-box 1.2x 1200ms
- 연출:
  - c1: pose farmer give
  - c2: pose coin dropped
  - c3: pose charity-box receiving
  - c4: fx coin drop sound
- 문장 (Int1):
  1. "Near the market stood a charity box." — k1
  2. "Every day the farmer put one coin inside it." — c1, c2, c3
  3. "'One coin can help someone,' he said." — c1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→k1 · 2→c1, c2, c3 · 3→c1

## s4 — Traveller arrives
- 배경: bg-02
- 등장: traveller walk [0.2, 0.7]; farmer give [0.5, 0.7]; charity-box receiving [0.7, 0.6]
- 카메라: k1 zoom-in traveller 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter traveller from right, pose walk
  - c2: move traveller to [0.5, 0.7], pose surprised
  - c3: pose traveller ask
- 문장 (Int1):
  1. "One morning a traveller came to the town." — c1, k1
  2. "He was surprised to see the poor farmer giving." — c2
  3. "'You have so little,' he said." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Farmer explains
- 배경: bg-02
- 등장: farmer smile [0.4, 0.7]; traveller ask [0.6, 0.7]
- 카메라: k1 focus farmer 1.2x 1200ms
- 연출:
  - c1: pose farmer wipe-hands
  - c2: pose farmer smile
  - c3: pose traveller smile
- 문장 (Int1):
  1. "'My field is small, but my heart is big,' the farmer answered." — c1, c2, k1
  2. "'Sharing makes me happy, even when I am poor.'" — c2
  3. "The traveller smiled at his kind words." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c3

## s6 — Field flourishes
- 배경: bg-01
- 등장: farmer idle [0.4, 0.7]; traveller give [0.6, 0.7]; charity-box full [0.7, 0.6]; field flourishing [0.5, 0.5]
- 카메라: k1 zoom-out field 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose traveller give
  - c2: pose charity-box full
  - c3: pose field flourishing
  - c4: fx growing sound
- 문장 (Int1):
  1. "Then the traveller put a coin in the box too." — c1, c2
  2. "Soon the farmer's little field grew tall and green." — c3, k1
  3. "His carrots and beans were the best in the town." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the traveller give a coin too?' · 선택지: Yes, No · 정답: Yes · 힌트: The traveller was moved by the farmer's kindness.
- i2: tap, after s2 — 'Tap the farmer to see him work.' · 대상: farmer · 반응: work react
- i3: tap, after s6 — 'Tap the field to see it grow.' · 대상: field · 반응: flourishing react
- i4: quiz, after s5 — 'What did the farmer say makes him happy?' · 선택지: Sharing, Money, Rest · 정답: Sharing · 힌트: The farmer said sharing makes him happy even when poor.

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s1 digging sound, s3 coin drop sound, s6 growing sound

## 일러스트 명세
- 배경 (2장): bg-01 farmer's field; bg-02 town market with charity box
- 인물 포즈: farmer work, carry, give, smile, wipe-hands, idle; traveller walk, surprised, ask, smile, give, idle
- 핵심 사물: charity-box empty, receiving, full; coin in-pocket, dropped, in-box; field dry-stony, growing, flourishing
- 총 파일 수: 17개 (상한 24개)
