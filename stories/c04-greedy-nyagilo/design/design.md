# C04 — Greedy Nyagilo: design.md

*테마: 아프리카 전래동화 (C01 확정, C01–C50 공통) — 따뜻한 사바나 고슈 동화 일러스트. 종이 질감, 황토·테라코타·따뜻한 금빛에 딥 틸 포인트, 아카시아와 황금빛 풀, 둥글고 부드러운 형태. 이솝(3D 렌더링풍)·탈무드(민속 콜라주)와 구분되는 사바나 테마.*
*날짜: 2026-12-11 · 작업자: CU · 이미지 23장 (가이드 명세 23장, 상한 24장)*

## 캐릭터 시트 (전 포즈 외형 고정)

- **nyagilo (Nyagilo)**: 탐욕스러운 남자, 짧은 검은 머리, 둥근 배, 따뜻한 갈색 피부, 황토색 패턴 셔츠, 갈색 바지, 샌들. 포즈 6장 — `idle`, `proud`, `eat`, `greedy`, `sad`, `walk`.
- **villagers**: 마을 사람들 3인 (녹슨 붉은 드레스·머리수건 여성, 딥 틸 셔츠 남성, 머스터드 드레스 여성). 포즈 5장 — `idle`, `cook`, `set_table`, `shock`, `whisper`.
- **elder**: 회색 수염의 마을 노인, 갈색 로브, 지팡이. 포즈 1장 — `mutter`.
- **child**: 딥 틸 셔츠와 황토색 반바지의 아이. 포즈 1장 — `cry`.

## 핵심 사물 시트

- **food**: `food_abundant.svg` (풍성한 잔치 음식), `food_eaten.svg` (먹다 남은 음식), `food_gone.svg` (뼈와 부스러기만 남음).
- **dishes**: `dishes_full.svg` (가득 찬 그릇들), `dishes_empty.svg` (빈 그릇들).
- **plate**: `plate_empty.svg` (빈 접시), `plate_full.svg` (가득 찬 접시).

## 배경 (빈 장소, 3장)

- **bg-01.svg**: village square — 초가집과 아카시아가 있는 마을 광장, 붉은 흙, 따뜻한 아침 하늘.
- **bg-02.svg**: feast table — 긴 나무 식탁과 빈 나무 그릇이 놓인 잔치 자리, 초가집과 아카시아 그늘.
- **bg-03.svg**: village path at night — 달과 별이 뜬 밤, 초가집 사이 붉은 흙길.

## 파일 목록 (총 23개)

| 파일 | 크기 (px) | Bytes | 상한 |
| --- | --- | --- | --- |
| `bg-01.svg` | 1280 × 853 | 152,937 | 150 KB |
| `bg-02.svg` | 1280 × 853 | 151,185 | 150 KB |
| `bg-03.svg` | 1280 × 853 | 150,709 | 150 KB |
| `child_cry.svg` | 237 × 512 | 30,238 | 30 KB |
| `dishes_empty.svg` | 512 × 309 | 29,902 | 30 KB |
| `dishes_full.svg` | 384 × 201 | 30,174 | 30 KB |
| `elder_mutter.svg` | 208 × 384 | 30,446 | 30 KB |
| `food_abundant.svg` | 384 × 304 | 30,354 | 30 KB |
| `food_eaten.svg` | 384 × 303 | 30,442 | 30 KB |
| `food_gone.svg` | 288 × 240 | 30,438 | 30 KB |
| `nyagilo_eat.svg` | 242 × 448 | 30,358 | 30 KB |
| `nyagilo_greedy.svg` | 287 × 384 | 30,230 | 30 KB |
| `nyagilo_idle.svg` | 192 × 384 | 30,406 | 30 KB |
| `nyagilo_proud.svg` | 227 × 512 | 30,470 | 30 KB |
| `nyagilo_sad.svg` | 252 × 448 | 30,374 | 30 KB |
| `nyagilo_walk.svg` | 264 × 448 | 30,414 | 30 KB |
| `plate_empty.svg` | 448 × 349 | 30,510 | 30 KB |
| `plate_full.svg` | 320 × 285 | 30,362 | 30 KB |
| `villagers_cook.svg` | 320 × 245 | 30,202 | 30 KB |
| `villagers_idle.svg` | 258 × 320 | 30,486 | 30 KB |
| `villagers_set_table.svg` | 384 × 248 | 30,398 | 30 KB |
| `villagers_shock.svg` | 288 × 261 | 30,458 | 30 KB |
| `villagers_whisper.svg` | 320 × 262 | 30,406 | 30 KB |

## 방법

- CU 이미지 생성으로 제작. 캐릭터·사물은 단색 배경에서 생성한 뒤 배경을 제거해 투명(RGBA) 처리, 투명 여백을 잘라내고 8px 패딩 적용.
- 배경은 최대 너비 1280px, 캐릭터·사물은 최대 변 512px부터 단계 축소·품질 조정. 파일은 규격상 허용된 SVG 형식으로, 안에 WebP 이미지를 내장했다 (CU의 GitHub 연결이 바이너리 파일을 직접 올릴 수 없어 선택; SVG에서 WebP 원본을 그대로 추출할 수 있다). 최종 SVG 파일 기준으로 배경 150KB 이하, 캐릭터·사물 30KB 이하.
- 그림 안에 글자 없음.

## 검증 (2026-12-11)

- 23/23 파일, 용량 상한 통과 (배경 ≤150KB, 캐릭터·사물 ≤30KB).
- 캐릭터·사물 전 파일 알파 채널 확인, 합성 검수에서 녹색 테두리·잘림·글자 없음.
