# ten-commandments — The Ten Commandments — 연출 가이드

*교훈: God's rules show us how to love. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- moses — 외형: 지팡이를 든 지도자 남자 · 포즈: idle, walk, listen, carry
- crowd — 외형: 산 아래 모인 이스라엘 백성 무리 · 포즈: idle, listen, cheer

## 사물 시트
- mountain — 상태: smoky
- cloud — 상태: thick
- tablets — 상태: written

## s1 — Camped by the mountain
- 배경: bg-01
- 등장: moses walk [0.45, 0.75]; crowd idle [0.65, 0.8]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: enter crowd from left, pose idle
  - c2: move moses to [0.6, 0.6], pose walk
  - c3: fx gentle desert wind
- 문장 (Int1):
  1. "God's people camped at the foot of Mount Sinai." — c1
  2. "God had rescued them, and now he would teach them." — c1, c3
  3. "He called Moses to climb up the mountain." — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c3 · 3→c2, k1

## s2 — Thunder and cloud
- 배경: bg-01
- 등장: mountain smoky [0.5, 0.45]; cloud thick [0.5, 0.25]; crowd listen [0.5, 0.82]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: emphasise mountain smoky
  - c2: enter cloud from top
  - c3: pose crowd listen
  - c4: fx soft thunder rumble
- 문장 (Int1):
  1. "Thunder rumbled, and lightning flashed over the mountain top." — c1, c4
  2. "A thick cloud covered the mountain like a blanket." — c2, k1
  3. "God spoke to his people, and everyone listened." — c3
- Starter 연결: 1→c1, c4, k1 · 2→c3
- Easy 연결: 1→c1, c2, c4 · 2→c3, k1
- Int2 연결: 1→c1, c4 · 2→c2, k1 · 3→c3

## s3 — Love God most
- 배경: bg-02
- 등장: moses listen [0.45, 0.75]; cloud thick [0.65, 0.35]
- 카메라: k1 zoom-in cloud 1.0x → 1.3x 1500ms
- 연출:
  - c1: idle moses listen
  - c2: emphasise cloud thick
  - c3: fx warm light in the cloud
- 문장 (Int1):
  1. "God said, 'I am the Lord your God.'" — c1, c2
  2. "'Love me most, and do not worship idols.'" — c2
  3. "'Use my name with respect, and rest each week.'" — c2, c3
- Starter 연결: 1→c2 · 2→c2, c3
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c2, c3

## s4 — Love other people
- 배경: bg-02
- 등장: moses listen [0.45, 0.75]; cloud thick [0.65, 0.35]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: idle moses listen
  - c2: emphasise cloud thick
  - c3: react moses listen
- 문장 (Int1):
  1. "'Honour your father and mother,' God said." — c2, k1
  2. "'Do not kill, steal, or tell lies.'" — c2
  3. "'Be faithful, and do not want others' things.'" — c2, c3
- Starter 연결: 1→c2, k1 · 2→c2
- Easy 연결: 1→c2, k1 · 2→c2
- Int2 연결: 1→c2, k1 · 2→c2 · 3→c2, c3

## s5 — The stone tablets
- 배경: bg-02
- 등장: moses carry [0.5, 0.75]; tablets written [0.58, 0.6]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: enter tablets from fade
  - c2: pose moses carry
  - c3: move moses to [0.35, 0.75], pose carry
- 문장 (Int1):
  1. "Then God gave Moses two flat stone tablets." — c1, c2
  2. "God's own finger had written the rules there." — c1
  3. "Moses carried them carefully down the mountain path." — c3, k1
- Starter 연결: 1→c1, c2 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c3, k1

## s6 — We will obey
- 배경: bg-01
- 등장: crowd cheer [0.55, 0.8]; moses idle [0.35, 0.75]; tablets written [0.42, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose crowd cheer
  - c2: idle moses idle
  - c3: emphasise tablets written
- 문장 (Int1):
  1. "The people promised, 'We will do everything God says.'" — c1
  2. "They knew God's rules were good for them." — c2, k1
  3. "God's rules teach us to love God and people." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will God give his people?' · 선택지: Good rules to live by / A big treasure chest · 정답: Good rules to live by · 힌트: God wants to teach his people.
- i2: tap, after s5 — 'Tap the stone tablets.' · 대상: tablets · 반응: written react
- i3: tap, after s6 — 'Tap the happy people.' · 대상: crowd · 반응: cheer react
- i4: quiz, after s6 — 'How many tablets did God give Moses?' · 선택지: Two / Ten · 정답: Two · 힌트: Moses carried them down the mountain.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 부드러운 천둥 소리, s6 백성의 기쁜 목소리

## 일러스트 명세
- 배경 (2장): bg-01 산 아래 빈 캠프 자리; bg-02 구름 덮인 산꼭대기 빈 장소
- 인물 포즈: moses idle, walk, listen, carry; crowd idle, listen, cheer
- 핵심 사물: mountain smoky; cloud thick; tablets written
- 총 파일 수: 12개 (상한 24개)
