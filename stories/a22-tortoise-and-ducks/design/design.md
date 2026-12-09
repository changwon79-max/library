# A22 The Tortoise and the Ducks — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 19장 (guide.md 일러스트 명세 19장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **tortoise (거북이)**: 작은 초록 등껍질, 연한 초록 몸, 큰 친근한 눈. 포즈 6장 — idle, watch, hold-stick, proud, fall, sorry.
- **ducks (오리 두 마리)**: 하얀 깃털, 노란 부리와 발, 큰 친근한 눈의 오리 두 마리. 포즈 4장 — idle, fly, carry, land.
- **villagers (마을 사람들)**: 알록달록한 옷을 입은 마을 사람 무리. 포즈 3장 — idle, point, cheer.

## 사물

- **stick (막대기)**: 상태 3장 — brought (가져온 막대기), held (물고 있는 막대기), dropped (떨어진 막대기).

## 배경

- **bg-01.webp**: 풀밭 연못. 파란 연못과 초록 풀밭, 갈대가 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 마을 하늘. 아래쪽 작은 마을 지붕들과 넓은 파란 하늘이 있는 빈 장소. 인물·동물 없음.
- **bg-03.webp**: 부드러운 풀밭 착지 자리. 초록 풀과 꽃, 나무가 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 115,546 | 150KB | 풀밭 연못 (RGB) |
| bg-02.webp | 1280×960 | 55,752 | 150KB | 마을 하늘 (RGB) |
| bg-03.webp | 1280×960 | 126,000 | 150KB | 부드러운 풀밭 (RGB) |
| tortoise_idle.webp | 640×576 | 29,984 | 30KB | 서 있음 |
| tortoise_watch.webp | 454×640 | 29,990 | 30KB | 하늘 올려봄 |
| tortoise_hold-stick.webp | 640×451 | 29,688 | 30KB | 입으로 막대기 물고 매달림 |
| tortoise_proud.webp | 610×640 | 29,958 | 30KB | 가슴 펴고 자랑스러워함 |
| tortoise_fall.webp | 640×622 | 30,694 | 30KB | 떨어짐 |
| tortoise_sorry.webp | 640×542 | 29,992 | 30KB | 고개 숙여 후회함 |
| ducks_idle.webp | 511×512 | 30,302 | 30KB | 나란히 서 있음 |
| ducks_fly.webp | 640×309 | 30,536 | 30KB | 나란히 날음 |
| ducks_carry.webp | 640×265 | 29,250 | 30KB | 부리로 막대기 양끝 물고 날음 |
| ducks_land.webp | 576×316 | 30,494 | 30KB | 날개 펴고 착지함 |
| villagers_idle.webp | 384×235 | 30,454 | 30KB | 모여 서 있음 |
| villagers_point.webp | 384×257 | 30,160 | 30KB | 하늘 가리킴 |
| villagers_cheer.webp | 384×246 | 29,892 | 30KB | 손 들고 환호함 |
| stick_brought.webp | 640×174 | 24,472 | 30KB | 가져온 막대기 |
| stick_held.webp | 640×155 | 22,678 | 30KB | 물고 있는 막대기 |
| stick_dropped.webp | 576×457 | 30,334 | 30KB | 떨어진 막대기 |

## 방법

- 생성: TU 직접 생성 (막대기 3상태) + 서브에이전트 4팀 (배경 3장, 거북이 6포즈, 오리 4포즈, 마을 사람들 3포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 19장 ALL PASS.
- 합성 확인: bg-02 + ducks_carry + tortoise_hold-stick + villagers_point — 가장자리 깨끗, 흰 후광 없음.
