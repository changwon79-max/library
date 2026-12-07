# A06 The Wind and the Sun — 디자인

*테마: 이솝우화 (A01과 동일) — 밝은 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 큰 눈의 귀여운 캐릭터, 부드러운 음영.*
*날짜: 2026-12-07 · 이미지 17장 (가이드 명세 17장 = 상한 24장 이내)*

## 캐릭터

- **wind (바람)**: 하늘색 투명한 소용돌이 구름 형태, 큰 친근한 눈, 볼터치, 온화한 미소. 포즈 5장 — idle, boast, blow-strong, concede, happy.
- **sun (해)**: 따뜻하게 빛나는 주황색 둥근 해, 친근한 얼굴, 큰 눈, 금빛 광선. 포즈 4장 — idle, shine-warm, whisper, happy.
- **traveller (나그네)**: 회색 수염·회색 머리, 갈색 챙 넓은 모자, 단추 달린 두꺼운 갈색 외투, 갈색 바지·부츠, 나무 지팡이. 포즈 3장 — walk, hold-coat, remove-coat.
- **coat (외투)**: 두꺼운 갈색 외투, 둥근 단추, 크림색 양털 칼라, 주머니 2개. 상태 3장 — worn, held, removed.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 56,896 | 150KB | 구름 낀 푸른 하늘 (RGB) |
| bg-02.webp | 1280×853 | 129,928 | 150KB | 들판을 가로지르는 먼지 길 (RGB) |
| wind_idle.webp | 505×512 | 29,956 | 30KB | |
| wind_boast.webp | 461×512 | 30,640 | 30KB | 자랑 표정은 온화한 미소, 꼬리가 위로 치솟음 |
| wind_blow-strong.webp | 512×505 | 30,592 | 30KB | 입 벌리고 오른쪽으로 세게 부는 모습 |
| wind_concede.webp | 473×512 | 30,116 | 30KB | |
| wind_happy.webp | 505×512 | 30,344 | 30KB | |
| sun_idle.webp | 510×512 | 30,188 | 30KB | |
| sun_shine-warm.webp | 442×448 | 30,706 | 30KB | 광선이 기준보다 길고 뾰족하게 밝게 빛남 |
| sun_whisper.webp | 508×512 | 29,944 | 30KB | 한쪽 눈 윙크, 입 오므림 |
| sun_happy.webp | 446×448 | 30,378 | 30KB | 눈 감고 활짝 웃음, 반짝임 |
| traveller_walk.webp | 351×640 | 30,616 | 30KB | |
| traveller_hold-coat.webp | 285×512 | 29,848 | 30KB | 지팡이는 몸 옆에 낌, 바람에 날리는 갈색 스카프 추가됨 |
| traveller_remove-coat.webp | 348×640 | 30,016 | 30KB | 미소, 외투를 한 팔에, 갈색 니트 스웨터 |
| coat_worn.webp | 503×640 | 30,414 | 30KB | |
| coat_held.webp | 447×512 | 29,694 | 30KB | 앞을 여미고 자락이 바람에 날림 |
| coat_removed.webp | 640×448 | 28,698 | 30KB | 접혀서 놓인 외투, 단추·양털 안감 보임 |

## 방법

- 생성: Mu 직접 생성 (배경 2장 + 바람·해 기준 2장) + 서브에이전트 4팀 (바람 포즈 4장, 해 포즈 3장 + 나그네 걷기, 외투 3장, 나그네 포즈 2장). 전 장 Mu가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB.
- 합성 확인: bg-01 + wind_idle + sun_idle, bg-02 + wind_blow-strong + traveller_hold-coat — 가장자리 깨끗, 흰 후광 없음.

## 참고

- coat_held 첫 버전은 후드·토글 잠금의 다른 외투에 사람 손까지 그려져 있어 거절하고 삭제, coat_worn과 같은 디자인(둥근 단추·양털 칼라)으로 다시 만듦. 거절본 삭제됨.
- sun_shine-warm의 광선은 기준의 둥근 꽃잎형에서 뾰족한 형태로 달라졌으나, "더 밝고 길게" 지시와 부합해 그대로 사용.
