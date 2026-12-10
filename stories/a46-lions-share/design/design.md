# A46 The Lion's Share — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 21장 (guide.md 총 파일 수는 18개로 적혀 있으나 명세 목록 합계는 21개 — 배경 2 + 사자 5 + 여우 5 + 늑대 4 + 사슴 2 + 고기더미 3 — 상한 24장 이내라 목록 전부 제작). 그림 안에 글자 없음.*

## 캐릭터

- **lion (사자)**: 황금빛 털, 풍성한 갈색 갈기, 둥근 귀, 큰 친근한 눈, 갈색 술 꼬리 (A20/A35/A39와 동일 외형). 포즈 5장 — idle, walk, angry, roar, pleased.
- **fox (여우)**: 어린 여우, 주황 털, 하얀 가슴과 배, 끝이 하얀 풍성한 꼬리, 뾰족한 귀, 큰 친근한 눈 (A11/A18/A20/A26/A41/A43과 동일 외형). 포즈 5장 — idle, walk, nervous, divide, sad-smile.
- **wolf (늑대)**: 회색 털의 늑대, 호박색 눈, 뾰족한 귀, 풍성한 꼬리, 큰 친근한 눈 (A12/A15/A23/A28/A35와 동일 외형). 포즈 4장 — idle, walk, divide, flee.

## 배경

- **bg-01.webp**: 숲길. 인물·동물 없음.
- **bg-02.webp**: 햇살 좋은 빈터. 인물·동물 없음.

## 사물

- **deer**: 큰 갈색 사슴, 작은 뿔, 큰 친근한 눈 — grazing(풀 뜯음), caught(놀라 붙잡힘, 다치지 않음). 2장.
- **meat-piles**: 고기더미 — equal(똑같은 세 더미), lion-claims(큰 더미 하나에 발자국), fox-divides(아주 큰 더미와 아주 작은 더미). 3장.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 49,388 | 150KB | 숲길 (RGB) |
| bg-02.webp | 1280×960 | 141,864 | 150KB | 빈터 (RGB) |
| lion_idle.webp | 510×640 | 30,488 | 30KB | 서 있음 |
| lion_walk.webp | 503×640 | 29,928 | 30KB | 걸음 |
| lion_angry.webp | 522×640 | 30,342 | 30KB | 화남 |
| lion_roar.webp | 445×640 | 29,606 | 30KB | 포효 |
| lion_pleased.webp | 478×640 | 29,804 | 30KB | 만족함 |
| fox_idle.webp | 443×640 | 29,942 | 30KB | 서 있음 |
| fox_walk.webp | 541×576 | 30,412 | 30KB | 걸음 |
| fox_nervous.webp | 511×576 | 30,022 | 30KB | 긴장함 |
| fox_divide.webp | 520×576 | 30,290 | 30KB | 나눔 |
| fox_sad-smile.webp | 536×640 | 30,564 | 30KB | 슬픈 미소 |
| wolf_idle.webp | 506×640 | 29,808 | 30KB | 서 있음 |
| wolf_walk.webp | 476×512 | 30,422 | 30KB | 걸음 |
| wolf_divide.webp | 498×512 | 30,428 | 30KB | 나눔 |
| wolf_flee.webp | 640×417 | 30,524 | 30KB | 도망침 |
| deer_grazing.webp | 640×471 | 30,574 | 30KB | 풀 뜯음 |
| deer_caught.webp | 371×640 | 30,264 | 30KB | 붙잡힘 |
| meat-piles_equal.webp | 640×172 | 26,474 | 30KB | 똑같은 세 더미 |
| meat-piles_lion-claims.webp | 640×288 | 30,488 | 30KB | 사자가 차지함 |
| meat-piles_fox-divides.webp | 640×337 | 30,086 | 30KB | 여우가 나눔 |

## 방법

- 생성: 서브에이전트 6팀 (배경 2장, 사자 5포즈, 여우 5포즈, 늑대 4포즈, 사슴 2상태, 고기더미 3상태). 귀가 처진 fox_sad-smile과 조각에 얼굴이 있던 meat-piles_equal은 다시 생성. 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 21장 ALL PASS.
- 합성 확인: bg-02 + lion_pleased + fox_divide + meat-piles_fox-divides — 가장자리 깨끗, 흰 후광 없음.
