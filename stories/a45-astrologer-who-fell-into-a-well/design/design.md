# A45 The Astrologer Who Fell into a Well — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 23장 (guide.md 일러스트 명세 23장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **astrologer (점성술사)**: 하얀 수염의 노인, 파란 로브와 별 무늬 없는 파란 뾰족 모자, 갈색 신발, 큰 친근한 눈. 포즈 8장 — idle, gaze-up, walk, slip, fall, tremble, grateful, watch-steps.
- **traveller (여행자)**: 짧은 검은 머리의 남자, 초록 여행복, 갈색 벨트와 신발, 작은 배낭 (A32/A44 초록 여행자와 동일 외형). 포즈 3장 — idle, pull-rope, smile.

## 배경

- **bg-01.webp**: 별이 빛나는 밤하늘. 인물·동물 없음.
- **bg-02.webp**: 잠든 마을 옆 좁은 오솔길. 인물·동물 없음.
- **bg-03.webp**: 깊은 돌우물 안쪽. 인물·동물 없음.

## 사물

- **well**: 돌우물 입구 — hidden(풀에 가려짐), open(열린 입구), exited(젖은 발자국과 함께 비어 있음). 3장.
- **rope**: 밧줄 — coiled(감겨 있음), lowered(아래로 늘어뜨려짐), used(젖고 풀려 있음). 3장.
- **water**: 물웅덩이 — low(얕음), rising(물결 일며 차오름), high(깊음). 3장.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 55,440 | 150KB | 밤하늘 (RGB) |
| bg-02.webp | 1280×853 | 86,462 | 150KB | 마을 오솔길 (RGB) |
| bg-03.webp | 1280×853 | 114,714 | 150KB | 우물 안 (RGB) |
| astrologer_idle.webp | 262×640 | 29,772 | 30KB | 서 있음 |
| astrologer_gaze-up.webp | 247×640 | 29,776 | 30KB | 올려다봄 |
| astrologer_walk.webp | 349×640 | 29,562 | 30KB | 걸음 |
| astrologer_slip.webp | 512×464 | 30,712 | 30KB | 미끄러짐 |
| astrologer_fall.webp | 433×576 | 30,688 | 30KB | 떨어짐 |
| astrologer_tremble.webp | 225×640 | 29,742 | 30KB | 떪 |
| astrologer_grateful.webp | 253×640 | 27,978 | 30KB | 감사함 |
| astrologer_watch-steps.webp | 345×640 | 28,790 | 30KB | 발밑을 봄 |
| traveller_idle.webp | 220×640 | 30,018 | 30KB | 서 있음 |
| traveller_pull-rope.webp | 331×640 | 28,474 | 30KB | 밧줄 당김 |
| traveller_smile.webp | 253×640 | 30,602 | 30KB | 미소 |
| well_hidden.webp | 384×344 | 29,734 | 30KB | 가려진 우물 |
| well_open.webp | 640×620 | 30,464 | 30KB | 열린 우물 |
| well_exited.webp | 640×501 | 30,664 | 30KB | 빠져나온 우물 |
| rope_coiled.webp | 640×413 | 29,700 | 30KB | 감긴 밧줄 |
| rope_lowered.webp | 132×640 | 26,224 | 30KB | 늘어뜨린 밧줄 |
| rope_used.webp | 448×274 | 30,236 | 30KB | 사용한 밧줄 |
| water_low.webp | 512×415 | 30,658 | 30KB | 얕은 물 |
| water_rising.webp | 640×374 | 29,218 | 30KB | 차오르는 물 |
| water_high.webp | 640×370 | 30,474 | 30KB | 깊은 물 |

## 방법

- 생성: 서브에이전트 6팀 (배경 3장, 점성술사 8포즈, 여행자 3포즈, 우물·밧줄·물 각 3상태). 실패한 rope_lowered는 TU가 생성, 물놀이 풀처럼 나온 물 3장은 자연스러운 물웅덩이로 다시 생성. 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 23장 ALL PASS.
- 합성 확인: bg-02 + astrologer_gaze-up + well_hidden — 가장자리 깨끗, 흰 후광 없음.
