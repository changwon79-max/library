# A19 The Ant and the Dove — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-09 · 이미지 23장 (guide.md 일러스트 명세 23장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **ant (개미)**: 작은 갈색 개미, 동그란 머리와 몸통, 여섯 다리, 더듬이, 큰 친근한 눈. 포즈 10장 — idle, walk, drink, fall, swim, climb, thank, bite, happy, watch.
- **dove (비둘기)**: 하얀 깃털의 온순한 비둘기, 분홍 부리와 발, 큰 친근한 눈. 포즈 5장 — idle, watch, drop-leaf, fly, happy.
- **hunter (사냥꾼)**: 초록 옷과 모자를 쓴 남자, 그물과 막대기를 듦. 포즈 2장 — creep-hold-net, yelp.

## 사물

- **leaf (나뭇잎)**: 상태 2장 — on-tree (가지에 달린 큰 초록 잎), floating (물에 떠 있는 잎).
- **net (그물)**: 상태 2장 — held (펼쳐 든 그물), dropped (바닥에 떨어진 그물).

## 배경

- **bg-01.webp**: 큰 나무가 있는 시냇가. 파란 시냇물과 초록 풀밭, 큰 나무가 한쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 탁 트인 파란 하늘. 하얀 구름과 아래쪽 초록 언덕이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 93,976 | 150KB | 큰 나무 있는 시냇가 (RGB) |
| bg-02.webp | 1280×853 | 95,758 | 150KB | 탁 트인 파란 하늘 (RGB) |
| ant_idle.webp | 429×512 | 30,626 | 30KB | 서 있음 |
| ant_walk.webp | 576×488 | 30,322 | 30KB | 걸음 |
| ant_drink.webp | 576×489 | 30,644 | 30KB | 고개 숙여 물 마심 |
| ant_fall.webp | 448×394 | 30,598 | 30KB | 미끄러져 떨어짐 |
| ant_swim.webp | 512×421 | 30,502 | 30KB | 헤엄침 |
| ant_climb.webp | 300×576 | 30,556 | 30KB | 기어오름 |
| ant_thank.webp | 315×640 | 29,078 | 30KB | 앞다리 모아 감사함 |
| ant_bite.webp | 576×428 | 30,336 | 30KB | 무는 자세 |
| ant_happy.webp | 374×640 | 30,580 | 30KB | 기뻐함 |
| ant_watch.webp | 330×640 | 30,534 | 30KB | 걱정스럽게 지켜봄 |
| dove_idle.webp | 532×640 | 29,564 | 30KB | 앉아 있음 |
| dove_watch.webp | 626×640 | 28,814 | 30KB | 아래를 지켜봄 |
| dove_drop-leaf.webp | 640×619 | 30,212 | 30KB | 잎을 떨어뜨림 |
| dove_fly.webp | 640×444 | 29,468 | 30KB | 날개 펴고 날음 |
| dove_happy.webp | 512×500 | 30,346 | 30KB | 기뻐함 |
| hunter_creep-hold-net.webp | 382×512 | 30,274 | 30KB | 그물 들고 살금살금 다가감 |
| hunter_yelp.webp | 468×640 | 30,152 | 30KB | 발 들고 비명 지름 |
| leaf_on-tree.webp | 465×640 | 27,670 | 30KB | 가지에 달린 큰 잎 |
| leaf_floating.webp | 640×579 | 30,486 | 30KB | 물에 떠 있는 잎 |
| net_held.webp | 414×640 | 29,548 | 30KB | 펼쳐 든 그물 |
| net_dropped.webp | 320×211 | 30,606 | 30KB | 떨어진 그물 |

## 방법

- 생성: TU 직접 생성 (leaf_floating, net_held, net_dropped) + 서브에이전트 5팀 (배경 2장, 개미 10포즈, 비둘기 5포즈, 사냥꾼 2포즈, leaf_on-tree). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 23장 ALL PASS.
- 합성 확인: bg-01 + dove_watch + leaf_floating + ant_climb — 가장자리 깨끗, 흰 후광 없음.
