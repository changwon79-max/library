# A23 The Wolf and the Kid — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 24장 (guide.md 일러스트 명세 24장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **wolf (늑대)**: A02·A12·A15와 같은 회색 늑대, 덥수룩한 회색 털, 호박색 눈, 뾰족한 귀. 포즈 6장 — idle, knock, sweet-talk, push, growl, walk-away.
- **kid (염소 새끼)**: 작은 하얀 염소, 작은 뿔, 분홍 코, 큰 친근한 눈. 포즈 6장 — idle, lock-door, play, peek, shout, safe.
- **mum (어미 염소)**: 하얀 어미 염소, 굽은 뿔, 분홍 코, 큰 친근한 눈. 포즈 6장 — idle, tidy, warn, return, smile, praise.

## 사물

- **door (문)**: 상태 4장 — unlocked (열린 문), locked (자물쇠 잠긴 문), pushed (밀려 흔들리는 문), held (굳게 버티는 문).

## 배경

- **bg-01.webp**: 아늑한 오두막 내부. 벽난로와 가구가 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 오두막이 보이는 숲 공터. 작은 오두막이 한쪽에, 나무와 풀밭이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 101,826 | 150KB | 오두막 내부 (RGB) |
| bg-02.webp | 1280×960 | 140,976 | 150KB | 오두막 보이는 숲 공터 (RGB) |
| wolf_idle.webp | 359×512 | 30,100 | 30KB | 서 있음 |
| wolf_knock.webp | 468×576 | 29,684 | 30KB | 앞발 들어 두드림 |
| wolf_sweet-talk.webp | 387×640 | 30,714 | 30KB | 달콤하게 속삭임 |
| wolf_push.webp | 576×396 | 30,434 | 30KB | 어깨로 밂 |
| wolf_growl.webp | 288×512 | 30,410 | 30KB | 으르렁거림 |
| wolf_walk-away.webp | 640×401 | 30,070 | 30KB | 돌아서 걸어감 |
| kid_idle.webp | 500×640 | 30,258 | 30KB | 서 있음 |
| kid_lock-door.webp | 351×640 | 28,150 | 30KB | 앞발로 잠금 |
| kid_play.webp | 489×640 | 30,330 | 30KB | 뛰어놈 |
| kid_peek.webp | 640×545 | 30,050 | 30KB | 엿봄 |
| kid_shout.webp | 484×640 | 30,556 | 30KB | 외침 |
| kid_safe.webp | 640×462 | 29,378 | 30KB | 안심하고 웃음 |
| mum_idle.webp | 535×640 | 30,676 | 30KB | 서 있음 |
| mum_tidy.webp | 472×576 | 30,546 | 30KB | 빗자루로 청소함 |
| mum_warn.webp | 439×640 | 30,204 | 30KB | 앞발 들어 당부함 |
| mum_return.webp | 448×381 | 30,500 | 30KB | 풀 들고 돌아옴 |
| mum_smile.webp | 482×640 | 30,406 | 30KB | 미소 지음 |
| mum_praise.webp | 418×640 | 30,652 | 30KB | 앞발 들어 칭찬함 |
| door_unlocked.webp | 418×640 | 27,662 | 30KB | 열린 문 |
| door_locked.webp | 433×640 | 30,366 | 30KB | 자물쇠 잠긴 문 |
| door_pushed.webp | 384×358 | 30,718 | 30KB | 밀려 흔들리는 문 |
| door_held.webp | 471×640 | 30,686 | 30KB | 굳게 버티는 문 |

## 방법

- 생성: TU 직접 생성 (문 4상태) + 서브에이전트 5팀 (배경 2장, 늑대 6포즈, 염소 새끼 6포즈, 어미 염소 6포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 24장 ALL PASS.
- 합성 확인: bg-02 + wolf_knock + door_locked + kid_peek — 가장자리 깨끗, 흰 후광 없음.
