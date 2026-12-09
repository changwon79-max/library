# A13 Belling the Cat — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-09 · 이미지 19장 (guide.md 일러스트 명세 19장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **mice (쥐 무리)**: A05 쥐와 같은 작은 회색 쥐 무리. 큰 둥근 귀, 긴 꼬리, 분홍 코, 큰 친근한 눈. 포즈 7장 — idle, play, hide, cheer, meet, think, scared.
- **cat (고양이)**: 큰 회색 얼룩고양이, 초록 눈, 분홍 코, 아이들에게 무섭지 않게 부드럽게 표현. 포즈 4장 — sleep, chase, walk, sit.
- **old grey mouse (늙은 회색 쥐)**: 조금 크고 옅은 회색 털, 흰 수염과 눈썹, 지혜로운 표정. 포즈 2장 — speak, think.
- **young mouse (젊은 쥐)**: 중간 회색 털, 반짝이는 눈, 활발한 표정. 포즈 2장 — speak, excited.
- **smallest mouse (가장 작은 쥐)**: 아주 작은 옅은 회색 쥐, 몸에 비해 큰 귀, 분홍 코. 포즈 2장 — hide, squeak.

## 배경

- **bg-01.webp**: 오래된 집 부엌. 따뜻한 나무 바닥과 벽, 작은 쥐구멍, 햇빛 드는 창문이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 마룻바닥 아래 쥐들의 회의 장소. 둥근 나무 들보와 아늑한 등불빛, 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 90,448 | 150KB | 오래된 집 부엌 (RGB) |
| bg-02.webp | 1280×853 | 110,460 | 150KB | 마룻바닥 아래 회의 장소 (RGB) |
| mice_idle.webp | 512×285 | 30,652 | 30KB | 쥐 무리 |
| mice_play.webp | 384×264 | 30,212 | 30KB | 뛰어놀음 |
| mice_hide.webp | 640×292 | 30,666 | 30KB | 웅크려 숨음 |
| mice_cheer.webp | 512×250 | 30,428 | 30KB | 환호하며 춤춤 |
| mice_meet.webp | 512×271 | 30,440 | 30KB | 둥글게 모임 |
| mice_think.webp | 512×233 | 30,688 | 30KB | 조용히 생각함 |
| mice_scared.webp | 576×363 | 30,564 | 30KB | 겁먹고 떪 |
| cat_sleep.webp | 640×444 | 29,760 | 30KB | 웅크려 잠듦 |
| cat_chase.webp | 640×337 | 30,246 | 30KB | 쫓아 달림 |
| cat_walk.webp | 640×449 | 30,374 | 30KB | 천천히 걸음 |
| cat_sit.webp | 427×640 | 30,122 | 30KB | 앉아 있음 |
| old-grey-mouse_speak.webp | 388×640 | 30,450 | 30KB | 앞발 들고 말함 |
| old-grey-mouse_think.webp | 505×640 | 30,182 | 30KB | 턱 짚고 생각함 |
| young-mouse_speak.webp | 360×576 | 29,838 | 30KB | 앞발 들고 제안함 |
| young-mouse_excited.webp | 545×576 | 30,476 | 30KB | 신나서 뛰어오름 |
| smallest-mouse_hide.webp | 640×521 | 28,958 | 30KB | 작게 웅크려 숨음 |
| smallest-mouse_squeak.webp | 567×576 | 30,070 | 30KB | 입 벌려 찍찍 외침 |

## 방법

- 생성: TU 직접 생성 (young-mouse_excited, smallest-mouse 2장) + 서브에이전트 4팀 (배경 2장 + 쥐 무리 2장, 쥐 무리 4장, 쥐 무리 1장 + 고양이 3장, 고양이 1장 + 늙은 쥐 2장 + 젊은 쥐 1장). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터는 rembg u2netp 투명 배경 + webp ≤30KB. 19장 전수 검증 통과 (후처리 중 실행 환경 재시작으로 15장 완료 후 나머지 4장을 이어서 처리).
- 합성 확인: bg-02 + mice_meet + young-mouse_excited + old-grey-mouse_speak — 가장자리 깨끗, 흰 후광 없음.
