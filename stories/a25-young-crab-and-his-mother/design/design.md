# A25 The Young Crab and His Mother — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 16장 (guide.md 일러스트 명세 16장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **young-crab (어린 게)**: 작은 주황 게, 작은 집게발, 둥근 등껍질, 큰 친근한 눈. 포즈 8장 — idle, scuttle-sideways, try-straight, sad, speak, laugh, walk-happy, watch.
- **mother-crab (어미 게)**: 더 큰 붉은 주황 게, 큰 집게발, 단단한 등껍질, 큰 친근한 눈. 포즈 7장 — idle, watch, speak, demonstrate, wobble, laugh, walk-happy.

## 사물

- 없음 (guide.md 사물 시트: 없음).

## 배경

- **bg-01.webp**: 햇살 해변. 모래사장과 파란 바다가 양쪽에 있고 가운데 빈 모래 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 55,862 | 150KB | 햇살 해변 (RGB) |
| young-crab_idle.webp | 488×576 | 30,592 | 30KB | 서 있음 |
| young-crab_scuttle-sideways.webp | 512×370 | 30,702 | 30KB | 옆으로 걸음 |
| young-crab_try-straight.webp | 448×433 | 30,640 | 30KB | 곧게 걸으려 애씀 |
| young-crab_sad.webp | 439×512 | 30,602 | 30KB | 시무룩함 |
| young-crab_speak.webp | 448×428 | 30,054 | 30KB | 말함 |
| young-crab_laugh.webp | 448×412 | 30,706 | 30KB | 웃음 |
| young-crab_walk-happy.webp | 576×539 | 30,646 | 30KB | 즐겁게 걸음 |
| young-crab_watch.webp | 523×576 | 30,400 | 30KB | 지켜봄 |
| mother-crab_idle.webp | 512×482 | 30,212 | 30KB | 서 있음 |
| mother-crab_watch.webp | 576×546 | 30,402 | 30KB | 지켜봄 |
| mother-crab_speak.webp | 512×466 | 30,576 | 30KB | 말함 |
| mother-crab_demonstrate.webp | 448×385 | 30,598 | 30KB | 곧게 걸어 보임 |
| mother-crab_wobble.webp | 448×442 | 30,596 | 30KB | 비틀거리며 넘어짐 |
| mother-crab_laugh.webp | 448×421 | 30,128 | 30KB | 웃음 |
| mother-crab_walk-happy.webp | 576×410 | 30,144 | 30KB | 즐겁게 걸음 |

## 방법

- 생성: 서브에이전트 4팀 (배경 1장, 어린 게 8포즈, 어미 게 7포즈). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물은 rembg u2netp 투명 배경 + webp ≤30KB. 16장 ALL PASS.
- 합성 확인: bg-01 + young-crab_scuttle-sideways + mother-crab_wobble — 가장자리 깨끗, 흰 후광 없음.
