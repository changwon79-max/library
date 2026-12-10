# A27 The Eagle and the Jackdaw — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 24장 (guide.md 일러스트 명세 24장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **eagle (독수리)**: 금빛 갈색 깃털의 큰 독수리, 노란 부리와 발톱, 큰 친근한 눈. 포즈 4장 — soar, swoop, carry, proud.
- **jackdaw (갈까마귀)**: 작은 회색 갈까마귀, 검은 부리, 큰 친근한 눈. 포즈 6장 — watch, fluff, swoop, tangled, sad, happy.
- **lamb (어린 양)**: A12·A15와 같은 작고 하얀 어린 양, 분홍 귀와 코. 포즈 2장 — idle, carried.
- **ram (숫양)**: 두껍고 곱슬곱슬한 하얀 털, 굽은 큰 뿔의 큰 숫양. 포즈 2장 — idle, stare.
- **shepherd (목동)**: 갈색 수염, 크림색 튜닉, 나무 지팡이를 든 친절한 목동. 포즈 3장 — find, laugh, carry.
- **children (아이들)**: 목동의 아이들 무리. 포즈 1장 — play.

## 사물

- **wool (양털)**: 상태 3장 — clean (깨끗한 양털 뭉치), tangled (엉킨 양털), free (풀린 양털).

## 배경

- **bg-01.webp**: 초록 초원. 풀밭과 꽃이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 늙은 참나무 가지. 굵은 가지와 잎이 위쪽에, 파란 하늘이 펼쳐진 빈 장소. 인물·동물 없음.
- **bg-03.webp**: 목동의 정원. 꽃과 울타리가 양쪽에 있고 가운데 빈 잔디 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 110,294 | 150KB | 초록 초원 (RGB) |
| bg-02.webp | 1280×853 | 64,498 | 150KB | 참나무 가지 (RGB) |
| bg-03.webp | 1280×853 | 105,796 | 150KB | 목동의 정원 (RGB) |
| eagle_soar.webp | 512×354 | 30,628 | 30KB | 날개 펴고 활공함 |
| eagle_swoop.webp | 410×576 | 29,906 | 30KB | 급강하함 |
| eagle_carry.webp | 576×354 | 30,132 | 30KB | 발톱으로 들고 날음 |
| eagle_proud.webp | 448×377 | 29,920 | 30KB | 가슴 펴고 자랑스러워함 |
| jackdaw_watch.webp | 456×640 | 28,354 | 30KB | 지켜봄 |
| jackdaw_fluff.webp | 543×640 | 30,484 | 30KB | 깃털 부풀림 |
| jackdaw_swoop.webp | 512×459 | 30,164 | 30KB | 급강하함 |
| jackdaw_tangled.webp | 408×448 | 30,470 | 30KB | 엉켜 버둥거림 |
| jackdaw_sad.webp | 434×640 | 30,076 | 30KB | 시무룩함 |
| jackdaw_happy.webp | 640×526 | 30,076 | 30KB | 기뻐함 |
| lamb_idle.webp | 520×640 | 30,280 | 30KB | 서 있음 |
| lamb_carried.webp | 434×640 | 30,388 | 30KB | 들려 감 |
| ram_idle.webp | 499×576 | 30,332 | 30KB | 서 있음 |
| ram_stare.webp | 467×576 | 30,010 | 30KB | 빤히 쳐다봄 |
| shepherd_find.webp | 368×576 | 30,134 | 30KB | 몸 숙여 발견함 |
| shepherd_laugh.webp | 296×640 | 30,324 | 30KB | 웃음 |
| shepherd_carry.webp | 250×640 | 30,266 | 30KB | 두 손으로 안아 듦 |
| children_play.webp | 448×287 | 30,546 | 30KB | 함께 놂 |
| wool_clean.webp | 635×640 | 30,350 | 30KB | 깨끗한 양털 뭉치 |
| wool_tangled.webp | 512×447 | 30,100 | 30KB | 엉킨 양털 |
| wool_free.webp | 512×384 | 30,400 | 30KB | 풀린 양털 |

## 방법

- 생성: TU 직접 생성 (아이들 1포즈, 양털 3상태) + 서브에이전트 5팀 (배경 3장, 독수리 4포즈, 갈까마귀 6포즈, 어린 양·숫양 각 2포즈, 목동 3포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 24장 ALL PASS.
- 합성 확인: bg-01 + eagle_carry + lamb_carried + ram_idle + jackdaw_tangled — 가장자리 깨끗, 흰 후광 없음.
