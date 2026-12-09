# A14 The Milkmaid and Her Pail — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 동글동글한 형태, 큰 눈의 귀여운 인물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-09 · 이미지 18장 (guide.md 일러스트 명세 18장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **milkmaid (우유 짜는 처녀)**: 긴 갈색 땋은 머리, 큰 갈색 눈, 흰 머리수건, 파란 원피스와 흰 앞치마, 갈색 신발을 신은 젊은 여성. 포즈 10장 — idle, walk, carry-full, carry-empty, hum, dream, jump, startled, sad, weep. 들고 있는 통은 은색 금속 우유 통으로 통일.

## 사물

- **pail (우유 통)**: 손잡이 달린 은색 금속 통. 상태 2장 — full (우유가 가득 참), empty (빈 통).
- **milk (우유)**: 하얀 우유. 상태 3장 — in-pail (통 안에 가득한 우유 표면), spilled (바닥에 쏟아진 우유 웅덩이), gone (몇 방울만 남은 자국).

## 배경

- **bg-01.webp**: 농장 오솔길. 초록 들판과 울타리, 멀리 헛간이 보이는 빈 길. 인물·동물 없음.
- **bg-02.webp**: 시장으로 가는 길. 돌길과 들판, 멀리 마을 지붕이 보이는 빈 길. 인물·동물 없음.
- **bg-03.webp**: 시장 입구. 나무 시장 문과 빈 가판대, 색색의 차양이 있는 빈 장소. 인물·동물·글자 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 125,640 | 150KB | 농장 오솔길 (RGB) |
| bg-02.webp | 1280×853 | 140,114 | 150KB | 시장으로 가는 길 (RGB) |
| bg-03.webp | 1280×960 | 132,160 | 150KB | 시장 입구 (RGB) |
| milkmaid_idle.webp | 208×640 | 27,614 | 30KB | 서 있음 |
| milkmaid_walk.webp | 380×640 | 30,368 | 30KB | 가득한 통 들고 걸음 |
| milkmaid_carry-full.webp | 227×640 | 28,540 | 30KB | 가득한 통을 조심히 듦 |
| milkmaid_carry-empty.webp | 304×640 | 29,142 | 30KB | 빈 통 들고 걸음 |
| milkmaid_hum.webp | 312×640 | 30,192 | 30KB | 콧노래 부르며 걸음 |
| milkmaid_dream.webp | 298×640 | 30,526 | 30KB | 하늘 보며 꿈꿈 |
| milkmaid_jump.webp | 331×576 | 30,388 | 30KB | 신나서 뛰어오름 |
| milkmaid_startled.webp | 265×640 | 30,080 | 30KB | 깜짝 놀람 |
| milkmaid_sad.webp | 265×640 | 29,480 | 30KB | 고개 숙이고 슬퍼함 |
| milkmaid_weep.webp | 272×640 | 30,106 | 30KB | 눈물 닦음 |
| pail_full.webp | 575×640 | 30,260 | 30KB | 우유 가득한 통 |
| pail_empty.webp | 640×593 | 30,478 | 30KB | 빈 통 |
| milk_in-pail.webp | 640×590 | 26,934 | 30KB | 통 안 우유 표면 |
| milk_spilled.webp | 512×377 | 30,548 | 30KB | 쏟아진 우유 웅덩이 |
| milk_gone.webp | 640×246 | 10,370 | 30KB | 몇 방울만 남은 자국 |

## 방법

- 생성: TU 직접 생성 (milk_spilled, milk_gone) + 서브에이전트 4팀 (배경 3장 + idle, 처녀 4포즈, 처녀 4포즈, weep + 통 2상태 + milk_in-pail). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB. 18장 ALL PASS.
- 합성 확인: bg-02 + milkmaid_startled + milk_spilled + pail_empty — 가장자리 깨끗, 흰 후광 없음.
