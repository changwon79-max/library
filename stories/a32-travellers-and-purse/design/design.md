# A32 The Travellers and the Purse — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 24장 (guide.md 일러스트 명세에 나열된 배경·포즈·사물 전부 = 상한 24장 이내. guide.md 총 파일 수 표기는 20개이나 나열 항목 합계는 24개). 그림 안에 글자 없음.*

## 캐릭터

- **first-traveller (첫 번째 여행자)**: 짧은 갈색 머리, 파란 여행 옷, 갈색 벨트와 신발, 작은 배낭. 포즈 7장 — idle, walk, point, hold-purse, run, scared, happy.
- **second-traveller (두 번째 여행자)**: 짧은 검은 머리, 초록 여행 옷, 갈색 벨트와 신발, 작은 배낭. 포즈 7장 — idle, walk, frown, shake-head, run, wise, happy.
- **crowd (군중)**: 화난 마을 사람들 무리, 팔을 치켜든 모습. 포즈 3장 — idle, run, wave-arms.

## 사물

- **purse (돈주머니)**: 상태 3장 — on-ground (땅에 놓인 주머니), held (든 주머니), dropped (떨어진 주머니).
- **gold-coins (금화)**: 상태 3장 — hidden (숨겨진 금화), visible (보이는 금화), scattered (흩어진 금화).

## 배경

- **bg-01.webp**: 먼지 나는 시골길. 나무와 풀밭이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 114,266 | 150KB | 먼지 나는 시골길 (RGB) |
| first-traveller_idle.webp | 261×640 | 28,740 | 30KB | 서 있음 |
| first-traveller_walk.webp | 331×640 | 30,190 | 30KB | 걸음 |
| first-traveller_point.webp | 293×640 | 30,508 | 30KB | 가리킴 |
| first-traveller_hold-purse.webp | 322×640 | 29,788 | 30KB | 돈주머니 듦 |
| first-traveller_run.webp | 425×640 | 30,204 | 30KB | 달림 |
| first-traveller_scared.webp | 376×640 | 30,282 | 30KB | 겁먹음 |
| first-traveller_happy.webp | 379×640 | 30,366 | 30KB | 기쁨 |
| second-traveller_idle.webp | 214×640 | 29,964 | 30KB | 서 있음 |
| second-traveller_walk.webp | 333×640 | 29,972 | 30KB | 걸음 |
| second-traveller_frown.webp | 221×640 | 28,276 | 30KB | 찡그림 |
| second-traveller_shake-head.webp | 314×640 | 30,522 | 30KB | 고개 저음 |
| second-traveller_run.webp | 397×640 | 30,034 | 30KB | 달림 |
| second-traveller_wise.webp | 303×640 | 30,698 | 30KB | 지혜롭게 말함 |
| second-traveller_happy.webp | 424×640 | 30,454 | 30KB | 기쁨 |
| crowd_idle.webp | 384×249 | 30,434 | 30KB | 서 있음 |
| crowd_run.webp | 384×198 | 30,220 | 30KB | 달림 |
| crowd_wave-arms.webp | 384×232 | 29,798 | 30KB | 팔 흔듦 |
| purse_on-ground.webp | 640×456 | 30,118 | 30KB | 땅에 놓인 주머니 |
| purse_held.webp | 531×640 | 28,500 | 30KB | 든 주머니 |
| purse_dropped.webp | 640×404 | 29,812 | 30KB | 떨어진 주머니 |
| gold-coins_hidden.webp | 563×640 | 29,394 | 30KB | 숨겨진 금화 |
| gold-coins_visible.webp | 576×387 | 29,950 | 30KB | 보이는 금화 |
| gold-coins_scattered.webp | 256×169 | 30,700 | 30KB | 흩어진 금화 |

## 방법

- 생성: 서브에이전트 6팀 (배경 1장, 첫 여행자 7포즈, 둘째 여행자 7포즈, 군중 3포즈, 돈주머니 3상태, 금화 3상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 24장 ALL PASS (후처리 중 재시작으로 23장 후 나머지 1장 이어서 처리).
- 합성 확인: bg-01 + first-traveller_hold-purse + second-traveller_wise + purse_dropped + gold-coins_scattered — 가장자리 깨끗, 흰 후광 없음.
