# A44 The Bear and the Travellers — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 16장 (guide.md 일러스트 명세 16장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **bear (곰)**: 큰 갈색 곰, 둥근 귀, 연한 주둥이, 큰 친근한 눈. 포즈 3장 — fierce, sniff, leave.
- **travellers (여행자 친구들)**: 정확히 두 명 — 파란 여행복의 짧은 갈색 머리 남자와 초록 여행복의 짧은 검은 머리 남자, 갈색 벨트와 신발, 작은 배낭 (A32 여행자들과 동일 외형). 나무에 오르는 쪽은 초록 옷, 땅에 눕는 쪽은 파란 옷. 포즈 10장 — idle, walk, talk, climb-tree, hide, lie-still, scared, descend, ashamed, admit.

## 배경

- **bg-01.webp**: 숲길. 인물·동물 없음.
- **bg-02.webp**: 큰 참나무. 인물·동물 없음.
- **bg-03.webp**: 숲 바닥. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 104,424 | 150KB | 숲길 (RGB) |
| bg-02.webp | 1280×960 | 56,572 | 150KB | 큰 참나무 (RGB) |
| bg-03.webp | 1280×853 | 92,290 | 150KB | 숲 바닥 (RGB) |
| bear_fierce.webp | 489×640 | 30,460 | 30KB | 으르렁 |
| bear_sniff.webp | 640×616 | 29,964 | 30KB | 냄새 맡음 |
| bear_leave.webp | 433×640 | 28,008 | 30KB | 떠남 |
| travellers_idle.webp | 340×448 | 30,430 | 30KB | 서 있음 |
| travellers_walk.webp | 385×448 | 30,272 | 30KB | 걸음 |
| travellers_talk.webp | 436×448 | 30,110 | 30KB | 이야기함 |
| travellers_climb-tree.webp | 287×640 | 29,914 | 30KB | 나무 오름 |
| travellers_hide.webp | 405×640 | 30,252 | 30KB | 숨음 |
| travellers_lie-still.webp | 640×206 | 27,074 | 30KB | 가만히 누움 |
| travellers_scared.webp | 448×345 | 30,436 | 30KB | 겁먹음 |
| travellers_descend.webp | 319×640 | 30,476 | 30KB | 나무에서 내려옴 |
| travellers_ashamed.webp | 512×495 | 30,424 | 30KB | 부끄러워함 |
| travellers_admit.webp | 394×512 | 30,720 | 30KB | 인정함 |

## 방법

- 생성: 서브에이전트 4팀 (배경 3장, 곰 3포즈, 여행자 10포즈). 밧줄이 함께 나온 travellers_descend는 TU가 다시 생성. 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 16장 ALL PASS.
- 합성 확인: bg-03 + travellers_lie-still + bear_sniff — 가장자리 깨끗, 흰 후광 없음.
