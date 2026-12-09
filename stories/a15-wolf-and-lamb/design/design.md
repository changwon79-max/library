# A15 The Wolf and the Lamb — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-09 · 이미지 19장 (guide.md 일러스트 명세 19장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **wolf (늑대)**: A02·A12와 같은 회색 덥수룩한 털의 큰 늑대, 호박색 눈, 교활하고 조심스러운 표정. 아이들에게 무섭지 않게 부드럽게 표현하되 snarl·growl에서만 작은 날카로운 이빨을 보임. 피 없음. 포즈 8장 — idle, walk, watch, snarl, growl, lunge, eat, accuse. eat은 양 없이 눈 감고 씹는 모습으로만 표현.
- **lamb (어린 양)**: A12 어린 양과 같은 하얀 복슬복슬한 털, 작은 뿔, 분홍 귀와 코, 큰 눈. 포즈 7장 — idle, drink, surprised, point, shake-head, tremble, whisper.

## 사물

- **water (물)**: 시냇물 표면 조각. 상태 3장 — clear (맑고 파란 물결), muddy (흙탕물로 흐려짐), restored (다시 맑아지고 반짝임).

## 배경

- **bg-01.webp**: 맑은 시냇가. 파란 시냇물이 가로지르고 양쪽에 초록 풀밭과 나무, 돌이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 142,142 | 150KB | 맑은 시냇가 (RGB) |
| wolf_idle.webp | 429×576 | 30,024 | 30KB | 서 있음 |
| wolf_walk.webp | 640×455 | 30,264 | 30KB | 걸음 |
| wolf_watch.webp | 576×456 | 30,700 | 30KB | 노려봄 |
| wolf_snarl.webp | 576×464 | 30,664 | 30KB | 이빨 드러냄 |
| wolf_growl.webp | 512×337 | 30,036 | 30KB | 으르렁거림 |
| wolf_lunge.webp | 640×338 | 30,556 | 30KB | 덮치듯 뛰어오름 |
| wolf_eat.webp | 504×576 | 30,036 | 30KB | 눈 감고 씹음 (양 없음) |
| wolf_accuse.webp | 391×640 | 30,040 | 30KB | 앞발로 가리키며 비난함 |
| lamb_idle.webp | 504×640 | 30,718 | 30KB | 서 있음 |
| lamb_drink.webp | 640×562 | 30,052 | 30KB | 고개 숙여 물 마심 |
| lamb_surprised.webp | 493×640 | 30,204 | 30KB | 깜짝 놀람 |
| lamb_point.webp | 521×640 | 29,840 | 30KB | 앞발로 가리킴 |
| lamb_shake-head.webp | 527×640 | 30,444 | 30KB | 고개 저음 |
| lamb_tremble.webp | 438×576 | 30,342 | 30KB | 떨고 있음 |
| lamb_whisper.webp | 617×640 | 30,214 | 30KB | 작게 속삭임 |
| water_clear.webp | 640×304 | 28,320 | 30KB | 맑은 물결 |
| water_muddy.webp | 640×317 | 28,686 | 30KB | 흙탕물 |
| water_restored.webp | 640×299 | 30,242 | 30KB | 다시 맑아진 물 |

## 방법

- 생성: TU 직접 생성 (water 3상태) + 서브에이전트 4팀 (배경 + 늑대 3포즈, 늑대 4포즈, 늑대 1포즈 + 어린 양 3포즈, 어린 양 4포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB. 19장 ALL PASS.
- 합성 확인: bg-01 + wolf_watch + lamb_drink + water_clear — 가장자리 깨끗, 흰 후광 없음.
