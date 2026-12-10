# A34 The Owl and the Grasshopper — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 13장 (guide.md 일러스트 명세 13장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **owl (올빼미)**: 큰 눈과 부드러운 갈색 깃털을 가진 늙은 올빼미, 연한 배, 작은 부리와 발. 포즈 6장 — idle, sleep, cover-ears, sweet-talk, catch, wise.
- **grasshopper (메뚜기)**: 긴 뒷다리와 날개를 가진 초록 메뚜기, 큰 친근한 눈, 더듬이. 포즈 6장 — idle, sing, sing-loud, proud, fly, caught.

## 배경

- **bg-01.webp**: 키 큰 초록 나무. 가지와 잎이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 65,916 | 150KB | 키 큰 초록 나무 (RGB) |
| owl_idle.webp | 444×640 | 30,718 | 30KB | 서 있음 |
| owl_sleep.webp | 640×546 | 29,952 | 30KB | 잠 |
| owl_cover-ears.webp | 613×640 | 30,348 | 30KB | 귀 막음 |
| owl_sweet-talk.webp | 473×512 | 30,706 | 30KB | 달콤하게 말함 |
| owl_catch.webp | 448×355 | 29,868 | 30KB | 발로 잡음 |
| owl_wise.webp | 565×640 | 30,494 | 30KB | 지혜로움 |
| grasshopper_idle.webp | 448×435 | 30,660 | 30KB | 가만히 있음 |
| grasshopper_sing.webp | 384×358 | 30,494 | 30KB | 노래함 |
| grasshopper_sing-loud.webp | 241×256 | 29,260 | 30KB | 크게 노래함 |
| grasshopper_proud.webp | 371×512 | 30,114 | 30KB | 자랑스러움 |
| grasshopper_fly.webp | 448×429 | 30,538 | 30KB | 날아오름 |
| grasshopper_caught.webp | 484×640 | 30,398 | 30KB | 잡힘 |

## 방법

- 생성: 서브에이전트 4팀 (배경 1장, 올빼미 6포즈, 메뚜기 6포즈). 전 장 TU가 직접 눈으로 확인. owl_catch·grasshopper_caught는 먹는 장면 없이 잡는 동작과 놀란 표정만으로 아이용으로 부드럽게 표현.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물은 rembg u2netp 투명 배경 + webp ≤30KB. 13장 ALL PASS.
- 합성 확인: bg-01 + owl_sweet-talk + grasshopper_sing-loud — 가장자리 깨끗, 흰 후광 없음.
