# A35 The Wolf and His Shadow — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 21장 (guide.md 일러스트 명세 21장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **wolf (늑대)**: 앞 이야기 늑대와 같은 회색 덥수룩한 늑대, 호박색 눈, 뾰족한 귀, 덥수룩한 꼬리. 포즈 9장 — idle, proud, walk, shout, surprised, scared, run, hide, humble.
- **rabbits (토끼들)**: 작은 회색 토끼 세 마리 무리, 분홍 귀와 코, 큰 친근한 눈. 포즈 2장 — idle, listen.
- **lion (사자)**: A20 사자와 같은 황금빛 털, 큰 갈색 갈기, 둥근 귀, 갈색 술 꼬리. 포즈 2장 — step-out, roar.

## 사물

- **shadow (그림자)**: 상태 2장 — long (길게 늘어진 늑대 그림자), short (짧은 늑대 그림자).
- **sun (태양)**: 상태 2장 — low (낮게 뜬 태양), high (높이 뜬 태양).

## 배경

- **bg-01.webp**: 해 뜰 때 이슬 맺힌 초원. 인물·동물 없음.
- **bg-02.webp**: 강이 있는 탁 트인 골짜기. 인물·동물 없음.
- **bg-03.webp**: 나무가 있는 숲 가장자리. 인물·동물 없음.
- **bg-04.webp**: 오래된 참나무 아래 숲. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 149,460 | 150KB | 해 뜰 때 초원 (RGB) |
| bg-02.webp | 1280×960 | 74,626 | 150KB | 강이 있는 골짜기 (RGB) |
| bg-03.webp | 1280×960 | 75,226 | 150KB | 숲 가장자리 (RGB) |
| bg-04.webp | 1280×853 | 126,376 | 150KB | 참나무 아래 숲 (RGB) |
| wolf_idle.webp | 367×512 | 30,408 | 30KB | 서 있음 |
| wolf_proud.webp | 408×576 | 30,228 | 30KB | 자랑스러움 |
| wolf_walk.webp | 474×512 | 29,876 | 30KB | 걸음 |
| wolf_shout.webp | 376×512 | 30,358 | 30KB | 외침 |
| wolf_surprised.webp | 428×512 | 30,514 | 30KB | 놀람 |
| wolf_scared.webp | 640×509 | 30,364 | 30KB | 겁먹음 |
| wolf_run.webp | 640×419 | 30,350 | 30KB | 달아남 |
| wolf_hide.webp | 546×576 | 30,280 | 30KB | 숨음 |
| wolf_humble.webp | 512×487 | 30,046 | 30KB | 겸손함 |
| rabbits_idle.webp | 576×389 | 29,966 | 30KB | 앉아 있음 |
| rabbits_listen.webp | 512×410 | 30,154 | 30KB | 귀 기울임 |
| lion_step-out.webp | 595×640 | 29,508 | 30KB | 걸어 나옴 |
| lion_roar.webp | 524×640 | 30,642 | 30KB | 포효함 |
| shadow_long.webp | 640×205 | 18,822 | 30KB | 긴 그림자 |
| shadow_short.webp | 640×324 | 20,412 | 30KB | 짧은 그림자 |
| sun_low.webp | 384×309 | 30,426 | 30KB | 낮게 뜬 태양 |
| sun_high.webp | 384×347 | 30,236 | 30KB | 높이 뜬 태양 |

## 방법

- 생성: 서브에이전트 6팀 (배경 4장, 늑대 9포즈, 토끼 2포즈, 사자 2포즈, 그림자 2상태, 태양 2상태). 전 장 TU가 직접 눈으로 확인. 첫 bg-03에 작은 글자가 보여 TU가 글자 없는 배경으로 다시 생성.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 21장 ALL PASS.
- 합성 확인: bg-01 + sun_low + wolf_proud + shadow_long + rabbits_listen — 가장자리 깨끗, 흰 후광 없음.
