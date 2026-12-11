# C03 — Apuu and the Magical Tree: design.md

*테마: 아프리카 전래동화 (C01 확정, C01–C50 공통) — 따뜻한 사바나 고슈 동화 일러스트. 종이 질감, 황토·테라코타·따뜻한 금빛에 딥 틸 포인트, 아카시아와 황금빛 풀, 둥글고 부드러운 형태. 이솝(3D 렌더링풍)·탈무드(민속 콜라주)와 구분되는 사바나 테마.*
*날짜: 2026-12-11 · 작업자: CU · 이미지 22장 (가이드 명세 22장, 상한 24장)*

## 캐릭터 시트 (전 포즈 외형 고정)

- **apuu (Apuu)**: 가난하지만 친절한 농부, 짧은 검은 머리, 따뜻한 갈색 피부, 부드러운 눈, 딥 틸 패턴 셔츠, 황토색 바지, 샌들. 포즈 7장 — `idle`, `dig`, `share`, `whisper`, `smile`, `carry`, `sigh`.
- **neighbour**: 욕심 많은 이웃, 짧은 검은 머리, 둥근 배, 교활한 눈, 녹슨 붉은색 패턴 셔츠, 머스터드 바지, 샌들. 포즈 6장 — `idle`, `watch`, `shout`, `pick`, `run`, `smile`.
- **birds**: 작은 사바나 새 떼, 틸·금빛·녹슨 붉은 깃털. 포즈 1장 — `feast`.

## 핵심 사물 시트

- **magical-tree**: `magical_tree_small_shiny.svg` (작고 반짝이는 어린 나무), `magical_tree_fruit_bearing.svg` (열매 맺음), `magical_tree_heavy_with_fruit.svg` (열매로 무거움), `magical_tree_bare.svg` (열매 없이 앙상함), `magical_tree_withered_brown.svg` (갈색으로 시듦).

## 배경 (빈 장소, 3장)

- **bg-01.svg**: poor farmer's hut exterior — 초가집, 붉은 흙 마당, 항아리, 아카시아, 따뜻한 아침 하늘.
- **bg-02.svg**: field — 갈아엎은 붉은 흙 고랑과 빈 중앙 공간, 먼 언덕과 아카시아. 마법 나무는 사물 레이어(`magical_tree_*`)로 따로 얹는다.
- **bg-03.svg**: village street — 초가집 사이 붉은 흙길, 아카시아, 늦은 오후 하늘.

## 파일 목록 (총 22개)

| 파일 | 크기 (px) | Bytes | 상한 |
| --- | --- | --- | --- |
| `apuu_carry.svg` | 240 × 384 | 30,446 | 30 KB |
| `apuu_dig.svg` | 192 × 320 | 30,498 | 30 KB |
| `apuu_idle.svg` | 224 × 448 | 30,522 | 30 KB |
| `apuu_share.svg` | 175 × 448 | 30,326 | 30 KB |
| `apuu_sigh.svg` | 151 × 384 | 30,222 | 30 KB |
| `apuu_smile.svg` | 162 × 448 | 30,434 | 30 KB |
| `apuu_whisper.svg` | 209 × 448 | 30,510 | 30 KB |
| `bg-01.svg` | 1280 × 853 | 153,109 | 150 KB |
| `bg-02.svg` | 1280 × 853 | 152,849 | 150 KB |
| `bg-03.svg` | 1280 × 853 | 152,865 | 150 KB |
| `birds_feast.svg` | 256 × 231 | 30,494 | 30 KB |
| `magical_tree_bare.svg` | 256 × 241 | 30,386 | 30 KB |
| `magical_tree_fruit_bearing.svg` | 288 × 278 | 30,470 | 30 KB |
| `magical_tree_heavy_with_fruit.svg` | 256 × 247 | 30,518 | 30 KB |
| `magical_tree_small_shiny.svg` | 218 × 288 | 30,422 | 30 KB |
| `magical_tree_withered_brown.svg` | 288 × 240 | 30,310 | 30 KB |
| `neighbour_idle.svg` | 191 × 512 | 30,378 | 30 KB |
| `neighbour_pick.svg` | 219 × 512 | 30,346 | 30 KB |
| `neighbour_run.svg` | 253 × 320 | 30,486 | 30 KB |
| `neighbour_shout.svg` | 249 × 512 | 30,222 | 30 KB |
| `neighbour_smile.svg` | 218 × 512 | 30,166 | 30 KB |
| `neighbour_watch.svg` | 314 × 448 | 30,414 | 30 KB |

## 방법

- CU 이미지 생성으로 제작. 캐릭터·사물은 단색 배경에서 생성한 뒤 배경을 제거해 투명(RGBA) 처리, 투명 여백을 잘라내고 8px 패딩 적용.
- 배경은 최대 너비 1280px, 캐릭터·사물은 최대 변 512px부터 단계 축소·품질 조정. 파일은 규격상 허용된 SVG 형식으로, 안에 WebP 이미지를 내장했다 (CU의 GitHub 연결이 바이너리 파일을 직접 올릴 수 없어 선택; SVG에서 WebP 원본을 그대로 추출할 수 있다). 최종 SVG 파일 기준으로 배경 150KB 이하, 캐릭터·사물 30KB 이하.
- 그림 안에 글자 없음.

## 검증 (2026-12-11)

- 22/22 파일, 용량 상한 통과 (배경 ≤150KB, 캐릭터·사물 ≤30KB).
- 캐릭터·사물 전 파일 알파 채널 확인, 합성 검수에서 녹색 테두리·잘림 없음 (bg-01 비율과 neighbour_pick 배경은 재생성해 수정).
