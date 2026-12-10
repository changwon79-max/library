# A30 The Farmer and the Stork — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 19장 (guide.md 일러스트 명세 19장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **farmer (농부)**: A16 농부와 같은 갈색 수염, 밀짚모자, 초록 셔츠, 갈색 멜빵바지와 장화. 포즈 5장 — idle, sow, cross, fold-arms, shake-head.
- **stork (황새)**: A18 황새와 같은 하얀 몸, 검은 날개 끝, 긴 주황 다리와 긴 주황 부리, 큰 친근한 눈. 포즈 6장 — idle, fly, trapped, beg, sad, flap.
- **cranes (두루미 떼)**: 회색 날개를 가진 두루미 세 마리 무리, 긴 다리와 부리. 포즈 4장 — watch, eat, trapped, flap.

## 사물

- **net (그물)**: 상태 2장 — spread (펼쳐진 그물), caught (덮인 그물).

## 배경

- **bg-01.webp**: 멀리 나무가 보이는 넓은 들판. 나무와 풀밭이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 진흙 들판. 진흙 밭이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 96,558 | 150KB | 넓은 들판 (RGB) |
| bg-02.webp | 1280×853 | 67,598 | 150KB | 진흙 들판 (RGB) |
| farmer_idle.webp | 269×640 | 29,830 | 30KB | 서 있음 |
| farmer_sow.webp | 415×640 | 29,732 | 30KB | 씨 뿌림 |
| farmer_cross.webp | 329×640 | 29,848 | 30KB | 화냄 |
| farmer_fold-arms.webp | 285×640 | 28,300 | 30KB | 팔짱 낌 |
| farmer_shake-head.webp | 338×640 | 30,454 | 30KB | 고개 저음 |
| stork_idle.webp | 322×640 | 29,360 | 30KB | 서 있음 |
| stork_fly.webp | 512×415 | 30,666 | 30KB | 날아감 |
| stork_trapped.webp | 251×448 | 30,622 | 30KB | 그물에 걸림 |
| stork_beg.webp | 602×640 | 30,380 | 30KB | 애원함 |
| stork_sad.webp | 495×640 | 30,520 | 30KB | 슬픔 |
| stork_flap.webp | 384×351 | 30,444 | 30KB | 날개 퍼덕임 |
| cranes_watch.webp | 384×321 | 30,562 | 30KB | 지켜봄 |
| cranes_eat.webp | 448×269 | 30,582 | 30KB | 씨 쪼아 먹음 |
| cranes_trapped.webp | 256×179 | 28,744 | 30KB | 그물에 걸림 |
| cranes_flap.webp | 384×256 | 30,416 | 30KB | 날개 퍼덕임 |
| net_spread.webp | 320×192 | 30,576 | 30KB | 펼쳐진 그물 |
| net_caught.webp | 320×190 | 30,684 | 30KB | 덮인 그물 |

## 방법

- 생성: TU 직접 재생성 (그물 2상태 — 처음 생성된 알록달록한 그물을 갈색 밧줄 그물로 교체) + 서브에이전트 5팀 (배경 2장, 농부 5포즈, 황새 6포즈, 두루미 떼 4포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 19장 ALL PASS.
- 합성 확인: bg-02 + farmer_fold-arms + stork_trapped + cranes_trapped + net_caught — 가장자리 깨끗, 흰 후광 없음.
