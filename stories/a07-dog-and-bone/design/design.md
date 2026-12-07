# A07 The Dog and the Bone — 디자인

*테마: 이솝우화 (A01과 동일) — 밝은 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 큰 눈의 귀여운 동물, 부드러운 음영.*
*날짜: 2026-12-07 · 이미지 17장 (가이드 명세 17장 = 상한 24장 이내)*

## 캐릭터

- **dog (개)**: 중간 크기 갈색 개, 긴 처진 귀, 크림색 배, 친근한 얼굴, 큰 눈. 포즈 8장 — idle, walk, happy, look-down, bark, sad, curious, greedy.
- **bone (뼈)**: 깨끗한 흰 뼈. 상태 4장 — on-path, in-mouth, falling, sunk.
- **reflection (반영)**: 연못 물에 비친 개의 반영. 상태 3장 — clear, bigger-bone, gone.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 124,118 | 150KB | 풀밭을 가로지르는 먼지 길 (RGB) |
| bg-02.webp | 1280×853 | 94,058 | 150KB | 맑은 물의 잔잔한 연못가 (RGB) |
| dog_idle.webp | 467×640 | 30,610 | 30KB | |
| dog_walk.webp | 640×576 | 30,066 | 30KB | 옆모습 걷기 |
| dog_happy.webp | 615×640 | 30,242 | 30KB | 앉아서 혀 내밀고 꼬리 흔듦 |
| dog_look-down.webp | 478×640 | 29,246 | 30KB | 하단에 작은 물웅덩이가 레이어에 포함됨 |
| dog_bark.webp | 443×640 | 30,274 | 30KB | 입 크게 벌리고 짖음 |
| dog_sad.webp | 534×640 | 29,668 | 30KB | 귀 축 처짐, 슬픈 눈 |
| dog_curious.webp | 472×640 | 29,922 | 30KB | 고개 갸웃 |
| dog_greedy.webp | 462×640 | 29,842 | 30KB | 눈 반짝임, 침 두 방울 |
| bone_on-path.webp | 640×298 | 14,838 | 30KB | |
| bone_in-mouth.webp | 640×450 | 17,142 | 30KB | 같은 뼈, 살짝 비스듬히 |
| bone_falling.webp | 640×619 | 18,790 | 30KB | 대각선으로 떨어지는 중 |
| bone_sunk.webp | 384×331 | 30,720 | 30KB | 물속에 가라앉은 뼈 (상한에 딱 맞음) |
| reflection_clear.webp | 640×458 | 23,788 | 30KB | 뒤집힌 개 얼굴 반영 |
| reflection_bigger-bone.webp | 640×273 | 22,826 | 30KB | 반영 속 뼈가 개 머리보다 훨씬 큼 |
| reflection_gone.webp | 640×361 | 26,444 | 30KB | 물결만, 반영 없음 |

## 방법

- 생성: Mu 직접 생성 (배경 2장 + 개 기준 2장) + 서브에이전트 3팀 (개 포즈 4장, 개 포즈 2장 + 뼈 2장, 뼈 2장 + 반영 3장). 전 장 Mu가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 캐릭터/사물은 rembg u2netp 투명 배경 + webp ≤30KB.
- 합성 확인: bg-01 + dog_happy + bone_on-path, bg-02 + dog_look-down + reflection_bigger-bone — 가장자리 깨끗, 흰 후광 없음.

## 참고

- 반영 3장은 물결이 있는 물 덩어리 자체가 레이어라서, 연못 배경 위에 올리면 물결 경계가 살짝 보임. 물결 패치로 읽혀서 그대로 사용.
- bone_sunk도 물 덩어리 레이어임 (뼈 + 파란 물).
- dog_look-down 하단의 작은 물웅덩이는 레이어에 포함됨.
