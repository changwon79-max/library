# C02 — Epeito and the Monster: design.md

*테마: 아프리카 전래동화 (C01 확정, C01–C50 공통) — 따뜻한 사바나 고슈 동화 일러스트. 종이 질감, 황토·테라코타·따뜻한 금빛에 딥 틸 포인트, 아카시아와 황금빛 풀, 둥글고 부드러운 형태. 이솝(3D 렌더링풍)·탈무드(민속 콜라주)와 구분되는 사바나 테마.*
*날짜: 2026-12-11 · 작업자: CU · 이미지 22장 (가이드 명세 22장, 상한 24장)*

## 캐릭터 시트 (전 포즈 외형 고정)

- **epeito (Epeito)**: 어린 소년, 짧은 검은 머리, 따뜻한 갈색 피부, 큰 친근한 눈, 틸색 패턴 셔츠, 황토색 반바지, 샌들, 구슬 팔찌. 포즈 5장 — `idle`, `brave_smile`, `point`, `announce`, `cheer`.
- **monster**: 거대한 둥근 괴물, 보라빛 갈색 피부, 큰 배, 작은 크림색 뿔 2개, 덥수룩한 짙은 갈색 갈기, 큰 코, 뭉툭한 이빨, 녹슨 붉은색 누더기 튜닉. 포즈 6장 — `idle`, `roar`, `climb`, `open`, `sorry`, `run`.
- **people**: 마을 사람들 무리(어른과 아이), 녹슨 붉은색·머스터드·틸·남색 패턴 옷. 포즈 3장 — `hide`, `tremble`, `cheer`.
- **bees**: 둥글고 귀여운 금빛 벌 떼, 검은 줄무늬, 반투명 날개, 화난 눈썹. 포즈 3장 — `burst`, `chase`, `buzz`.

## 핵심 사물 시트

- **beehive**: `beehive_hanging.svg` (나뭇가지에 매달린 전통 짚 벌집), `beehive_opened.svg` (열려 꿀집이 보임), `beehive_empty.svg` (열리고 비어 있음).

## 배경 (빈 장소, 2장)

- **bg-01.svg**: quiet village at night — 달과 별, 초가집 마을, 아카시아, 붉은 흙 공터, 딥 틸 밤하늘.
- **bg-02.svg**: tall tree — 강한 가로 가지가 있는 큰 나무 한 그루, 황금빛 사바나 풀밭, 먼 언덕, 따뜻한 아침 하늘. 벌집은 사물 레이어(`beehive_*`)로 따로 얹는다.

## 파일 목록 (총 22개)

| 파일 | 크기 (px) | Bytes | 상한 |
| --- | --- | --- | --- |
| `beehive_empty.svg` | 272 × 320 | 30,158 | 30 KB |
| `beehive_hanging.svg` | 242 × 384 | 30,510 | 30 KB |
| `beehive_opened.svg` | 225 × 320 | 30,454 | 30 KB |
| `bees_burst.svg` | 224 × 162 | 30,246 | 30 KB |
| `bees_buzz.svg` | 224 × 156 | 30,302 | 30 KB |
| `bees_chase.svg` | 224 × 135 | 30,494 | 30 KB |
| `bg-01.svg` | 1280 × 853 | 152,657 | 150 KB |
| `bg-02.svg` | 1280 × 853 | 147,357 | 150 KB |
| `epeito_announce.svg` | 233 × 320 | 30,442 | 30 KB |
| `epeito_brave_smile.svg` | 180 × 384 | 30,230 | 30 KB |
| `epeito_cheer.svg` | 299 × 384 | 30,486 | 30 KB |
| `epeito_idle.svg` | 180 × 512 | 30,366 | 30 KB |
| `epeito_point.svg` | 183 × 320 | 30,518 | 30 KB |
| `monster_climb.svg` | 270 × 448 | 30,310 | 30 KB |
| `monster_idle.svg` | 293 × 448 | 30,322 | 30 KB |
| `monster_open.svg` | 342 × 384 | 30,378 | 30 KB |
| `monster_roar.svg` | 228 × 448 | 30,398 | 30 KB |
| `monster_run.svg` | 384 × 289 | 30,402 | 30 KB |
| `monster_sorry.svg` | 240 × 384 | 30,350 | 30 KB |
| `people_cheer.svg` | 256 × 214 | 30,254 | 30 KB |
| `people_hide.svg` | 320 × 197 | 30,422 | 30 KB |
| `people_tremble.svg` | 288 × 198 | 30,306 | 30 KB |

## 방법

- CU 이미지 생성으로 제작. 캐릭터·사물은 단색 배경에서 생성한 뒤 배경을 제거해 투명(RGBA) 처리, 투명 여백을 잘라내고 8px 패딩 적용.
- 배경은 최대 너비 1280px, 캐릭터·사물은 최대 변 512px부터 단계 축소·품질 조정. 파일은 규격상 허용된 SVG 형식으로, 안에 WebP 이미지를 내장했다 (CU의 GitHub 연결이 바이너리 파일을 직접 올릴 수 없어 선택; SVG에서 WebP 원본을 그대로 추출할 수 있다). 최종 SVG 파일 기준으로 배경 150KB 이하, 캐릭터·사물 30KB 이하.
- 그림 안에 글자 없음.

## 검증 (2026-12-11)

- 22/22 파일, 용량 상한 통과 (배경 ≤150KB, 캐릭터·사물 ≤30KB).
- 캐릭터·사물 전 파일 알파 채널 확인, 배경 합성 검수에서 녹색 테두리·잘림 없음.
