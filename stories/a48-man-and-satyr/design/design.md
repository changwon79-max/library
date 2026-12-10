# A48 The Man and the Satyr — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 14장 (guide.md 일러스트 명세 14장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **man (남자)**: 짧은 갈색 머리, 파란 여행 옷, 갈색 벨트와 신발 (A32/A44 첫 번째 여행자와 동일 외형). 포즈 5장 — idle, walk, blow-hands, blow-soup, leave.
- **satyr (사티로스)**: 곱슬 갈색 머리, 작은 뿔, 털 많은 염소 다리와 발굽, 초록 잎 조끼, 큰 친근한 눈. 포즈 6장 — idle, smile, lead, stand, point-away, frown.

## 배경

- **bg-01.webp**: 추운 어두운 숲. 인물·동물 없음.
- **bg-02.webp**: 숲 속 동굴 입구. 인물·동물 없음.
- **bg-03.webp**: 불이 있는 따뜻한 동굴 안. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 123,988 | 150KB | 추운 숲 (RGB) |
| bg-02.webp | 1280×853 | 140,638 | 150KB | 동굴 입구 (RGB) |
| bg-03.webp | 1280×853 | 99,606 | 150KB | 동굴 안 (RGB) |
| man_idle.webp | 214×640 | 29,878 | 30KB | 서 있음 |
| man_walk.webp | 266×640 | 29,222 | 30KB | 걸음 |
| man_blow-hands.webp | 244×640 | 30,516 | 30KB | 손에 입김 |
| man_blow-soup.webp | 277×640 | 29,236 | 30KB | 수프 불기 |
| man_leave.webp | 348×640 | 27,904 | 30KB | 떠남 |
| satyr_idle.webp | 289×576 | 30,714 | 30KB | 서 있음 |
| satyr_smile.webp | 340×512 | 30,390 | 30KB | 미소 |
| satyr_lead.webp | 350×512 | 30,100 | 30KB | 안내 |
| satyr_stand.webp | 265×512 | 29,930 | 30KB | 일어섬 |
| satyr_point-away.webp | 398×640 | 30,690 | 30KB | 나가라고 가리킴 |
| satyr_frown.webp | 261×640 | 29,856 | 30KB | 찡그림 |

## 방법

- 생성: 서브에이전트 4팀 (배경 3장, 남자 5포즈, 사티로스 6포즈). 물건처럼 나온 bg-02는 숲 속 동굴 장면으로 다시 생성. 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 14장 ALL PASS.
- 합성 확인: bg-03 + man_blow-soup + satyr_frown — 가장자리 깨끗, 흰 후광 없음.
