# jesus-dies-on-the-cross — Jesus Dies on the Cross — 연출 가이드

*교훈: Jesus died because he loves us so much. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jesus — 외형: 긴 갈색 머리와 수염, 단순한 겉옷, 후광 없음 · 포즈: idle, pray, bow-head
- women — 외형: 슬퍼하며 지켜보는 여인들 · 포즈: idle, sad, watch
- joseph — 외형: 친절한 부자 요셉, 긴 겉옷 · 포즈: idle, carry, gentle
- soldier — 외형: 로마 병사 한 명 · 포즈: idle, watch, amazed

## 사물 시트
- cross — 상태: standing
- curtain — 상태: whole → torn
- tomb-stone — 상태: closed

## s1 — To the hill
- 배경: bg-01
- 등장: jesus idle [0.45, 0.7]; women watch [0.75, 0.78]; cross standing [0.45, 0.45]; soldier idle [0.12, 0.74]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter jesus from left, pose idle
  - c2: emphasise cross standing
  - c3: pose women watch
  - c4: enter soldier from left, pose idle
- 문장 (Int1):
  1. "The soldiers led Jesus to a hill outside the city." — c1, c4, k1
  2. "There they put him on a wooden cross." — c2
  3. "Some women who loved Jesus watched sadly nearby." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c2
- Int2 연결: 1→c1, c4, k1 · 2→c2 · 3→c3

## s2 — Father, forgive them
- 배경: bg-01
- 등장: jesus pray [0.45, 0.7]; women sad [0.75, 0.78]; cross standing [0.45, 0.45]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose jesus pray
  - c2: pose women sad
  - c3: fx quiet wind on the hill
- 문장 (Int1):
  1. "Even on the cross, Jesus thought of others." — c1
  2. "'Father, forgive them,' he prayed with love." — c2, k1
  3. "He also asked John to care for his mother." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — Darkness at midday
- 배경: bg-01
- 등장: jesus idle [0.45, 0.7]; women watch [0.75, 0.78]; cross standing [0.45, 0.45]
- 카메라: k1 zoom-out jesus 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx darkness slowly covers the land
  - c2: pose women watch
  - c3: emphasise cross standing
- 문장 (Int1):
  1. "At midday, something strange happened in the sky." — c1
  2. "Darkness covered the whole land." — c2
  3. "It stayed dark for three long hours." — c3, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s4 — It is finished
- 배경: bg-01
- 등장: jesus bow-head [0.45, 0.7]; women sad [0.75, 0.78]; cross standing [0.45, 0.45]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose jesus pray
  - c2: pose jesus bow-head
  - c3: fx deep quiet, then gentle wind
- 문장 (Int1):
  1. "At last, Jesus spoke once more with love." — c1, k1
  2. "'It is finished,' he said." — c2
  3. "Then he bowed his head and died quietly." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — The curtain is torn
- 배경: bg-02
- 등장: curtain torn [0.5, 0.45]; soldier amazed [0.7, 0.78]
- 카메라: k1 zoom-in soldier 1.0x → 1.3x 1800ms
- 연출:
  - c1: emphasise curtain whole
  - c2: emphasise curtain torn
  - c3: pose soldier amazed
- 문장 (Int1):
  1. "In the temple, the great curtain tore in two." — c1, k1
  2. "It tore from the top to the bottom." — c2
  3. "A soldier said, 'Truly, this was God's Son.'" — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s6 — Laid in the tomb
- 배경: bg-03
- 등장: joseph gentle [0.4, 0.75]; women sad [0.7, 0.78]; tomb-stone closed [0.6, 0.55]; jesus idle [0.12, 0.77]; cross standing [0.88, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter joseph from left, pose carry
  - c2: pose joseph gentle
  - c3: emphasise tomb-stone closed
  - c4: enter jesus from left, pose idle
  - c5: enter cross from fade
- 문장 (Int1):
  1. "A kind man named Joseph took Jesus' body down." — c1, c4
  2. "He wrapped it gently and laid it in a tomb." — c2, k1
  3. "Then a big stone was rolled across the door." — c3
- Starter 연결: 1→c1, c4, k1 · 2→c2
- Easy 연결: 1→c1, c4, k1 · 2→c2
- Int2 연결: 1→c1, c4, c5 · 2→c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the cross.' · 대상: cross · 반응: standing react
- i2: predict, after s3 — 'What will Jesus say at the end?' · 선택지: It is finished / I give up · 정답: It is finished · 힌트: His work of love is done.
- i3: tap, after s5 — 'Tap the torn curtain.' · 대상: curtain · 반응: torn react
- i4: quiz, after s6 — 'Where was Jesus laid?' · 선택지: in a tomb / in a house · 정답: in a tomb · 힌트: A big stone closed the door.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 조용한 바람 소리, s4 깊은 고요

## 일러스트 명세
- 배경 (3장): bg-01 언덕 위 빈 장소, 멀리 성벽; bg-02 성전 안 휘장이 있는 빈 장소; bg-03 바위 무덤 입구, 빈 장소
- 인물 포즈: jesus idle, pray, bow-head; women idle, sad, watch; joseph idle, carry, gentle; soldier idle, watch, amazed
- 핵심 사물: cross standing; curtain whole; curtain torn; tomb-stone closed
- 총 파일 수: 19개 (상한 24개)
