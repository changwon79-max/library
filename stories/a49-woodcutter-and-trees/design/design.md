# A49 The Woodcutter and the Trees — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 22장 (guide.md 일러스트 명세 22장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **woodcutter (나무꾼)**: 갈색 수염, 빨간 체크 셔츠, 갈색 바지와 부츠, 큰 친근한 눈. 포즈 7장 — walk, search, ask, hold-axe, chop, wicked-smile, idle.
- **trees (나무들)**: 정확히 세 그루의 키 큰 나무, 갈색 줄기, 풍성한 초록 잎, 줄기에 은은한 얼굴 (A17 참나무와 같은 표현). 포즈 7장 — standing, whisper, give, cry, fall, fallen, weep.

## 배경·사물

- **bg-01.webp**: 숲 입구. 인물·동물 없음.
- **bg-02.webp**: 키 큰 나무 숲. 인물·동물 없음.
- **bg-03.webp**: 베어진 숲 빈터. 인물·동물 없음.
- **axe (도끼)**: broken, fixed 2상태.
- **branch (나뭇가지)**: on-tree, given, handle 3상태.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 50,132 | 150KB | 숲 입구 (RGB) |
| bg-02.webp | 1280×853 | 69,530 | 150KB | 키 큰 나무 숲 (RGB) |
| bg-03.webp | 1280×960 | 69,358 | 150KB | 베어진 빈터 (RGB) |
| woodcutter_walk.webp | 362×640 | 30,124 | 30KB | 걸음 |
| woodcutter_search.webp | 389×640 | 29,866 | 30KB | 둘러봄 |
| woodcutter_ask.webp | 262×640 | 30,462 | 30KB | 부탁함 |
| woodcutter_hold-axe.webp | 284×640 | 30,630 | 30KB | 도끼 듦 |
| woodcutter_chop.webp | 366×640 | 30,156 | 30KB | 찍음 |
| woodcutter_wicked-smile.webp | 365×640 | 29,788 | 30KB | 비열한 미소 |
| woodcutter_idle.webp | 312×640 | 30,454 | 30KB | 서 있음 |
| trees_standing.webp | 576×408 | 29,886 | 30KB | 서 있음 |
| trees_whisper.webp | 512×419 | 30,684 | 30KB | 속삭임 |
| trees_give.webp | 576×464 | 29,980 | 30KB | 가지 건넴 |
| trees_cry.webp | 576×416 | 30,484 | 30KB | 외침 |
| trees_fall.webp | 576×371 | 30,026 | 30KB | 쓰러짐 |
| trees_fallen.webp | 640×220 | 28,762 | 30KB | 쓰러져 있음 |
| trees_weep.webp | 640×460 | 30,556 | 30KB | 울음 |
| axe_broken.webp | 640×457 | 27,074 | 30KB | 부러진 도끼 |
| axe_fixed.webp | 640×626 | 29,870 | 30KB | 고친 도끼 |
| branch_on-tree.webp | 468×576 | 30,406 | 30KB | 나무의 가지 |
| branch_given.webp | 640×442 | 30,090 | 30KB | 건넨 가지 |
| branch_handle.webp | 640×412 | 28,664 | 30KB | 자루가 된 가지 |

## 방법

- 생성: 서브에이전트 6팀 (배경 3장, 나무꾼 7포즈, 나무 7포즈, 도끼 2상태, 나뭇가지 3상태). 얼굴이 생긴 bg-01/bg-02/도끼 2장, 서 있는 나무가 섞인 trees_fallen, 얼굴 있는 branch_on-tree는 다시 생성. 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 22장 ALL PASS.
- 합성 확인: bg-02 + woodcutter_ask + trees_give — 가장자리 깨끗, 흰 후광 없음.
