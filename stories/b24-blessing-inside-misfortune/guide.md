# blessing-inside-misfortune — A Blessing Inside Misfortune — 연출 가이드

*교훈: Inside every misfortune there may be a blessing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 가난한 아버지, 수염이 있는 중년 남성 · 포즈: calm, smile, hold-hand, wait
- son — 외형: 젊은 아들 · 포즈: idle, ride, fall, hurt, safe
- neighbour — 외형: 이웃 마을 사람 · 포즈: shake-head, cry-joy, sigh, whisper, understand
- wild horses — 외형: 세 마리의 야생말 · 포즈: run, lead
- soldiers — 외형: 전쟁에 징집하러 온 병사들 · 포즈: march, take

## 사물 시트
- horse — 상태: present → returned
- gate — 상태: open
- leg — 상태: broken

## s1 — The horse and family
- 배경: bg-01
- 등장: man calm [0.3, 0.7]; son idle [0.5, 0.7]; horse present [0.7, 0.7]
- 카메라: k1 zoom-in horse 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter man from left
  - c2: enter son from right, pose idle
  - c3: enter horse from fade, pose present
  - c4: pose man calm
  - c5: pose son idle
- 문장 (Int1):
  1. "A poor man and his son lived with one beloved horse." — c1, c2, c3
  2. "They loved the horse more than anything." — c4, c5
  3. "The horse helped them every day." — c3, k1
- Starter 연결: 1→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c3, k1

## s2 — The horse runs away
- 배경: bg-01
- 등장: man calm [0.3, 0.7]; neighbour shake-head [0.7, 0.7]; gate open [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose gate open
  - c2: exit horse to right
  - c3: react neighbour shake-head
  - c4: pose man calm
- 문장 (Int1):
  1. "One day the horse ran away." — c1, c2
  2. "The neighbour shook his head and said, 'What bad luck!'" — c3, k1
  3. "The man did not worry." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1 · 3→c4
- Int2 연결: 1→c1, c2 · 2→c3, k1 · 3→c4

## s3 — The horse returns with wild horses
- 배경: bg-01
- 등장: man smile [0.3, 0.7]; horse returned [0.5, 0.7]; wild horses lead [0.7, 0.7]; neighbour cry-joy [0.8, 0.7]
- 카메라: k1 zoom-in wild horses 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter horse from right, pose returned
  - c2: enter wild horses from right, pose lead
  - c3: react neighbour cry-joy
  - c4: pose man smile
- 문장 (Int1):
  1. "The horse came back with three wild horses." — c1, c2, k1
  2. "The neighbour cried, 'What good luck!'" — c3
  3. "The man only smiled." — c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3 · 3→c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s4 — The son falls and breaks his leg
- 배경: bg-01
- 등장: son fall [0.5, 0.6]; wild horses run [0.7, 0.6]; neighbour sigh [0.3, 0.7]; man hold-hand [0.4, 0.7]
- 카메라: k1 focus son 1.2x 1200ms
- 연출:
  - c1: pose son ride
  - c2: pose son fall
  - c3: pose leg broken
  - c4: react neighbour sigh
  - c5: pose man hold-hand
- 문장 (Int1):
  1. "The son tried to ride a wild horse." — c1, k1
  2. "He fell and broke his leg." — c2, c3
  3. "The neighbour said sadly, 'What bad luck!'" — c4
- Starter 연결: 1→c1, c2 · 2→c5
- Easy 연결: 1→c1, k1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c2, c3, k1 · 2→c4 · 3→c5

## s5 — Soldiers arrive for war
- 배경: bg-02
- 등장: soldiers march [0.5, 0.7]; neighbour whisper [0.3, 0.7]; man wait [0.7, 0.7]; son hurt [0.6, 0.7]
- 카메라: k1 pan left 0.4
- 연출:
  - c1: enter soldiers from left, pose march
  - c2: pose soldiers take
  - c3: react neighbour whisper
  - c4: pose man wait
- 문장 (Int1):
  1. "Soon soldiers came to the village." — c1, k1
  2. "They took all the young men away to a far war." — c2
  3. "The neighbour whispered, 'How terrible!'" — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, c2, k1 · 2→c1

## s6 — The son stays safe
- 배경: bg-01
- 등장: son safe [0.5, 0.7]; man smile [0.3, 0.7]; neighbour understand [0.7, 0.7]
- 카메라: k1 zoom-out neighbour 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose son safe
  - c2: pose man smile
  - c3: react neighbour understand
  - c4: fx gentle music
- 문장 (Int1):
  1. "The soldiers could not take the son because of his broken leg." — c1
  2. "He stayed safe at home with his father." — c1, c2
  3. "The neighbour finally understood and said, 'A blessing can hide inside bad luck!'" — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c3, k1 · 4→c2, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the horse come back?' · 선택지: Yes, No · 정답: Yes · 힌트: The man stays calm.
- i2: tap, after s3 — 'Tap the wild horses to see them run.' · 대상: wild horses · 반응: run react
- i3: tap, after s4 — 'Tap the son to see him hurt.' · 대상: son · 반응: hurt react
- i4: quiz, after s6 — 'Why did the son not go to war?' · 선택지: He was too young, His leg was broken, He hid · 정답: His leg was broken · 힌트: The neighbour understands at the end.

## 오디오
- 내레이션: 영국식 영어, 차분하고 지혜로운 목소리
- 효과음: s2 말발굽 소리, s4 낙마 소리, s5 행진 소리, s6 부드러운 음악

## 일러스트 명세
- 배경 (2장): bg-01 poor village home and field; bg-02 village street with houses
- 인물 포즈: man calm, smile, hold-hand, wait; son idle, ride, fall, hurt, safe; neighbour shake-head, cry-joy, sigh, whisper, understand; wild horses run, lead; soldiers march, take
- 핵심 사물: horse present; horse returned; gate open; leg broken
- 총 파일 수: 24개 (상한 24개)
