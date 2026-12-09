# A24 The Frogs and the Ox — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 14장 (guide.md 일러스트 명세 14장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **frogs (개구리 무리)**: 작은 초록 개구리 무리, 큰 친근한 눈, 연한 배. 포즈 6장 — idle, watch, puff, burst, hop, croak.
- **ox (소)**: 거대한 갈색 소, 짧은 뿔, 분홍 코, 온순한 표정. 포즈 4장 — idle, walk, drink, lower-head.

## 사물

- **frog-body (개구리 몸)**: 상태 3장 — normal (평소 몸), puffed (부풀어 오른 몸), burst (펑 터지는 순간, 별 모양 효과만, 잔인한 표현 없음).

## 배경

- **bg-01.webp**: 조용한 연못. 파란 연못과 갈대, 연잎이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 94,860 | 150KB | 조용한 연못 (RGB) |
| frogs_idle.webp | 640×263 | 30,638 | 30KB | 모여 앉음 |
| frogs_watch.webp | 576×270 | 30,384 | 30KB | 올려다봄 |
| frogs_puff.webp | 448×306 | 30,166 | 30KB | 한 마리 부풀어 오름 |
| frogs_burst.webp | 320×231 | 30,474 | 30KB | 깜짝 놀라 흩어짐 |
| frogs_hop.webp | 384×276 | 30,340 | 30KB | 뒤로 뛰어오름 |
| frogs_croak.webp | 640×250 | 30,318 | 30KB | 입 벌려 개굴거림 |
| ox_idle.webp | 553×640 | 29,994 | 30KB | 서 있음 |
| ox_walk.webp | 640×421 | 30,628 | 30KB | 걸어옴 |
| ox_drink.webp | 640×482 | 30,436 | 30KB | 고개 숙여 물 마심 |
| ox_lower-head.webp | 588×640 | 30,252 | 30KB | 고개 숙임 |
| frog-body_normal.webp | 464×640 | 28,878 | 30KB | 평소 몸 |
| frog-body_puffed.webp | 640×624 | 30,640 | 30KB | 부풀어 오른 몸 |
| frog-body_burst.webp | 384×374 | 30,542 | 30KB | 펑 터지는 순간 |

## 방법

- 생성: TU 직접 생성 (개구리 몸 puffed·burst) + 서브에이전트 3팀 (배경 1장, 개구리 무리 6포즈, 소 4포즈, 개구리 몸 normal). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 14장 ALL PASS.
- 합성 확인: bg-01 + ox_drink + frogs_puff — 가장자리 깨끗, 흰 후광 없음.
