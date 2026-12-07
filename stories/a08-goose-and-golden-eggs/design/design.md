# A08 The Goose and the Golden Eggs — 디자인

*테마: 이솝우화 (A01과 동일) — 밝은 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 큰 눈의 귀여운 동물, 부드러운 음영.*
*날짜: 2026-12-07 · 이미지 18장 (가이드 명세 18장 = 상한 24장 이내)*

## 캐릭터

- **goose (거위)**: 흰 거위, 긴 목, 주황 부리·물갈퀴 발, 큰 친근한 눈. 포즈 4장 — idle, lay-egg, sleep, scared.
- **farmer (농부)**: 친근한 중년 농부, 짚모자, 파란 셔츠, 갈색 멜빵 바지, 부츠. 포즈 6장 — idle, hold-egg, greedy, sad, walk, happy.
- **golden-egg (황금알)**: 반짝이는 금색 달걀. 상태 3장 — laid, held, sold.
- **coin (동전)**: 별 무늬 금화. 상태 2장 — paid, carried.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 130,472 | 150KB | 햇살 좋은 정원 (RGB) |
| bg-02.webp | 1280×853 | 106,750 | 150KB | 따뜻한 작은 헛간 안 (RGB) |
| bg-03.webp | 1280×853 | 147,168 | 150KB | 붐비는 시장 (RGB) |
| goose_idle.webp | 512×640 | 24,000 | 30KB | |
| goose_lay-egg.webp | 640×595 | 30,522 | 30KB | 짚 둥지가 레이어에 포함됨 |
| goose_sleep.webp | 640×546 | 27,142 | 30KB | |
| goose_scared.webp | 640×640 | 28,708 | 30KB | |
| farmer_idle.webp | 640×640 | 29,988 | 30KB | |
| farmer_hold-egg.webp | 435×640 | 30,320 | 30KB | |
| farmer_greedy.webp | 374×640 | 29,920 | 30KB | 눈 반짝임 |
| farmer_sad.webp | 345×640 | 30,400 | 30KB | 눈물 맺힘 |
| farmer_walk.webp | 385×640 | 30,542 | 30KB | 옆모습 걷기 |
| farmer_happy.webp | 456×640 | 29,684 | 30KB | 눈 감고 활짝 웃음, 두 팔 벌림 |
| golden-egg_laid.webp | 512×349 | 30,232 | 30KB | 짚 둥지 위 |
| golden-egg_held.webp | 550×567 | 17,344 | 30KB | 반짝임 효과 |
| golden-egg_sold.webp | 640×517 | 30,330 | 30KB | 시장 바구니 안 |
| coin_paid.webp | 640×318 | 29,824 | 30KB | 나무 탁자 위 금화 더미 |
| coin_carried.webp | 640×580 | 30,414 | 30KB | 파란 주머니에 별 무늬 금화 |

## 방법

- 생성: Mu 직접 생성 (배경 2장 + 거위·농부 기준 2장) + 서브에이전트 3팀 (배경 1장 + 거위 포즈 3장, 농부 포즈 5장, 황금알 3장 + 동전 2장). 전 장 Mu가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB. 처리 중 런타임 재시작으로 중단돼 9장만 남았으나, 스크립트 skip 로직 덕분에 재실행으로 나머지 9장 완성.
- 합성 확인: bg-02 + goose_lay-egg + farmer_hold-egg, bg-03 + farmer_walk + golden-egg_sold — 가장자리 깨끗, 흰 후광 없음.

## 참고

- bg-03 왼쪽 끝 가장자리에 잘린 간판 조각이 살짝 보이나 읽을 수 없는 수준이라 그대로 사용.
- coin-paid 첫 버전은 무늬 없는 금화라서 carried의 별 무늬 금화와 안 맞아 다시 만들었고, 구 버전은 삭제함.
