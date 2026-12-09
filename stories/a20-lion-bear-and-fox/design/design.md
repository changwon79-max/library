# A20 The Lion, the Bear and the Fox — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-09 · 이미지 21장 (guide.md 일러스트 명세 21장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **lion (사자)**: 황금빛 털, 풍성한 갈색 갈기, 큰 친근한 눈, 둥근 귀, 끝이 갈색인 꼬리. 포즈 5장 — idle, roar, sneer, fight, sad.
- **bear (곰)**: 회색 털의 큰 곰, 둥근 귀, 연한 주둥이, 큰 친근한 눈. 포즈 5장 — idle, growl, snort, fight, sad.
- **fox (여우)**: A04·A11·A18과 같은 젊은 여우, 주황 털, 하얀 가슴과 배, 끝이 하얀 큰 덤불 꼬리, 큰 친근한 눈, 뾰족한 귀. 포즈 6장 — idle, perch, scheme, step-forward, grab, run.

## 사물

- **meat (고기)**: 상태 3장 — whole (뼈 달린 온전한 고기), fallen (먼지 묻어 떨어진 고기), taken (들려 가는 고기).

## 배경

- **bg-01.webp**: 강둑. 파란 강과 초록 풀밭, 큰 나무가 한쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 울창한 숲. 큰 나무들과 초록 덤불, 가운데 빈 오솔길이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 105,076 | 150KB | 강둑 (RGB) |
| bg-02.webp | 1280×960 | 131,622 | 150KB | 울창한 숲 (RGB) |
| lion_idle.webp | 468×640 | 29,676 | 30KB | 서 있음 |
| lion_roar.webp | 546×640 | 30,392 | 30KB | 포효함 |
| lion_sneer.webp | 415×640 | 30,038 | 30KB | 비웃음 |
| lion_fight.webp | 527×640 | 30,234 | 30KB | 앞발 휘두르며 싸움 |
| lion_sad.webp | 562×576 | 30,248 | 30KB | 슬프게 앉음 |
| bear_idle.webp | 364×640 | 29,878 | 30KB | 서 있음 |
| bear_growl.webp | 612×640 | 30,272 | 30KB | 으르렁거림 |
| bear_snort.webp | 391×640 | 28,974 | 30KB | 코웃음 침 |
| bear_fight.webp | 509×576 | 30,644 | 30KB | 앞발 휘두르며 싸움 |
| bear_sad.webp | 498×640 | 30,594 | 30KB | 슬프게 앉음 |
| fox_idle.webp | 472×512 | 30,694 | 30KB | 서 있음 |
| fox_perch.webp | 522×640 | 30,684 | 30KB | 가지에 앉아 내려봄 |
| fox_scheme.webp | 584×640 | 30,616 | 30KB | 앞발 비비며 꾀 냄 |
| fox_step-forward.webp | 591×640 | 30,156 | 30KB | 앞으로 나섬 |
| fox_grab.webp | 576×553 | 30,430 | 30KB | 앞발로 낚아챔 |
| fox_run.webp | 640×335 | 28,934 | 30KB | 달려감 |
| meat_whole.webp | 640×282 | 26,954 | 30KB | 온전한 고기 |
| meat_fallen.webp | 576×352 | 30,336 | 30KB | 떨어진 고기 |
| meat_taken.webp | 640×518 | 26,354 | 30KB | 들려 가는 고기 |

## 방법

- 생성: TU 직접 생성 (meat_taken) + 서브에이전트 5팀 (배경 2장, 사자 5포즈, 곰 5포즈, 여우 6포즈, meat_whole, meat_fallen). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 21장 ALL PASS.
- 합성 확인: bg-01 + fox_perch + lion_roar + bear_growl + meat_whole — 가장자리 깨끗, 흰 후광 없음.
