# anansi-and-magic-spoon — Anansi and the Magic Spoon — 연출 가이드

*교훈: Blessing comes to a giving heart. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Anansi — 외형: 거미 모양의 작은 몸과 여덟 다리 · 포즈: idle, watch, creep, snatch, run, stir, beg, carry, sorry, share
- Mmoatia — 외형: 빛나는 날개를 가진 작은 요정 · 포즈: idle, hold-spoon, smile, eat
- villagers — 외형: 숲가에 모인 마을 사람들 · 포즈: watch

## 사물 시트
- magic-spoon — 상태: glowing → still → working
- pot — 상태: empty → filled

## s1 — Fairy shows spoon
- 배경: bg-01
- 등장: Mmoatia hold-spoon [0.5, 0.6]; villagers watch [0.3, 0.7]
- 카메라: k1 zoom-in magic-spoon 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Mmoatia from left, pose hold-spoon
  - c2: enter villagers from right, pose watch
  - c3: emphasise magic-spoon glowing
- 문장 (Int1):
  1. "Mmoatia the fairy held a bright spoon." — c1
  2. "She said 'This spoon fills any pot with food'." — c1, k1
  3. "The spoon glowed with a soft golden light." — c3, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1 · 3→c3, k1

## s2 — Anansi watches
- 배경: bg-01
- 등장: Anansi watch [0.2, 0.65]; Mmoatia hold-spoon [0.6, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Anansi from left, pose watch
  - c2: pose Anansi creep
  - c3: emphasise magic-spoon glowing
- 문장 (Int1):
  1. "Anansi watched from a hidden bush." — c1, k1
  2. "He whispered 'I must have that spoon'." — c2
  3. "His eyes shone with greedy desire." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s3 — Night theft
- 배경: bg-01
- 등장: Anansi snatch [0.5, 0.6]; magic-spoon still [0.5, 0.55]
- 카메라: k1 zoom-in Anansi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from left, pose creep
  - c2: pose Anansi snatch
  - c3: move Anansi to [0.8, 0.6], pose run
  - c4: pose magic-spoon still
- 문장 (Int1):
  1. "At night Anansi crept into the clearing." — c1
  2. "He snatched the spoon and ran away." — c2, c3, k1
  3. "The moon watched his silent theft." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — Spoon fails
- 배경: bg-02
- 등장: Anansi stir [0.5, 0.6]; pot empty [0.5, 0.55]; magic-spoon still [0.5, 0.5]
- 연출:
  - c1: enter Anansi from left, pose stir
  - c2: pose magic-spoon still
  - c3: pose Anansi beg
- 문장 (Int1):
  1. "Anansi tried to cook but the spoon stayed still." — c1, c2
  2. "The spoon would not move for a greedy heart." — c2
  3. "No food appeared no matter how he stirred." — c1, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c1, c3

## s5 — Repeated failure
- 배경: bg-02
- 등장: Anansi beg [0.5, 0.6]; pot empty [0.5, 0.55]; magic-spoon still [0.5, 0.5]
- 연출:
  - c1: pose Anansi beg
  - c2: emphasise magic-spoon still
  - c3: idle pot empty
- 문장 (Int1):
  1. "Anansi tried again and again, but the pot stayed empty." — c1, c3
  2. "'Why will you not work?' he asked the quiet spoon." — c1, c2
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c3 · 2→c1, c2
- Int2 연결: 1→c1, c3 · 2→c1, c2 · 3→c2

## s6 — Forgiveness and feast
- 배경: bg-01
- 등장: Anansi sorry [0.3, 0.6]; Mmoatia smile [0.7, 0.6]; magic-spoon working [0.5, 0.55]; pot filled [0.5, 0.5]; villagers watch [0.5, 0.7]
- 카메라: k1 zoom-out magic-spoon 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter Anansi from left, pose sorry
  - c2: enter Mmoatia from right, pose smile
  - c3: pose magic-spoon working
  - c4: pose pot filled
  - c5: pose Anansi share
  - c6: react villagers watch
- 문장 (Int1):
  1. "Sad Anansi carried the spoon back to Mmoatia." — c1
  2. "'I am sorry I stole it,' he whispered." — c1
  3. "Mmoatia smiled and they ate the feast together, feeling happy." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c3, c4, c5
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3, c4 · 4→c5, c6, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the spoon work for Anansi?' · 선택지: Yes, No · 정답: No · 힌트: The spoon needs a giving heart.
- i2: tap, after s1 — 'Tap the spoon to see it glow.' · 대상: magic-spoon · 반응: glowing react
- i3: tap, after s6 — 'Tap the pot to see it fill.' · 대상: pot · 반응: filled react
- i4: quiz, after s5 — 'Why did the spoon not work for Anansi?' · 선택지: It was broken, He was greedy, It was night · 정답: He was greedy · 힌트: The spoon needs a giving heart.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 신비로운 목소리
- 효과음: s1 마법 빛 소리, s3 밤 바람 소리, s6 환호 소리

## 일러스트 명세
- 배경 (2장): bg-01 forest clearing; bg-02 Anansi kitchen
- 인물 포즈: Anansi idle, watch, creep, snatch, run, stir, beg, carry, sorry, share; Mmoatia idle, hold-spoon, smile, eat; villagers watch
- 핵심 사물: magic-spoon glowing; magic-spoon still; magic-spoon working; pot empty; pot filled
- 총 파일 수: 22개 (상한 24개)
