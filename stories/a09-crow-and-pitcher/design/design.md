# A09 The Crow and the Pitcher — 디자인

*테마: 이솝우화 (A01과 동일) — 밝은 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 큰 눈의 귀여운 동물, 부드러운 음영.*
*날짜: 2026-12-07 · 이미지 16장 (가이드 명세 16장 = 상한 24장 이내)*

## 캐릭터

- **crow (까마귀)**: 검은 깃털 까마귀, 큰 갈색 눈, 주황 부리·발. 포즈 8장 — idle, thirsty, think, pick, drop, drink, happy, hopeful.
- **pitcher (물병)**: 테라코타색 도자기 물병, 좁은 목, 넓은 몸통, 손잡이·주둥이. 상태 1장 — standing.
- **water-level (물 높이)**: 같은 물병의 물 높이 3단계 — low, mid, high.
- **pebble (조약돌)**: 매끈한 회색 조약돌. 상태 3장 — on-ground, in-beak, sunk.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 101,234 | 150KB | 햇볕에 마른 갈라진 땅 (RGB) |
| crow_idle.webp | 479×640 | 30,590 | 30KB | |
| crow_thirsty.webp | 477×640 | 30,642 | 30KB | 축 처진 눈, 부리 살짝 벌림 |
| crow_think.webp | 520×640 | 30,186 | 30KB | 날개 끝으로 머리 짚고 위를 봄 |
| crow_pick.webp | 476×640 | 30,518 | 30KB | 부리에 조약돌 물고 있음 |
| crow_drop.webp | 628×640 | 29,844 | 30KB | 조약돌 떨어뜨리는 중 |
| crow_drink.webp | 495×640 | 30,552 | 30KB | 눈 감고 기쁘게 마심 |
| crow_happy.webp | 512×470 | 30,320 | 30KB | 날개 활짝, 활짝 웃음 |
| crow_hopeful.webp | 478×640 | 30,112 | 30KB | 위를 보며 기대하는 눈빛 |
| pitcher_standing.webp | 441×640 | 23,944 | 30KB | |
| water-level_low.webp | 434×640 | 24,670 | 30KB | 목 안 작은 어두운 물웅덩이 |
| water-level_mid.webp | 487×640 | 26,422 | 30KB | 위에서 본 중간 높이 물 |
| water-level_high.webp | 432×640 | 25,442 | 30KB | 주둥이까지 찬 물 |
| pebble_on-ground.webp | 640×313 | 17,238 | 30KB | 조약돌 더미 |
| pebble_in-beak.webp | 640×573 | 29,892 | 30KB | 부리에 문 조약돌 클로즈업 |
| pebble_sunk.webp | 640×480 | 27,816 | 30KB | 파란 물속 바닥에 가라앉은 조약돌 |

## 방법

- 생성: Mu 직접 생성 (배경 1장 + 까마귀·물병 기준 2장 + pebble-sunk 1장) + 서브에이전트 3팀 (까마귀 포즈 4장, 까마귀 포즈 3장 + 조약돌 2장, 물 높이 3장). 전 장 Mu가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB. 16장 ALL PASS.
- 합성 확인: bg-01 + crow_thirsty + water-level_low, bg-01 + crow_drop + pebble_on-ground — 가장자리 깨끗, 흰 후광 없음.

## 참고

- water-level_mid 첫 버전은 목이 유리로 나와 물병 디자인과 안 맞아 삭제하고 다시 만듦 (불투명 테라코타 목 유지).
- pebble-sunk는 4회 호출 제한으로 서브에이전트 차례에서 빠졌고, Mu가 직접 1장 추가 생성함.
