# A31 The Sheep and the Pig — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 22장 (guide.md 일러스트 명세 22장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **sheep (양)**: A12 양과 같은 복슬복슬한 흰 양, 작은 검은 다리, 분홍 코, 큰 친근한 눈. 포즈 5장 — idle, show-wool, puzzled, sad, smile.
- **pig (돼지)**: 분홍 돼지, 둥근 몸, 말린 꼬리, 큰 친근한 눈. 포즈 6장 — idle, roll-mud, cry, squeal, sad, explain.
- **farmer (농부)**: A16·A30 농부와 같은 갈색 수염, 밀짚모자, 초록 셔츠, 갈색 멜빵바지와 장화. 포즈 4장 — idle, hold-rope, walk, lead.

## 사물

- **rope (밧줄)**: 상태 3장 — coiled (감긴 밧줄), held (든 밧줄), tied (묶인 밧줄).
- **mud (진흙)**: 상태 2장 — clean (깨끗한 땅), muddy (진흙 웅덩이).

## 배경

- **bg-01.webp**: 햇살 좋은 농장 우리. 울타리와 풀밭이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 문이 있는 농장 길. 울타리와 문이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 77,922 | 150KB | 햇살 좋은 농장 우리 (RGB) |
| bg-02.webp | 1280×853 | 84,392 | 150KB | 문이 있는 농장 길 (RGB) |
| sheep_idle.webp | 572×640 | 30,372 | 30KB | 서 있음 |
| sheep_show-wool.webp | 387×640 | 28,256 | 30KB | 털 자랑함 |
| sheep_puzzled.webp | 590×640 | 30,358 | 30KB | 어리둥절함 |
| sheep_sad.webp | 592×640 | 30,146 | 30KB | 슬픔 |
| sheep_smile.webp | 489×640 | 30,096 | 30KB | 웃음 |
| pig_idle.webp | 568×640 | 29,968 | 30KB | 서 있음 |
| pig_roll-mud.webp | 512×360 | 30,430 | 30KB | 진흙에서 뒹굼 |
| pig_cry.webp | 507×640 | 30,198 | 30KB | 울음 |
| pig_squeal.webp | 540×640 | 30,296 | 30KB | 꽥 소리 지름 |
| pig_sad.webp | 640×637 | 30,574 | 30KB | 슬픔 |
| pig_explain.webp | 448×640 | 29,140 | 30KB | 설명함 |
| farmer_idle.webp | 260×640 | 30,156 | 30KB | 서 있음 |
| farmer_hold-rope.webp | 293×640 | 29,712 | 30KB | 밧줄 듦 |
| farmer_walk.webp | 363×640 | 30,396 | 30KB | 걸음 |
| farmer_lead.webp | 359×576 | 30,320 | 30KB | 끌고 감 |
| rope_coiled.webp | 576×364 | 30,628 | 30KB | 감긴 밧줄 |
| rope_held.webp | 640×372 | 24,070 | 30KB | 든 밧줄 |
| rope_tied.webp | 216×640 | 27,854 | 30KB | 묶인 밧줄 |
| mud_clean.webp | 640×393 | 29,932 | 30KB | 깨끗한 땅 |
| mud_muddy.webp | 512×390 | 30,252 | 30KB | 진흙 웅덩이 |

## 방법

- 생성: TU 직접 재생성 (farmer_lead — 밧줄이 잘려 다시 생성) + 서브에이전트 6팀 (배경 2장, 양 5포즈, 돼지 6포즈, 농부 4포즈, 밧줄 3상태, 진흙 2상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 22장 ALL PASS.
- 합성 확인: bg-01 + sheep_idle + pig_roll-mud + farmer_hold-rope — 가장자리 깨끗, 흰 후광 없음.
