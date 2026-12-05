# hyenas-and-sage — The Hyenas and the Sage — 연출 가이드

*교훈: Wisdom drives away a fearsome foe. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hyenas — 외형: 무리 지어 다니는 점박이 하이에나들 · 포즈: idle, approach, growl, flee, terrified
- sage — 외형: 지팡이를 든 늙은 현자 · 포즈: idle, step-forward, tap-staff, roar, wise-smile
- villagers — 외형: 두려움에 떠는 마을 사람들 · 포즈: idle, whisper, cling, pray, cheer
- children — 외형: 엄마 품에 안긴 아이들 · 포즈: cling, sleep
- elders — 외형: 마을의 원로들 · 포즈: pray, praise

## 사물 시트
- fire — 상태: unlit → blazing → dying

## s1 — Hyenas approach
- 배경: bg-01
- 등장: hyenas approach [0.3, 0.5]; villagers idle [0.7, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter hyenas from left, pose approach
  - c2: pose hyenas growl
  - c3: react villagers whisper
- 문장 (Int1):
  1. "The hyenas approached the peaceful village at dusk." — c1
  2. "Villagers heard their loud howls and felt fear." — c2, c3
  3. "Night fell quickly over the quiet homes." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Villagers gather
- 배경: bg-02
- 등장: villagers whisper [0.5, 0.6]; children cling [0.4, 0.7]; elders pray [0.6, 0.6]
- 카메라: k1 zoom-in villagers 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter villagers from right, pose whisper
  - c2: pose children cling
  - c3: pose elders pray
- 문장 (Int1):
  1. "The villagers gathered near the fire and whispered." — c1
  2. "They felt afraid of the hyenas outside." — c1
  3. "Children clung to their mothers for comfort." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Sage steps forward
- 배경: bg-02
- 등장: sage step-forward [0.5, 0.5]; villagers idle [0.5, 0.7]
- 카메라: k1 focus sage 1.2x 1200ms
- 연출:
  - c1: enter sage from right, pose step-forward
  - c2: pose sage tap-staff
  - c3: react villagers whisper
- 문장 (Int1):
  1. "The sage stepped forward and offered a clever trick." — c1
  2. "He told them to listen to his plan." — c2
  3. "The people trusted the sage's ancient knowledge." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Sage lights fire and roars
- 배경: bg-02
- 등장: sage roar [0.5, 0.5]; fire blazing [0.5, 0.6]; hyenas terrified [0.2, 0.5]; villagers cheer [0.7, 0.5]
- 카메라: k1 zoom-in fire 1.0x → 1.4x 2000ms
- 연출:
  - c1: pose sage roar
  - c2: pose fire blazing
  - c3: react hyenas terrified
  - c4: emphasise fire blazing
- 문장 (Int1):
  1. "The sage lit a bright fire and roared loudly." — c1, c2
  2. "His roar sounded like a mighty lion." — c1, c3
  3. "Flames rose high and lit the dark sky." — c2, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4

## s5 — Hyenas flee
- 배경: bg-01
- 등장: hyenas flee [0.3, 0.5]; sage wise-smile [0.7, 0.5]; villagers cheer [0.5, 0.7]
- 카메라: k1 pan left 0.4
- 연출:
  - c1: pose hyenas flee
  - c2: move hyenas to [0.1, 0.5], pose flee
  - c3: react sage wise-smile
  - c4: pose fire dying
- 문장 (Int1):
  1. "The hyenas fled in fear and ran away." — c1
  2. "They never returned to the village again." — c2
  3. "Silence returned as the hyenas vanished completely." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s6 — Village celebrates
- 배경: bg-02
- 등장: villagers cheer [0.5, 0.6]; sage wise-smile [0.4, 0.5]; children sleep [0.6, 0.7]; elders praise [0.3, 0.5]
- 카메라: k1 zoom-out villagers 1.3x → 1.0x 2000ms
- 연출:
  - c1: react villagers cheer
  - c2: pose sage wise-smile
  - c3: pose children sleep
  - c4: fx lanterns glow
  - c5: emphasise elders praise
- 문장 (Int1):
  1. "The village celebrated safety and praised the sage." — c1, c5
  2. "Everyone felt safe because of his wisdom." — c2
  3. "Songs rose and laughter echoed through the night." — c1, c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c3, c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What clever trick will the sage use?' · 선택지: Make a loud noise, Build a wall, Give them food · 정답: Make a loud noise · 힌트: The sage has a staff and fire.
- i2: tap, after s4 — 'Tap the fire to see it blaze.' · 대상: fire · 반응: blazing react
- i3: tap, after s5 — 'Tap the hyenas to see them flee.' · 대상: hyenas · 반응: flee react
- i4: quiz, after s5 — 'Why did the hyenas run away?' · 선택지: They were hungry, They heard a lion, They saw the sage · 정답: They heard a lion · 힌트: The sage roared like a mighty lion.
- i5: tap, after s6 — 'Tap the villagers to hear them cheer.' · 대상: villagers · 반응: cheer react

## 오디오
- 내레이션: 영국식 영어, 차분하고 지혜로운 목소리
- 효과음: s1 하울링 소리, s4 불 타는 소리와 포효, s5 하이에나 도망치는 소리, s6 축제 음악

## 일러스트 명세
- 배경 (2장): bg-01 village outskirts at dusk; bg-02 village centre near fire
- 인물 포즈: hyenas idle, approach, growl, flee, terrified; sage idle, step-forward, tap-staff, roar, wise-smile; villagers idle, whisper, cling, pray, cheer; children cling, sleep; elders pray, praise
- 핵심 사물: fire unlit; fire blazing; fire dying
- 총 파일 수: 24개 (상한 24개)
