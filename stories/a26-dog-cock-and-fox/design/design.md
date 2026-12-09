# A26 The Dog, the Cock and the Fox — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 22장 (guide.md 일러스트 명세 22장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **dog (개)**: 갈색 중형 개, 늘어진 귀, 빨간 목걸이, 큰 친근한 눈. 포즈 5장 — idle, walk, sleep, growl, wag-tail.
- **cock (수탉)**: 붉은 볏, 화려한 깃털, 큰 친근한 눈. 포즈 8장 — idle, fly-up, perch, crow, think, happy, smile, walk.
- **fox (여우)**: A04·A11·A18·A20과 같은 주황 여우, 하얀 가슴, 끝이 하얀 풍성한 꼬리, 큰 친근한 눈. 포즈 6장 — idle, creep, hungry, flatter, peer, flee.

## 사물

- 없음 (guide.md 사물 시트: 없음).

## 배경

- **bg-01.webp**: 햇살 시골길. 흙길이 가운데를 지나고 풀밭과 꽃이 양쪽에 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 큰 나무. 굵은 나무줄기와 높은 가지가 한쪽에, 풀밭이 펼쳐진 빈 장소. 인물·동물 없음.
- **bg-03.webp**: 숲 가장자리. 나무와 덤불이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 145,862 | 150KB | 햇살 시골길 (RGB) |
| bg-02.webp | 1280×960 | 66,538 | 150KB | 큰 나무 (RGB) |
| bg-03.webp | 1280×960 | 119,862 | 150KB | 숲 가장자리 (RGB) |
| dog_idle.webp | 640×619 | 30,274 | 30KB | 서 있음 |
| dog_walk.webp | 640×551 | 30,100 | 30KB | 걸음 |
| dog_sleep.webp | 640×600 | 30,140 | 30KB | 웅크려 잠 |
| dog_growl.webp | 455×640 | 30,578 | 30KB | 으르렁거림 |
| dog_wag-tail.webp | 562×576 | 29,798 | 30KB | 꼬리 흔듦 |
| cock_idle.webp | 446×640 | 30,196 | 30KB | 서 있음 |
| cock_fly-up.webp | 384×371 | 30,440 | 30KB | 날아오름 |
| cock_perch.webp | 427×512 | 30,674 | 30KB | 가지에 앉음 |
| cock_crow.webp | 391×512 | 29,950 | 30KB | 목 빼고 울음 |
| cock_think.webp | 419×640 | 30,234 | 30KB | 생각함 |
| cock_happy.webp | 385×448 | 30,266 | 30KB | 기뻐함 |
| cock_smile.webp | 375×384 | 30,190 | 30KB | 미소 지음 |
| cock_walk.webp | 440×448 | 30,624 | 30KB | 걸음 |
| fox_idle.webp | 478×640 | 30,032 | 30KB | 서 있음 |
| fox_creep.webp | 576×372 | 30,280 | 30KB | 살금살금 다가감 |
| fox_hungry.webp | 548×640 | 30,476 | 30KB | 배고파 입맛 다심 |
| fox_flatter.webp | 594×640 | 30,410 | 30KB | 달콤하게 아첨함 |
| fox_peer.webp | 640×602 | 29,948 | 30KB | 들여다봄 |
| fox_flee.webp | 640×377 | 30,036 | 30KB | 놀라 도망침 |

## 방법

- 생성: TU 직접 생성 (여우 peer·flee) + 서브에이전트 5팀 (배경 3장, 개 5포즈, 수탉 8포즈, 여우 4포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물은 rembg u2netp 투명 배경 + webp ≤30KB. 22장 ALL PASS (중단 후 남은 15장만 이어서 처리).
- 합성 확인: bg-02 + cock_perch + dog_growl + fox_peer — 가장자리 깨끗, 흰 후광 없음.
