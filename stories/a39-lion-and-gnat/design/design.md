# A39 The Lion and the Gnat — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 22장 (guide.md 일러스트 명세 22장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **lion (사자)**: 황금빛 털, 크고 풍성한 갈색 갈기, 둥근 귀, 큰 친근한 눈, 갈색 술 꼬리 (A20/A35와 동일 외형). 포즈 7장 — sleep, idle, laugh, roar, swipe, hurt, wake.
- **gnat (각다귀)**: 작고 귀여운 각다귀, 작은 둥근 노란 몸, 투명한 날개 두 장, 더듬이, 큰 친근한 눈 (A29와 동일 외형). 포즈 8장 — fly, buzz, sting, dodge, hover, boast, struggle, caught.
- **spider (거미)**: 작은 거미, 둥근 몸, 다리 여덟 개, 큰 친근한 눈. 포즈 2장 — idle, catch.

## 사물

- **spider-web (거미줄)**: 상태 2장 — intact (멀쩡한 거미줄), caught (잡힌 모습의 거미줄).

## 배경

- **bg-01.webp**: 아카시아 나무가 있는 사바나. 인물·동물 없음.
- **bg-02.webp**: 탁 트인 사바나 하늘. 인물·동물 없음.
- **bg-03.webp**: 사바나 풀 속 거미줄 자리. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 95,856 | 150KB | 아카시아 사바나 (RGB) |
| bg-02.webp | 1280×853 | 76,222 | 150KB | 사바나 하늘 (RGB) |
| bg-03.webp | 1280×960 | 97,808 | 150KB | 풀 속 거미줄 자리 (RGB) |
| lion_sleep.webp | 640×421 | 29,262 | 30KB | 잠듦 |
| lion_idle.webp | 525×640 | 30,152 | 30KB | 서 있음 |
| lion_laugh.webp | 437×640 | 30,474 | 30KB | 웃음 |
| lion_roar.webp | 476×512 | 30,636 | 30KB | 포효함 |
| lion_swipe.webp | 497×576 | 30,452 | 30KB | 발 휘두름 |
| lion_hurt.webp | 472×640 | 30,454 | 30KB | 아파함 |
| lion_wake.webp | 506×576 | 30,692 | 30KB | 깨어남 |
| gnat_fly.webp | 576×438 | 30,590 | 30KB | 날아감 |
| gnat_buzz.webp | 468×640 | 28,350 | 30KB | 윙윙거림 |
| gnat_sting.webp | 576×450 | 30,266 | 30KB | 쏨 |
| gnat_dodge.webp | 640×419 | 30,116 | 30KB | 피함 |
| gnat_hover.webp | 640×565 | 29,580 | 30KB | 떠 있음 |
| gnat_boast.webp | 640×482 | 30,346 | 30KB | 자랑함 |
| gnat_struggle.webp | 407×448 | 30,526 | 30KB | 몸부림침 |
| gnat_caught.webp | 640×397 | 28,718 | 30KB | 잡힘 |
| spider_idle.webp | 640×459 | 28,982 | 30KB | 서 있음 |
| spider_catch.webp | 448×296 | 30,326 | 30KB | 잡으러 옴 |
| spider-web_intact.webp | 320×318 | 30,270 | 30KB | 멀쩡한 거미줄 |
| spider-web_caught.webp | 256×249 | 30,494 | 30KB | 잡힌 거미줄 |

## 방법

- 생성: 서브에이전트 6팀 (배경 3장, 사자 7포즈, 각다귀 8포즈, 거미 2포즈, 거미줄 2상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 22장 ALL PASS.
- 합성 확인: bg-01 + lion_roar + gnat_boast — 가장자리 깨끗, 흰 후광 없음.
