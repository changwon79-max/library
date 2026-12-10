# A47 The Fox and the Lion — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 18장 (guide.md 일러스트 명세 18장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **fox (여우)**: 어린 여우, 주황 털, 하얀 가슴과 배, 끝이 하얀 풍성한 꼬리, 뾰족한 귀, 큰 친근한 눈 (A11/A18/A20/A26/A41/A43/A46과 동일 외형). 포즈 8장 — idle, run, tremble, walk, speak, happy, grin, watch.
- **lion (사자)**: 황금빛 털, 풍성한 갈색 갈기, 둥근 귀, 큰 친근한 눈, 갈색 술 꼬리 (A20/A35/A39/A46과 동일 외형). 포즈 7장 — idle, watch, nod, smile, speak, happy, listen.

## 배경

- **bg-01.webp**: 숲길. 인물·동물 없음.
- **bg-02.webp**: 풀 언덕. 인물·동물 없음.
- **bg-03.webp**: 나무 아래 햇살 빈터. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 94,670 | 150KB | 숲길 (RGB) |
| bg-02.webp | 1280×853 | 78,934 | 150KB | 풀 언덕 (RGB) |
| bg-03.webp | 1280×960 | 124,380 | 150KB | 햇살 빈터 (RGB) |
| fox_idle.webp | 526×640 | 30,576 | 30KB | 서 있음 |
| fox_run.webp | 640×460 | 29,812 | 30KB | 달림 |
| fox_tremble.webp | 576×522 | 30,522 | 30KB | 떪 |
| fox_walk.webp | 433×576 | 30,308 | 30KB | 걸음 |
| fox_speak.webp | 509×576 | 29,840 | 30KB | 말함 |
| fox_happy.webp | 508×512 | 30,684 | 30KB | 기뻐함 |
| fox_grin.webp | 467×576 | 30,284 | 30KB | 활짝 웃음 |
| fox_watch.webp | 640×603 | 29,932 | 30KB | 지켜봄 |
| lion_idle.webp | 503×640 | 30,190 | 30KB | 서 있음 |
| lion_watch.webp | 525×640 | 30,362 | 30KB | 지켜봄 |
| lion_nod.webp | 542×640 | 30,132 | 30KB | 끄덕임 |
| lion_smile.webp | 463×576 | 30,592 | 30KB | 미소 |
| lion_speak.webp | 492×640 | 30,580 | 30KB | 말함 |
| lion_happy.webp | 604×640 | 30,546 | 30KB | 기뻐함 |
| lion_listen.webp | 531×640 | 30,460 | 30KB | 귀 기울임 |

## 방법

- 생성: 서브에이전트 5팀 (배경 3장, 여우 8포즈, 사자 7포즈). 귀가 처진 fox_tremble은 다시 생성 (겁먹어 귀 접힌 모습). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 18장 ALL PASS.
- 합성 확인: bg-03 + fox_grin + lion_smile — 가장자리 깨끗, 흰 후광 없음.
