# C01 — The Clever Hare and the Foolish Lion: design.md

*테마: 아프리카 전래동화 (C01 확정, C01–C50 공통) — 따뜻한 사바나 고슈 동화 일러스트. 종이 질감, 황토·테라코타·따뜻한 금빛에 딥 틸 포인트, 아카시아와 황금빛 풀, 둥글고 부드러운 형태. 이솝(3D 렌더링풍)·탈무드(민속 콜라주)와 구분되는 사바나 테마.*
*날짜: 2026-12-11 · 작업자: CU · 이미지 24장 (가이드 명세 24장 = 상한 24장)*

## 캐릭터 시트 (전 포즈 외형 고정)

- **hare (Ologwang)**: 작은 모래빛 갈색 토끼, 끝이 어두운 긴 귀, 크림색 배, 큰 친근한 눈, 목에 틸색 패턴 스카프. 포즈 5장 — `idle`, `hop`, `brave`, `whisper`, `cheer`.
- **lion**: 거대한 사자, 금빛 털, 크고 짙은 적갈색 갈기, 크림색 주둥이, 큰 발. 포즈 7장 — `idle`, `roar`, `growl`, `lean`, `strike`, `wet`, `flee`.
- **animals**: 작은 영양, 얼룩말 새끼, 혹멧돼지, 뿔닭, 작은 원숭이 무리. 포즈 4장 — `idle`, `hide`, `cheer`, `tremble`.

## 핵심 사물 시트

- **harvest**: `harvest_full.svg` (바구니 가득한 옥수수·기장·얌·호박·바나나), `harvest_taken.svg` (엎어진 바구니와 남은 수확물), `harvest_gone.svg` (빈 바구니만 남음).
- **water**: `water_still.svg` (잔잔한 우물물), `water_rippled.svg` (잔물결), `water_splashed.svg` (튀어 오르는 물보라). 돌 테두리 포함.

## 배경 (빈 장소, 2장)

- **bg-01.svg**: animals' village — 초가집 마을, 아카시아, 황금빛 풀, 붉은 흙 공터.
- **bg-02.svg**: deep well — 돌 우물, 아카시아 한 그루, 사바나 풀밭.

## 파일 목록 (총 24개)

| 파일 | 크기 (px) | Bytes | 상한 |
| --- | --- | --- | --- |
| `animals_cheer.svg` | 320 × 167 | 30,310 | 30 KB |
| `animals_hide.svg` | 320 × 136 | 30,278 | 30 KB |
| `animals_idle.svg` | 320 × 186 | 30,270 | 30 KB |
| `animals_tremble.svg` | 320 × 203 | 30,266 | 30 KB |
| `bg-01.svg` | 1280 × 853 | 151,345 | 150 KB |
| `bg-02.svg` | 1280 × 853 | 150,873 | 150 KB |
| `hare_brave.svg` | 221 × 448 | 30,438 | 30 KB |
| `hare_cheer.svg` | 448 × 448 | 30,322 | 30 KB |
| `hare_hop.svg` | 320 × 300 | 30,190 | 30 KB |
| `hare_idle.svg` | 217 × 512 | 30,502 | 30 KB |
| `hare_whisper.svg` | 287 × 384 | 30,366 | 30 KB |
| `harvest_full.svg` | 320 × 206 | 30,438 | 30 KB |
| `harvest_gone.svg` | 320 × 243 | 30,342 | 30 KB |
| `harvest_taken.svg` | 320 × 182 | 30,478 | 30 KB |
| `lion_flee.svg` | 448 × 256 | 30,298 | 30 KB |
| `lion_growl.svg` | 320 × 319 | 30,386 | 30 KB |
| `lion_idle.svg` | 308 × 320 | 30,438 | 30 KB |
| `lion_lean.svg` | 311 × 320 | 30,414 | 30 KB |
| `lion_roar.svg` | 245 × 384 | 30,438 | 30 KB |
| `lion_strike.svg` | 278 × 320 | 30,434 | 30 KB |
| `lion_wet.svg` | 263 × 320 | 30,238 | 30 KB |
| `water_rippled.svg` | 256 × 175 | 30,502 | 30 KB |
| `water_splashed.svg` | 256 × 177 | 30,410 | 30 KB |
| `water_still.svg` | 384 × 221 | 30,470 | 30 KB |

## 방법

- CU 이미지 생성으로 제작. 캐릭터·사물은 단색 배경에서 생성한 뒤 배경을 제거해 투명(RGBA) 처리, 투명 여백을 잘라내고 8px 패딩 적용.
- 배경은 최대 너비 1280px, 캐릭터·사물은 최대 변 640px부터 단계 축소·품질 조정. 파일은 규격상 허용된 SVG 형식으로, 안에 WebP 이미지를 내장했다 (CU의 GitHub 연결이 바이너리 파일을 직접 올릴 수 없어 선택; SVG에서 WebP 원본을 그대로 추출할 수 있다). 최종 SVG 파일 기준으로 배경 150KB 이하, 캐릭터·사물 30KB 이하.
- 그림 안에 글자 없음.

## 검증 (2026-12-11)

- 24/24 파일, 용량 상한 통과 (배경 ≤150KB, 캐릭터·사물 ≤30KB).
- 캐릭터·사물 전 파일 알파 채널 확인, 배경 합성 검수에서 녹색 테두리·잘림 없음.
