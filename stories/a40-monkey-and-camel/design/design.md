# A40 The Monkey and the Camel — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 17장 (guide.md 일러스트 명세 17장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **monkey (원숭이)**: 작은 원숭이, 갈색 털, 연한 얼굴과 배, 긴 꼬리, 큰 친근한 눈. 포즈 4장 — idle, dance, bow, clap.
- **camel (낙타)**: 긴 다리와 혹을 가진 낙타, 모래빛 털, 큰 친근한 눈. 포즈 6장 — idle, jealous, walk, dance-clumsy, sad, leave.
- **parrot (앵무새)**: 화려한 깃털의 앵무새, 빨강·초록·파랑 깃털, 큰 친근한 눈. 포즈 2장 — flap-wings, cheer.

## 사물

- **berry-cakes (베리 케이크)**: 상태 2장 — whole (온전한 케이크), spilled (쏟아진 케이크).
- **benches (벤치)**: 상태 2장 — upright (바로 선 벤치), knocked-over (넘어진 벤치).

## 배경

- **bg-01.webp**: 파티 장식이 있는 숲속 공터. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 106,698 | 150KB | 파티 숲 공터 (RGB) |
| monkey_idle.webp | 516×640 | 30,114 | 30KB | 서 있음 |
| monkey_dance.webp | 507×576 | 29,976 | 30KB | 춤춤 |
| monkey_bow.webp | 640×509 | 30,522 | 30KB | 인사함 |
| monkey_clap.webp | 444×576 | 30,162 | 30KB | 박수 침 |
| camel_idle.webp | 357×640 | 30,600 | 30KB | 서 있음 |
| camel_jealous.webp | 512×496 | 29,876 | 30KB | 질투함 |
| camel_walk.webp | 461×512 | 30,488 | 30KB | 걸음 |
| camel_dance-clumsy.webp | 474×640 | 30,708 | 30KB | 서툴게 춤춤 |
| camel_sad.webp | 388×640 | 30,618 | 30KB | 슬픔 |
| camel_leave.webp | 462×640 | 30,600 | 30KB | 떠남 |
| parrot_flap-wings.webp | 448×355 | 30,710 | 30KB | 날개 퍼덕임 |
| parrot_cheer.webp | 320×308 | 29,180 | 30KB | 응원함 |
| berry-cakes_whole.webp | 512×341 | 29,868 | 30KB | 온전한 케이크 |
| berry-cakes_spilled.webp | 512×294 | 30,674 | 30KB | 쏟아진 케이크 |
| benches_upright.webp | 576×299 | 30,398 | 30KB | 바로 선 벤치 |
| benches_knocked-over.webp | 640×335 | 30,204 | 30KB | 넘어진 벤치 |

## 방법

- 생성: 서브에이전트 5팀 (배경 1장, 원숭이 4포즈, 낙타 6포즈, 앵무새 2포즈, 케이크 2상태, 벤치 2상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 17장 ALL PASS.
- 합성 확인: bg-01 + monkey_dance + camel_dance-clumsy + parrot_cheer — 가장자리 깨끗, 흰 후광 없음.
