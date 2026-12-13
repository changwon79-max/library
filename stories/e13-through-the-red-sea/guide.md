# through-the-red-sea — Through the Red Sea — 연출 가이드

*교훈: God makes a way when there is no way. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- moses — 외형: 지팡이를 든 지도자 남자 · 포즈: idle, walk, speak, raise-staff
- crowd — 외형: 짐을 든 이스라엘 백성 무리 · 포즈: idle, walk, afraid, sing
- soldiers — 외형: 애굽 병사 무리 · 포즈: march, idle

## 사물 시트
- sea — 상태: deep → parted
- staff — 상태: held → raised
- cloud — 상태: guide

## s1 — Leaving Egypt
- 배경: bg-01
- 등장: moses walk [0.35, 0.75]; crowd walk [0.6, 0.8]; cloud guide [0.5, 0.25]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter moses from left, pose walk
  - c2: enter crowd from left, pose walk
  - c3: idle cloud guide
- 문장 (Int1):
  1. "At last, God's people were free from Egypt." — c1, c2
  2. "They walked happily towards the wide Red Sea." — c2, k1
  3. "God himself was leading them on their journey." — c3
- Starter 연결: 1→c1, c2 · 2→c2, k1
- Easy 연결: 1→c1, c2 · 2→c2, k1
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3, k1

## s2 — Pharaoh chases them
- 배경: bg-02
- 등장: crowd afraid [0.4, 0.75]; soldiers march [0.8, 0.7]; sea deep [0.15, 0.65]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter soldiers from right, pose march
  - c2: pose crowd afraid
  - c3: emphasise sea deep
- 문장 (Int1):
  1. "But Pharaoh changed his mind and sent his soldiers." — c1
  2. "Chariots rushed after God's people across the desert." — c1, k1
  3. "The sea was in front, and there was no escape." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s3 — Stand firm
- 배경: bg-02
- 등장: moses speak [0.45, 0.75]; crowd afraid [0.65, 0.8]
- 카메라: k1 zoom-in moses 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose crowd afraid
  - c2: pose moses speak
  - c3: emphasise moses speak
- 문장 (Int1):
  1. "The people cried, 'Moses, we are trapped here!'" — c1
  2. "Moses answered, 'Do not be afraid, my friends.'" — c2, k1
  3. "'Stand firm, and see how God will rescue us.'" — c3
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s4 — The sea divides
- 배경: bg-02
- 등장: moses raise-staff [0.4, 0.75]; sea parted [0.7, 0.65]; staff raised [0.48, 0.55]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose moses raise-staff
  - c2: emphasise sea parted
  - c3: fx strong wind blows all night
- 문장 (Int1):
  1. "God told Moses to stretch out his staff." — c1, k1
  2. "A strong wind blew over the sea all night." — c3
  3. "The water divided, and dry ground appeared below." — c2
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c2

## s5 — Crossing on dry ground
- 배경: bg-03
- 등장: crowd walk [0.4, 0.78]; sea parted [0.8, 0.6]; moses idle [0.2, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move crowd to [0.7, 0.78], pose walk
  - c2: idle sea parted
  - c3: idle moses idle
- 문장 (Int1):
  1. "God's people walked through the sea on dry ground." — c1, k1
  2. "Walls of water stood tall on both sides." — c2
  3. "Even the children and animals crossed safely over." — c1, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2

## s6 — Songs of joy
- 배경: bg-04
- 등장: crowd sing [0.5, 0.78]; moses speak [0.3, 0.75]; sea deep [0.85, 0.65]; staff held [0.12, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: emphasise sea deep
  - c2: pose crowd sing
  - c3: fx joyful singing and tambourines
  - c4: enter staff from fade
- 문장 (Int1):
  1. "When everyone was safe, the water returned again." — c1
  2. "Pharaoh's army could not follow God's people any more." — c1, k1
  3. "Then Moses and the people sang songs to God." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, c4 · 2→c1, k1 · 3→c2, c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'How will God rescue his people?' · 선택지: Open a path through the sea / Send a big boat · 정답: Open a path through the sea · 힌트: God can do amazing things.
- i2: tap, after s4 — 'Tap the sea.' · 대상: sea · 반응: parted react
- i3: tap, after s6 — 'Tap the singing people.' · 대상: crowd · 반응: sing react
- i4: quiz, after s6 — 'What did Moses stretch over the sea?' · 선택지: His staff / His coat · 정답: His staff · 힌트: Moses lifted it high.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 강한 바람 소리, s6 기쁜 노래와 소고 소리

## 일러스트 명세
- 배경 (4장): bg-01 사막 길 빈 풍경; bg-02 바다와 사막이 만나는 해변; bg-03 물 벽 사이의 마른 길; bg-04 해 뜨는 건너편 해변
- 인물 포즈: moses idle, walk, speak, raise-staff; crowd idle, walk, afraid, sing; soldiers march, idle
- 핵심 사물: sea deep; sea parted; staff held; staff raised; cloud guide
- 총 파일 수: 19개 (상한 24개)
