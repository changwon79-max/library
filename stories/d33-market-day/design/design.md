# D33 The Market Day — 디자인

*테마: 일상생활 (D01 확정, D01–D50 공통) — C안: 구아슈·컷페이퍼 콜라주. `stories/d01-mango-tree/design/design.md`의 정의를 그대로 따른다.*
*날짜: 2026-12-11 · 작업자: NU · 이미지 27장 (누락 보완 후, 장수 제한 없음)*

## 테마 및 화풍

- **화풍 (C안)**: textured gouache and cut-paper collage illustration — 찢은 종이 조각이 겹친 층, 거친 종이 가장자리, 보이는 붓 질감. 매끈한 디지털 카툰·플랫 벡터 금지.
- **패턴 액센트**: 아프리카 천 패턴 — 옷·머리수건·시장 천막·매트 테두리에 청록·주황·초록 기하무늬.
- **색감**: 따뜻한 흙빛 팔레트 — 주황·초록·청록 축에 붉은 흙, 황금빛 노랑, 크림색 하늘.
- **배경**: 인물·글자 없는 빈 장소, 중앙·앞쪽에 인물 배치 공간 확보. 파일은 1248x832 RGB. 시장 간판·가격표 등 그림 안 글자 없음.
- **인물 비례**: 어린이 약 3등신, 어른 약 4–5등신(3등신 금지), 어른 맨발 금지(샌들·신발 착용).

## recurring 캐릭터 외형 (기존 정의 유지)

- **akello (아켈로)**: D01 정의 유지 — 가느다란 땋은 머리+색 구슬(파랑·주황·노랑), 노란 패치워크 드레스(청록·초록 패치), 갈색 샌들. 집·시장 장면이라 평상복.
- **apio (아피오, 어머니)**: 기존 정의 유지 — 검은 쪽머리, 작은 금 귀고리, 파란 아프리카 패턴 긴 원피스, 갈색 샌들. 어른 비례 유지.
- **jajja (자자, 할머니)**: D01 정의 유지 — 주름진 온화한 얼굴, 작은 금 귀고리, 청록·주황·초록 기하무늬 패턴 랩 드레스+같은 패턴 머리수건, 갈색 샌들.
- **simba (심바, 개)**: 기존 정의 유지 — 작은 갈색 마을 개, 늘어진 귀, 말린 꼬리, 청록 패턴 목줄+황동 방울.

## 신규 캐릭터 외형 (이번 편 확정)

- **driver (보다 보다 운전자)**: 젊은 우간다 남성, 아주 짧은 검은 머리, 주황 반사 안전조끼+청록 셔츠, 짙은 갈색 바지, 검은 신발. `idle`은 빨간 오토바이에 앉아 핸들을 잡은 옆모습, `speak`은 서서 한 손을 들어 외치는 자세.
- **customer (손님)**: 우간다 여성, 초록·주황 기하무늬 아프리카 패턴 원피스와 같은 패턴 머리수건, 갈색 샌들, 짠 쇼핑 가방. `buy`는 글자·숫자 없는 빈 지폐를 내미는 자세, `smile`은 토마토 바구니를 들고 활짝 웃는 자세.

## 캐릭터 시트 (이번 편 포즈)

- **akello**: 포즈 6장 — `idle`(차분히 서기), `pick-tomatoes`(토마토 넝쿨에서 붉은 토마토 따기), `pack-basket`(무릎 꿇고 큰 바구니에 토마토 담기), `smile`(활짝 웃으며 한 손 흔들기), `ride-boda`(옆모습으로 오토바이 뒤에 앉은 자세, 오토바이는 그리지 않음), `arrange-tomatoes`(무릎 꿇고 매트 위에 토마토 줄 맞추기).
- **apio**: 포즈 4장 — `idle`(차분히 서기), `speak`(손짓하며 말하기), `ride-boda`(옆모습으로 오토바이에 옆으로 앉은 자세, 오토바이는 그리지 않음), `spread-mat`(허리 굽혀 매트 펴기).
- **simba**: 포즈 2장 — `idle`(옆모습으로 서기), `wag`(꼬리 흔들며 뛰어오르기).
- **jajja**: 포즈 1장 — `idle`(손 모으고 서기).
- **driver**: 포즈 2장 — `idle`(오토바이에 앉기), `speak`(손 들어 외치기).
- **customer**: 포즈 2장 — `buy`(빈 지폐 내밀기), `smile`(토마토 바구니 들고 웃기).

## 핵심 사물 시트

- **basket**: 상태 2장 — `on-boda`(토마토 가득 담아 밧줄로 묶은 큰 짠 바구니), `at-stall`(나무 가판대 위에 놓인 토마토 바구니, 패턴 천막 자락).
- **mat**: 상태 2장 — `spread`(청록·주황 패턴 테두리의 짠 매트 펼친 모습), `folded`(같은 매트를 접어 겹겹이 쌓은 모습).
- **tomatoes**: 상태 2장 — `on-mat`(매트 위에 줄 맞춰 놓인 붉은 토마토), `in-basket`(짠 바구니에 가득 담긴 붉은 토마토).
- **money**: 상태 1장 — `counted`(글자·숫자 없는 빈 지폐 묶음과 무늬 없는 금 동전 줄).

## 배경 스타일 및 목록 (빈 장소, 3장)

