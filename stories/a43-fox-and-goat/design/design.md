# A43 The Fox and the Goat — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 15장 (guide.md 일러스트 명세 15장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **fox (여우)**: 어린 여우, 주황 털, 하얀 가슴과 배, 끝이 하얀 풍성한 꼬리, 뾰족한 귀, 큰 친근한 눈 (A11/A18/A20/A26/A41과 동일 외형). 포즈 7장 — idle, walk, look-down, fall, trick, climb, run.
- **goat (염소)**: 하얀 염소, 굽은 뿔, 분홍 코, 처진 귀, 큰 친근한 눈 (A23 엄마 염소와 동일 외형). 포즈 6장 — idle, walk, look-down, jump, trapped, regret.

## 배경

- **bg-01.webp**: 우물이 있는 숲. 인물·동물 없음.
- **bg-02.webp**: 우물 안쪽. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 112,866 | 150KB | 우물 숲 (RGB) |
| bg-02.webp | 1280×853 | 139,868 | 150KB | 우물 안 (RGB) |
| fox_idle.webp | 466×640 | 30,152 | 30KB | 서 있음 |
| fox_walk.webp | 495×576 | 30,556 | 30KB | 걸음 |
| fox_look-down.webp | 604×640 | 30,406 | 30KB | 내려다봄 |
| fox_fall.webp | 537×640 | 30,266 | 30KB | 떨어짐 |
| fox_trick.webp | 559×576 | 30,510 | 30KB | 속임 |
| fox_climb.webp | 452×640 | 30,408 | 30KB | 기어오름 |
| fox_run.webp | 640×502 | 30,708 | 30KB | 달림 |
| goat_idle.webp | 487×640 | 30,580 | 30KB | 서 있음 |
| goat_walk.webp | 490×640 | 30,338 | 30KB | 걸음 |
| goat_look-down.webp | 640×631 | 30,208 | 30KB | 내려다봄 |
| goat_jump.webp | 640×553 | 30,026 | 30KB | 뛰어듦 |
| goat_trapped.webp | 459×576 | 30,608 | 30KB | 갇힘 |
| goat_regret.webp | 583×640 | 30,546 | 30KB | 후회함 |

## 방법

- 생성: 서브에이전트 4팀 (배경 2장, 여우 7포즈, 염소 6포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 15장 ALL PASS.
- 합성 확인: bg-01 + fox_trick + goat_look-down — 가장자리 깨끗, 흰 후광 없음.
