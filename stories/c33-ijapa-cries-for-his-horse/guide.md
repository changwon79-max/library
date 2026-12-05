# ijapa-cries-for-his-horse — Ijapa Cries for His Horse — 연출 가이드

*교훈: Treat what you have with care. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Ijapa — 외형: 등껍질을 가진 거북이 · 포즈: idle, proud, sad, search, cry
- horse — 외형: 반짝이는 털을 가진 말 · 포즈: idle, shiny, hungry, sad, walk, trot

## 사물 시트
- 없음

## s1 — The proud show
- 배경: bg-01
- 등장: Ijapa idle [0.2, 0.6]; horse shiny [0.7, 0.6]
- 카메라: k1 zoom-in horse 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Ijapa from left, pose idle
  - c2: enter horse from right, pose shiny
  - c3: pose Ijapa proud
- 문장 (Int1):
  1. "Ijapa the tortoise had a fine horse with a shiny coat." — c1, c2, k1
  2. "'Look at my beautiful horse!' he said proudly in the village." — c3
  3. "Everyone came to see it." — c3
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3

## s2 — Neglect
- 배경: bg-02
- 등장: Ijapa idle [0.3, 0.6]; horse hungry [0.7, 0.6]
- 카메라: k1 zoom-in horse 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Ijapa idle
  - c2: pose horse hungry
  - c3: pose horse sad
  - c4: emphasise horse sad
- 문장 (Int1):
  1. "But Ijapa did not feed his horse or brush its coat." — c1, c2
  2. "The horse grew hungry, dirty and sad." — c2, c3
  3. "'Feed me, please,' it whispered, but Ijapa did not hear." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c2, c3
- Int2 연결: 1→c1, c2 · 2→c2, c3 · 3→c4

## s3 — Horse leaves
- 배경: bg-03
- 등장: horse walk [0.2, 0.5]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter horse from left, pose walk
  - c2: move horse to [0.8, 0.5], pose trot
  - c3: exit horse to right
- 문장 (Int1):
  1. "One night the hungry horse walked away to find grass and water." — c1, k1
  2. "It trotted far into the bush and did not come back." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2, c3

## s4 — Empty stable
- 배경: bg-02
- 등장: Ijapa search [0.5, 0.6]
- 카메라: k1 zoom-in Ijapa 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Ijapa from left, pose search
  - c2: pose Ijapa sad
  - c3: emphasise Ijapa sad
- 문장 (Int1):
  1. "In the morning Ijapa found the stable empty." — c1, k1
  2. "'My horse is gone!' he cried." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3

## s5 — Search
- 배경: bg-03
- 등장: Ijapa search [0.3, 0.5]
- 카메라: k1 pan right 0.5
- 연출:
  - c1: move Ijapa to [0.3, 0.5], pose search
  - c2: move Ijapa to [0.7, 0.5], pose search
  - c3: pose Ijapa cry
- 문장 (Int1):
  1. "Ijapa searched the village and then the hot bush." — c1, c2, k1
  2. "'Horse, where are you?' he called all day." — c3
- Starter 연결: 1→c3 · 2→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c3
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c3

## s6 — Weeping and lesson
- 배경: bg-02
- 등장: Ijapa cry [0.5, 0.6]
- 카메라: k1 zoom-in Ijapa 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Ijapa from left, pose cry
  - c2: pose Ijapa sad
  - c3: fx gentle wind sound
- 문장 (Int1):
  1. "Ijapa sat under a tree and cried for his lost horse." — c1, k1
  2. "From that day he promised to treat what he had with care." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2 · 4→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the horse come back to Ijapa?' · 선택지: Yes, No · 정답: No · 힌트: The horse decided never to return.
- i2: tap, after s1 — 'Tap the horse to see its shiny coat.' · 대상: horse · 반응: shiny react
- i3: tap, after s6 — 'Tap Ijapa to see him reflect.' · 대상: Ijapa · 반응: sad react
- i4: quiz, after s6 — 'What did Ijapa promise to do?' · 선택지: Show off more, Treat things with care, Buy a new horse · 정답: Treat things with care · 힌트: The last sentence tells us.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 이야기하는 목소리
- 효과음: s3 말발굽 소리, s6 조용한 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 village square; bg-02 stable yard; bg-03 dusty path
- 인물 포즈: Ijapa idle, proud, sad, search, cry; horse idle, shiny, hungry, sad, walk, trot
- 핵심 사물: 없음
- 총 파일 수: 14개 (상한 24개)
