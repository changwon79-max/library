# A12 The Wolf in Sheep's Clothing — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘·초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-09 · 이미지 19장 (guide.md 일러스트 명세 19장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **wolf (늑대)**: A02와 같은 회색 늑대. 덥수룩한 회색 털, 호박색 눈, 교활하고 조심스러운 표정. 아이들에게 무섭지 않게 부드럽게 표현하고, 드러난 포즈에서만 작은 날카로운 이빨이 보임. 포즈 6장 — idle, plotting, wearing-coat, stalking, running, exposed.
- **sheep (양 떼)**: A02와 같은 복슬복슬한 흰 양 네 마리, 작은 검은 다리, 귀여운 얼굴. 포즈 2장 — grazing, unaware.
- **lamb (어린 양)**: 작고 하얀 어린 양, 복슬복슬한 털, 분홍 귀·코, 큰 눈. 포즈 2장 — curious, questioning.
- **shepherd (목동)**: A02와 같은 젊은 목동. 짧은 갈색 머리, 큰 갈색 눈, 갈색 벨트와 샌들을 한 크림색 튜닉, 나무 목동 지팡이. 포즈 3장 — examining, chasing, protective.
- **wool-coat (양털 옷)**: 복슬복슬한 흰 양털로 만든 옷. 상태 3장 — discarded, worn, lifted.

## 배경

- **bg-01.webp**: 초록 들판. 언덕과 울타리, 나무가 있는 목초지 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 버려진 양털 옷을 찾는 들판 가장자리. 덤불과 울타리 옆 빈 땅이 가운데에 있는 빈 장소. 양털 옷은 사물 레이어로 따로 올림. 인물·동물 없음.
- **bg-03.webp**: 양 떼가 풀을 뜯는 구역. 넓은 초록 목초지와 울타리, 그늘 나무가 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 127,490 | 150KB | 초록 들판 (RGB) |
| bg-02.webp | 1280×960 | 134,020 | 150KB | 들판 가장자리 (RGB) |
| bg-03.webp | 1280×960 | 108,198 | 150KB | 목초지 (RGB) |
| wolf_idle.webp | 334×576 | 30,632 | 30KB |  |
| wolf_plotting.webp | 478×576 | 29,566 | 30KB | 꾀를 생각함 |
| wolf_wearing-coat.webp | 309×640 | 30,052 | 30KB | 양털 옷을 입음 |
| wolf_stalking.webp | 576×433 | 30,606 | 30KB | 양털 옷 입고 살금살금 |
| wolf_running.webp | 640×347 | 29,828 | 30KB | 옆모습 질주 |
| wolf_exposed.webp | 328×576 | 30,348 | 30KB | 옷이 들려 늑대 정체 드러남 |
| sheep_grazing.webp | 640×260 | 29,870 | 30KB | 양 네 마리 풀 뜯음 |
| sheep_unaware.webp | 576×375 | 30,656 | 30KB | 양 네 마리 눈치 못 챔 |
| lamb_curious.webp | 458×640 | 28,664 | 30KB | 호기심 어린 표정 |
| lamb_questioning.webp | 505×640 | 30,092 | 30KB | 고개 갸웃하며 물음 |
| shepherd_examining.webp | 346×640 | 30,506 | 30KB | 지팡이 짚고 자세히 봄 |
| shepherd_chasing.webp | 311×512 | 30,292 | 30KB | 지팡이 들고 쫓음 |
| shepherd_protective.webp | 418×576 | 29,958 | 30KB | 양을 지키듯 팔 벌림 |
| wool-coat_discarded.webp | 640×415 | 29,984 | 30KB | 땅에 버려진 양털 옷 |
| wool-coat_worn.webp | 640×607 | 30,154 | 30KB | 입은 모양의 양털 옷 |
| wool-coat_lifted.webp | 626×640 | 30,078 | 30KB | 들춰진 양털 옷 |

## 방법

- 생성: TU 직접 생성 (양털 옷 3장 + lamb_questioning 재생성 1장) + 서브에이전트 4팀 (배경 3장 + 늑대 1장, 늑대 4장, 늑대 1장 + 양 떼 2장 + 어린 양 1장, 어린 양 1장 + 목동 3장). 전 장 TU가 직접 눈으로 확인. lamb_questioning 첫 버전은 몸이 잘린 클로즈업이라 버리고 전신으로 다시 만듦.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB. 19장 ALL PASS.
- 합성 확인: bg-03 + wolf_stalking + sheep_unaware + lamb_curious + shepherd_examining — 가장자리 깨끗, 흰 후광 없음.
