# A36 The Boys and the Frogs — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 15장 (guide.md 일러스트 명세 15장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **boys (소년들)**: 정확히 두 소년 — 갈색 머리에 빨간 셔츠를 입은 톰과 검은 머리에 파란 셔츠를 입은 벤, 갈색 바지와 신발. 포즈 4장 — idle, walk, throw, sorry.
- **frogs (개구리 떼)**: A33 개구리와 같은 작은 녹색 개구리 다섯 마리 무리, 연한 배, 큰 친근한 눈. 포즈 5장 — swim, sit, jump, speak, happy.

## 사물

- **stones (돌)**: 상태 3장 — in-pocket (주머니 속 돌), thrown (던져진 돌), on-ground (땅 위 돌).

## 배경

- **bg-01.webp**: 연못으로 가는 먼지 길. 인물·동물 없음.
- **bg-02.webp**: 갈대와 연잎이 있는 연못. 인물·동물 없음.
- **bg-03.webp**: 연못 둑 풀밭. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 113,426 | 150KB | 연못 가는 길 (RGB) |
| bg-02.webp | 1280×853 | 78,946 | 150KB | 갈대와 연잎 연못 (RGB) |
| bg-03.webp | 1280×960 | 133,660 | 150KB | 연못 둑 풀밭 (RGB) |
| boys_idle.webp | 368×448 | 30,592 | 30KB | 서 있음 |
| boys_walk.webp | 512×461 | 30,466 | 30KB | 걸음 |
| boys_throw.webp | 448×393 | 30,514 | 30KB | 돌 던짐 |
| boys_sorry.webp | 498×512 | 30,484 | 30KB | 미안해함 |
| frogs_swim.webp | 384×251 | 30,228 | 30KB | 헤엄침 |
| frogs_sit.webp | 640×404 | 29,888 | 30KB | 앉아 있음 |
| frogs_jump.webp | 320×267 | 30,246 | 30KB | 뛰어오름 |
| frogs_speak.webp | 576×379 | 30,248 | 30KB | 말함 |
| frogs_happy.webp | 384×249 | 30,404 | 30KB | 행복함 |
| stones_in-pocket.webp | 576×572 | 30,400 | 30KB | 주머니 속 돌 |
| stones_thrown.webp | 576×355 | 30,372 | 30KB | 던져진 돌 |
| stones_on-ground.webp | 640×393 | 25,736 | 30KB | 땅 위 돌 |

## 방법

- 생성: 서브에이전트 4팀 (배경 3장, 소년 4포즈, 개구리 5포즈, 돌 3상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 15장 ALL PASS (후처리 중 재시작으로 7장 후 나머지 8장 이어서 처리).
- 합성 확인: bg-02 + boys_sorry + frogs_happy + stones_on-ground — 가장자리 깨끗, 흰 후광 없음.
