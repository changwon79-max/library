# A28 The Wolf and the Crane — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 16장 (guide.md 일러스트 명세 16장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **wolf (늑대)**: A02·A12·A15·A23과 같은 회색 늑대, 덥수룩한 회색 털, 호박색 눈, 뾰족한 귀. 포즈 6장 — idle, eat, choke, beg, laugh, angry.
- **crane (두루미)**: 하얀 몸, 검은 날개 끝, 긴 다리와 긴 부리, 머리 위 붉은 반점, 큰 친근한 눈. 포즈 6장 — idle, stand, help, pull, ask, fly.

## 사물

- **bone (뼈)**: 상태 2장 — stuck (목에 걸린 뼈), removed (뽑혀 나온 뼈).

## 배경

- **bg-01.webp**: 어두운 숲. 나무가 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.
- **bg-02.webp**: 나무 곁 숲 공터. 나무와 풀밭이 양쪽에 있고 가운데 빈 공간이 있는 빈 장소. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 141,648 | 150KB | 어두운 숲 (RGB) |
| bg-02.webp | 1280×960 | 126,632 | 150KB | 나무 곁 숲 공터 (RGB) |
| wolf_idle.webp | 419×576 | 30,608 | 30KB | 서 있음 |
| wolf_eat.webp | 450×512 | 30,248 | 30KB | 고기 먹음 |
| wolf_choke.webp | 361×576 | 29,910 | 30KB | 목 부여잡고 켁켁거림 |
| wolf_beg.webp | 384×512 | 30,396 | 30KB | 앞발 모아 애원함 |
| wolf_laugh.webp | 423×576 | 30,302 | 30KB | 비웃음 |
| wolf_angry.webp | 361×512 | 30,406 | 30KB | 화냄 |
| crane_idle.webp | 466×640 | 30,378 | 30KB | 서 있음 |
| crane_stand.webp | 310×640 | 28,694 | 30KB | 한 다리로 서 있음 |
| crane_help.webp | 640×421 | 29,550 | 30KB | 부리 뻗어 도움 |
| crane_pull.webp | 351×640 | 30,720 | 30KB | 부리로 당김 |
| crane_ask.webp | 466×640 | 30,702 | 30KB | 날개 내밀어 요구함 |
| crane_fly.webp | 640×424 | 30,520 | 30KB | 날아감 |
| bone_stuck.webp | 576×640 | 30,310 | 30KB | 목에 걸린 뼈 |
| bone_removed.webp | 640×329 | 25,714 | 30KB | 뽑혀 나온 뼈 |

## 방법

- 생성: 서브에이전트 4팀 (배경 2장, 늑대 6포즈, 두루미 6포즈, 뼈 2상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 16장 ALL PASS.
- 합성 확인: bg-02 + wolf_beg + crane_help + bone_removed — 가장자리 깨끗, 흰 후광 없음.
