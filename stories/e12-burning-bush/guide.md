# burning-bush — Moses and the Burning Bush — 연출 가이드

*교훈: God hears his people and sends help. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- moses — 외형: 갈색 옷을 입은 목자 남자 · 포즈: idle, walk, listen, kneel
- sheep — 외형: 작은 흰 양들 · 포즈: graze, idle

## 사물 시트
- bush — 상태: green → burning
- sandals — 상태: worn → removed

## s1 — Moses in the desert
- 배경: bg-01
- 등장: moses walk [0.4, 0.75]; sheep graze [0.65, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter moses from left, pose walk
  - c2: idle sheep graze
  - c3: fx soft wind and sheep bells
- 문장 (Int1):
  1. "Moses lived in the desert and cared for sheep." — c1
  2. "One day he led the flock near God's mountain." — c1, k1
  3. "Everything was quiet under the hot desert sun." — c2, c3
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s2 — The burning bush
- 배경: bg-02
- 등장: moses idle [0.35, 0.75]; bush burning [0.65, 0.7]
- 카메라: k1 zoom-in bush 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter bush from fade
  - c2: emphasise bush burning
  - c3: pose moses listen
- 문장 (Int1):
  1. "Then Moses saw a bush that was on fire." — c1, c2
  2. "The flames were bright, but the bush stayed green." — c2
  3. "Moses said, 'I must go and see this.'" — c3, k1
- Starter 연결: 1→c1, c2 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3, k1

## s3 — Holy ground
- 배경: bg-02
- 등장: moses kneel [0.4, 0.75]; bush burning [0.65, 0.7]; sandals removed [0.45, 0.85]
- 카메라: k1 zoom-out moses 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise bush burning
  - c2: pose moses listen
  - c3: pose moses kneel
  - c4: enter sandals from fade
- 문장 (Int1):
  1. "God called to him from the bush, 'Moses, Moses!'" — c1, c2
  2. "Moses answered, 'Here I am, Lord.'" — c2
  3. "God said, 'Take off your sandals. This ground is holy.'" — c3, c4, k1
- Starter 연결: 1→c1, c2 · 2→c3, c4, k1
- Easy 연결: 1→c1, c2 · 2→c3, c4, k1
- Int2 연결: 1→c1 · 2→c1, c2 · 3→c3, c4, k1

## s4 — God sends Moses
- 배경: bg-02
- 등장: moses listen [0.4, 0.75]; bush burning [0.65, 0.7]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: emphasise bush burning
  - c2: idle moses listen
  - c3: fx gentle warm light grows
- 문장 (Int1):
  1. "God said, 'I have seen my people suffering in Egypt.'" — c1, c2, k1
  2. "'I have heard their cries, and I will rescue them.'" — c1, c3
  3. "'Now I am sending you to Pharaoh, Moses.'" — c2
- Starter 연결: 1→c1, c2, k1 · 2→c2
- Easy 연결: 1→c1, c2, k1 · 2→c2
- Int2 연결: 1→c1, c2, k1 · 2→c1, c3 · 3→c2

## s5 — Moses is afraid
- 배경: bg-02
- 등장: moses idle [0.4, 0.75]; bush burning [0.65, 0.7]
- 카메라: k1 zoom-in moses 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose moses idle
  - c2: emphasise bush burning
  - c3: react moses listen
- 문장 (Int1):
  1. "Moses felt afraid and asked, 'Who am I, Lord?'" — c1, k1
  2. "He did not feel strong or brave enough." — c1
  3. "God promised, 'I will be with you, Moses.'" — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s6 — Moses sets out
- 배경: bg-03
- 등장: moses walk [0.4, 0.75]; sheep idle [0.7, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move moses to [0.75, 0.75], pose walk
  - c2: idle sheep idle
  - c3: fx morning birds sing softly
- 문장 (Int1):
  1. "Moses trusted God, even though he felt afraid." — c1
  2. "He knew God had heard his people's cries." — c3
  3. "So Moses went to Egypt to help them." — c1, k1
- Starter 연결: 1→c1 · 2→c1, k1
- Easy 연결: 1→c1 · 2→c1, k1
- Int2 연결: 1→c1 · 2→c3 · 3→c1, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the burning bush.' · 대상: bush · 반응: burning react
- i2: predict, after s3 — 'What will God ask Moses to do?' · 선택지: Help his people in Egypt / Build a tall tower · 정답: Help his people in Egypt · 힌트: God heard his people crying.
- i3: tap, after s5 — 'Tap Moses.' · 대상: moses · 반응: listen react
- i4: quiz, after s6 — 'Why did Moses take off his sandals?' · 선택지: The ground was holy / His feet were hot · 정답: The ground was holy · 힌트: Remember God's words at the bush.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 부드러운 불꽃 소리, s6 아침 새소리

## 일러스트 명세
- 배경 (3장): bg-01 사막과 산이 있는 빈 풍경; bg-02 바위 많은 산기슭 빈 장소; bg-03 아침 하늘 아래 사막 길
- 인물 포즈: moses idle, walk, listen, kneel; sheep graze, idle
- 핵심 사물: bush green; bush burning; sandals worn; sandals removed
- 총 파일 수: 13개 (상한 24개)
