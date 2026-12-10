# A33 The Frogs Who Wished for a King — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 14장 (guide.md 일러스트 명세 14장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **frogs (개구리 떼)**: A24 개구리와 같은 작은 녹색 개구리 다섯 마리 무리, 연한 배, 큰 친근한 눈. 포즈 6장 — idle, swim, sing, hide, look-up, grumble.
- **stork (황새)**: A18·A30 황새와 같은 하얀 몸, 검은 날개 끝, 긴 주황 다리와 긴 주황 부리. 포즈 4장 — idle, land, speak, eat.

## 사물

- **log (통나무)**: 상태 3장 — falling (떨어지는 통나무), floating (떠 있는 통나무), still (가만히 있는 통나무).

## 배경

- **bg-01.webp**: 연잎이 있는 평화로운 연못. 연잎과 풀이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 51,494 | 150KB | 평화로운 연못 (RGB) |
| frogs_idle.webp | 640×309 | 30,206 | 30KB | 가만히 있음 |
| frogs_swim.webp | 512×303 | 30,254 | 30KB | 헤엄침 |
| frogs_sing.webp | 448×288 | 30,324 | 30KB | 노래함 |
| frogs_hide.webp | 448×274 | 30,664 | 30KB | 숨음 |
| frogs_look-up.webp | 512×367 | 30,414 | 30KB | 올려다봄 |
| frogs_grumble.webp | 448×199 | 30,382 | 30KB | 투덜거림 |
| stork_idle.webp | 281×640 | 30,010 | 30KB | 서 있음 |
| stork_land.webp | 640×424 | 30,624 | 30KB | 내려앉음 |
| stork_speak.webp | 284×640 | 29,654 | 30KB | 말함 |
| stork_eat.webp | 526×576 | 29,946 | 30KB | 부리 숙여 먹음 |
| log_falling.webp | 640×481 | 29,916 | 30KB | 떨어지는 통나무 |
| log_floating.webp | 640×216 | 25,812 | 30KB | 떠 있는 통나무 |
| log_still.webp | 640×274 | 27,512 | 30KB | 가만히 있는 통나무 |

## 방법

- 생성: 서브에이전트 4팀 (배경 1장, 개구리 6포즈, 황새 4포즈, 통나무 3상태). 전 장 TU가 직접 눈으로 확인. stork_eat는 개구리를 보이지 않고 부리만 숙인 모습으로 아이용으로 부드럽게 표현.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 14장 ALL PASS.
- 합성 확인: bg-01 + frogs_sing + stork_land + log_floating — 가장자리 깨끗, 흰 후광 없음.
