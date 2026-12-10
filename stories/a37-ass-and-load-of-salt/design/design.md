# A37 The Ass and the Load of Salt — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 18장 (guide.md 일러스트 명세 18장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **ass (당나귀)**: 회색 털과 긴 귀를 가진 당나귀, 연한 배와 주둥이, 큰 친근한 눈. 포즈 6장 — idle, walk, slip, smug, careful, struggle.
- **merchant (상인)**: 짧은 갈색 수염, 모자와 앞치마를 두른 상인, 갈색 바지와 신발. 포즈 5장 — idle, walk, load, cross, explain.

## 사물

- **salt-bags (소금 자루)**: 상태 2장 — loaded (소금이 가득한 자루), dissolved (녹아 가벼워진 자루).
- **sponge-bags (스펀지 자루)**: 상태 2장 — dry (마른 스펀지 자루), soaked-heavy (물에 젖어 무거운 자루).

## 배경

- **bg-01.webp**: 상인의 마당. 인물·동물 없음.
- **bg-02.webp**: 들판을 지나는 먼지 길. 인물·동물 없음.
- **bg-03.webp**: 얕은 개울. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 78,866 | 150KB | 상인의 마당 (RGB) |
| bg-02.webp | 1280×960 | 132,100 | 150KB | 들판 먼지 길 (RGB) |
| bg-03.webp | 1280×853 | 131,574 | 150KB | 얕은 개울 (RGB) |
| ass_idle.webp | 388×640 | 28,948 | 30KB | 서 있음 |
| ass_walk.webp | 559×576 | 30,460 | 30KB | 걸음 |
| ass_slip.webp | 444×448 | 30,690 | 30KB | 미끄러짐 |
| ass_smug.webp | 387×640 | 28,884 | 30KB | 의기양양함 |
| ass_careful.webp | 640×529 | 30,658 | 30KB | 조심함 |
| ass_struggle.webp | 448×425 | 30,710 | 30KB | 힘겨워함 |
| merchant_idle.webp | 269×640 | 30,142 | 30KB | 서 있음 |
| merchant_walk.webp | 333×640 | 30,412 | 30KB | 걸음 |
| merchant_load.webp | 319×640 | 29,770 | 30KB | 짐을 실음 |
| merchant_cross.webp | 231×640 | 29,476 | 30KB | 화남 |
| merchant_explain.webp | 294×640 | 30,650 | 30KB | 설명함 |
| salt-bags_loaded.webp | 640×465 | 30,026 | 30KB | 소금 가득한 자루 |
| salt-bags_dissolved.webp | 640×208 | 29,856 | 30KB | 녹은 소금 자루 |
| sponge-bags_dry.webp | 640×568 | 29,982 | 30KB | 마른 스펀지 자루 |
| sponge-bags_soaked-heavy.webp | 512×361 | 30,670 | 30KB | 젖어 무거운 자루 |

## 방법

- 생성: 서브에이전트 5팀 (배경 3장, 당나귀 6포즈, 상인 5포즈, 소금 자루 2상태, 스펀지 자루 2상태). 전 장 TU가 직접 눈으로 확인. 첫 merchant_cross의 모자 색이 달라 TU가 갈색 모자로 다시 생성.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 18장 ALL PASS.
- 합성 확인: bg-03 + merchant_explain + ass_struggle + sponge-bags_soaked-heavy — 가장자리 깨끗, 흰 후광 없음.