- **bg-01.webp**: `home garden` — 토마토 넝쿨 줄, 양철 지붕 흙벽 집, 바나나나무, 붉은 흙 마당, 크림색 아침 하늘. s1·s6 공용.
- **bg-02.webp**: `dusty road to Soroti` — 붉은 흙길, 아카시아나무, 먼 마을 지붕, 전봇대, 초록 언덕. s2.
- **bg-03.webp**: `market stall` — 줄무늬 천막(주황·청록·초록)의 나무 시장 가판대, 짠 바구니, 붉은 흙바닥, 간판·가격표 없음. s3–s5 공용.

## 파일 목록 (총 27개)

| 파일 | 분류 | 비고 |
| --- | --- | --- |
| `bg-01.webp` | 배경 | home garden (RGB 1248x832, ≤150,000바이트) |
| `bg-02.webp` | 배경 | dusty road to Soroti (RGB 1248x832, ≤150,000바이트) |
| `bg-03.webp` | 배경 | market stall (RGB 1248x832, ≤150,000바이트) |
| `akello_idle.webp` | 인물 | 차분히 서기 (RGBA, ≤30,000바이트) |
| `akello_pick-tomatoes.webp` | 인물 | 토마토 따기 (RGBA, ≤30,000바이트) |
| `akello_pack-basket.webp` | 인물 | 바구니에 담기 (RGBA, ≤30,000바이트) |
| `akello_smile.webp` | 인물 | 웃으며 손 흔들기 (RGBA, ≤30,000바이트) |
| `akello_ride-boda.webp` | 인물 | 오토바이 뒤에 앉기 (RGBA, ≤30,000바이트) |
| `akello_arrange-tomatoes.webp` | 인물 | 토마토 줄 맞추기 (RGBA, ≤30,000바이트) |
| `apio_idle.webp` | 인물 | 차분히 서기 (RGBA, ≤30,000바이트) |
| `apio_speak.webp` | 인물 | 말하기 (RGBA, ≤30,000바이트) |
| `apio_ride-boda.webp` | 인물 | 오토바이에 옆으로 앉기 (RGBA, ≤30,000바이트) |
| `apio_spread-mat.webp` | 인물 | 매트 펴기 (RGBA, ≤30,000바이트) |
| `simba_idle.webp` | 동물 | 개 서기 (RGBA, ≤30,000바이트) |
| `simba_wag.webp` | 동물 | 꼬리 흔들며 뛰기 (RGBA, ≤30,000바이트) |
| `jajja_idle.webp` | 인물 | 손 모으고 서기 (RGBA, ≤30,000바이트) |
| `driver_idle.webp` | 인물 | 오토바이에 앉기 (RGBA, ≤30,000바이트) |
| `driver_speak.webp` | 인물 | 손 들어 외치기 (RGBA, ≤30,000바이트) |
| `customer_buy.webp` | 인물 | 빈 지폐 내밀기 (RGBA, ≤30,000바이트) |
| `customer_smile.webp` | 인물 | 토마토 바구니 들고 웃기 (RGBA, ≤30,000바이트) |
| `basket_on-boda.webp` | 사물 | 묶은 토마토 바구니 (RGBA, ≤30,000바이트) |
| `mat_spread.webp` | 사물 | 펼친 매트 (RGBA, ≤30,000바이트) |
| `tomatoes_on-mat.webp` | 사물 | 매트 위 토마토 줄 (RGBA, ≤30,000바이트) |
| `money_counted.webp` | 사물 | 빈 지폐와 동전 (RGBA, ≤30,000바이트) |
| `mat_folded.webp` | 사물 | 접힌 매트 (RGBA, ≤30,000바이트) |
| `tomatoes_in-basket.webp` | 사물 | 바구니 속 토마토 (RGBA, ≤30,000바이트) |
| `basket_at-stall.webp` | 사물 | 가판대 위 바구니 (RGBA, ≤30,000바이트) |

## 비고

- 누락 보완 (2026-12-12, 장수 제한 없음): s3 등장 상태인 `mat_folded`·`tomatoes_in-basket`·`basket_at-stall` 3장 추가, 총 27장. `tomatoes_in-basket`·`basket_at-stall`의 토마토는 기존보다 꼭지가 도드라지고, `basket_at-stall` 천막 자락이 왼쪽으로 떠 보인다.

- 가이드 일러스트 명세 총수 24개와 나열(배경 3, akello 6, apio 4, simba 2, jajja 1, driver 2, customer 2, 사물 4)이 일치해 그대로 제작했다. 사물 시트의 나머지 상태(basket empty·packed·at-stall, tomatoes on-vine·in-basket, mat folded, money none)는 명세 나열에 없어 상한 때문에 제외했다.
- 신규 외형은 driver·customer만 확정했다. 어른 인물은 어른 비례를 유지했고 전원 샌들·신발을 신었다.
- `akello_ride-boda`는 드레스 자락이 리본처럼 과하게 날리고 손에 작은 막대 같은 것이 보인다. `apio_ride-boda`는 손에 핸들 조각이 남아 있고 드레스가 크게 부풀어 날린다.
- `customer_smile`은 토마토 봉지가 아닌 작은 바구니를 들고 있다. `money_counted`의 지폐는 완전히 빈 종이처럼 보인다(글자·숫자 없음은 준수). `mat_spread`·`tomatoes_on-mat`은 마름모 각도로 놓여 있다.
- 그림 안에 글자는 없다. 지폐·동전·시장 가판대 모두 무늬만 있다.
