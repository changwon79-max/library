# A41 The Wild Boar and the Fox — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 14장 (guide.md 일러스트 명세 14장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **wild-boar (멧돼지)**: 큰 멧돼지, 갈색 거친 털, 눈에 띄는 하얀 엄니, 큰 친근한 눈. 포즈 4장 — idle, sharpen, look-up, ignore.
- **fox (여우)**: 어린 여우, 주황 털, 하얀 가슴과 배, 끝이 하얀 풍성한 꼬리, 뾰족한 귀, 큰 친근한 눈 (A11/A18/A20/A26과 동일 외형). 포즈 6장 — idle, approach, ask, laugh, grin, leave.

## 사물

- **tusks (엄니)**: 상태 3장 — dull (무딘 엄니), sharp (날카로운 엄니), gleaming (반짝이는 엄니).

## 배경

- **bg-01.webp**: 숲속 공터. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 111,628 | 150KB | 숲속 공터 (RGB) |
| wild-boar_idle.webp | 429×576 | 30,010 | 30KB | 서 있음 |
| wild-boar_sharpen.webp | 640×477 | 30,270 | 30KB | 엄니 갈기 |
| wild-boar_look-up.webp | 413×576 | 30,522 | 30KB | 올려다봄 |
| wild-boar_ignore.webp | 576×417 | 30,720 | 30KB | 무시함 |
| fox_idle.webp | 424×640 | 30,674 | 30KB | 서 있음 |
| fox_approach.webp | 544×640 | 30,220 | 30KB | 다가옴 |
| fox_ask.webp | 576×568 | 30,148 | 30KB | 물음 |
| fox_laugh.webp | 513×640 | 30,594 | 30KB | 웃음 |
| fox_grin.webp | 479×576 | 29,836 | 30KB | 히죽거림 |
| fox_leave.webp | 512×506 | 30,520 | 30KB | 떠남 |
| tusks_dull.webp | 640×510 | 28,678 | 30KB | 무딘 엄니 |
| tusks_sharp.webp | 640×618 | 29,798 | 30KB | 날카로운 엄니 |
| tusks_gleaming.webp | 640×592 | 30,180 | 30KB | 반짝이는 엄니 |

## 방법

- 생성: 서브에이전트 4팀 (배경 1장, 멧돼지 4포즈, 여우 6포즈, 엄니 3상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 14장 ALL PASS.
- 합성 확인: bg-01 + wild-boar_sharpen + fox_laugh + tusks_gleaming — 가장자리 깨끗, 흰 후광 없음.
