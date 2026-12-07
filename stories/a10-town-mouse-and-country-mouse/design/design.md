# A10 The Town Mouse and the Country Mouse — 디자인

*테마: 이솝우화 (A01과 동일) — 밝은 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 큰 눈의 귀여운 동물, 부드러운 음영.*
*날짜: 2026-12-07 · 이미지 16장 (가이드 명세 16장 = 상한 24장 이내)*

## 캐릭터

- **country mouse (들쥐)**: 작은 갈색 들쥐, 둥근 귀, 밝은 갈색 눈, 크림색 배, 긴 꼬리. 포즈 6장 — idle, eat, run, sleep, agree, happy.
- **town mouse (도시쥐)**: 작은 회색 생쥐, 살짝 더 매끄러운 털, 둥근 귀, 밝은 갈색 눈, 크림색 배. 포즈 5장 — idle, talk, eat, run, invite.
- **cat (고양이)**: 날렵한 몸집의 큰 주황 얼룩고양이, 아이들에게 무섭지 않게 부드럽게 표현. 포즈 2장 — prowl, sniff.
- **crack (틈새)**: 마룻바닥 판자 사이의 좁은 어두운 틈. 상태 1장 — narrow.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 116,314 | 150KB | 조용한 초록 들판, 굴 입구 (RGB) |
| bg-02.webp | 1280×960 | 102,844 | 150KB | 아늑한 도시 부엌 (RGB) |
| country-mouse_idle.webp | 496×640 | 29,854 | 30KB | |
| country-mouse_eat.webp | 489×640 | 29,942 | 30KB | 곡물 한 조각을 양손으로 들고 먹음 |
| country-mouse_run.webp | 640×479 | 30,086 | 30KB | 옆모습 질주 |
| country-mouse_sleep.webp | 624×640 | 30,496 | 30KB | 꼬리로 몸을 감고 웅크려 잠듦 |
| country-mouse_agree.webp | 492×640 | 30,438 | 30KB | 따뜻하게 고개 끄덕이며 손 듦 |
| country-mouse_happy.webp | 508×640 | 30,684 | 30KB | 양손 번쩍, 활짝 웃음 |
| town-mouse_idle.webp | 460×640 | 30,198 | 30KB | |
| town-mouse_talk.webp | 474×640 | 30,206 | 30KB | 입 벌리고 설명하듯 손 듦 |
| town-mouse_eat.webp | 483×640 | 29,376 | 30KB | 치즈 한 조각을 양손으로 들고 갉아먹음 |
| town-mouse_run.webp | 640×517 | 30,228 | 30KB | 옆모습 질주 |
| town-mouse_invite.webp | 476×640 | 30,436 | 30KB | 한 손을 내밀어 반갑게 초대 |
| cat_prowl.webp | 640×435 | 29,742 | 30KB | 몸 낮춰 살금살금, 꼬리 위로 |
| cat_sniff.webp | 640×458 | 29,930 | 30KB | 코를 바닥 가까이 대고 킁킁 |
| crack_narrow.webp | 640×309 | 16,334 | 30KB | 두 마룻판 사이의 좁은 어두운 틈 |

## 방법

- 생성: Mu 직접 생성 (배경 2장 + 들쥐·도시쥐 기준 2장 + town-mouse-invite 1장) + 서브에이전트 3팀 (들쥐 포즈 4장, 들쥐 1장 + 도시쥐 포즈 4장, 고양이 2장 + 틈새 1장). 전 장 Mu가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB. 16장 ALL PASS.
- 합성 확인: bg-01 + country-mouse_idle + town-mouse_invite, bg-02 + town-mouse_eat + cat_prowl — 가장자리 깨끗, 흰 후광 없음.

## 참고

- run 포즈 2장(들쥐·도시쥐) 모두 꼬리가 흐르는 털처럼 번져 보이는데, 질주 동작의 모션 표현으로 일관되게 나왔음. 그대로 사용.
- town-mouse-invite는 4회 호출 제한으로 서브에이전트 차례에서 빠졌고, Mu가 직접 1장 추가 생성함.
