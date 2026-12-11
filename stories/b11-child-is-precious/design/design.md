# B11 The Child Is Precious — 디자인

*테마: 탈무드 (B01 확정, B01–B50 공통) — 따뜻하고 질감 있는 민속 동화 일러스트. 종이·콜라주 질감, 흙빛 팔레트(황토색·올리브 그린·테라코타·갈색·크림색), 평면적인 형태에 거친 붓결, 큰 머리의 단순한 인물, 장식적인 큰 나뭇잎, 손으로 그린 듯한 따뜻함.*
*날짜: 2026-12-11 · 작업자: NU · 이미지 21장 (상한 24장 이내)*

## 명세 조정 사유 (총수 불일치)

가이드 일러스트 명세는 "총 파일 수: 21개"로 표기하지만 나열된 항목은 배경 3 + father 7 + baby 3 + neighbours 3 + rabbi 1 + fire 3 + house 2 + cot 2 + smoke 2 = 26개로 상한 24장을 넘는다. 장면 cue(등장·연출)에서 실제로 쓰이는 상태만 골라 21장으로 맞췄다.

- 생략: `father idle`, `baby cry`, `fire dying`, `fire out`, `cot in-house` — 어느 장면 cue에서도 사용되지 않음 (s1~s6 확인).
- 유지: cue에 등장하는 모든 상태. 특히 `smoke thick`(s4 c1)와 `smoke clearing`(s4 등장), `cot found`(s4 등장), `baby sleep`(s2 등장), `baby safe`(s4)를 모두 포함했다.

## 테마 및 화풍 (탈무드 시리즈 기준)

- **화풍**: B01과 같은 종이 오려 붙이기(콜라주)와 과슈/아크릴 거친 붓결의 민속 동화 일러스트.
- **색감**: 황토색(ochre), 올리브 그린(olive green), 따뜻한 갈색(umber/terracotta), 크림색(warm cream). 화재 장면은 주황·붉은 불꽃과 검은 연기로, 밤 배경은 짙은 청갈색 하늘로 대비를 줬다.
- **인물 비례**: 약간 큰 머리와 단순하고 따뜻한 인상, 선명한 실루엣, 거친 종이 질감의 의상.
- **배경 스타일**: 인물·동물·글자 없는 빈 공간. 가장자리에 장식적인 큰 잎, 중앙에 인물 배치 공간 확보. 화면 비율 4:3 기준.

## 캐릭터 시트 (전 포즈 외형 고정)

- **father (젊은 아버지)**: 갈색 머리, 짧은 갈색 수염, 기운 자국이 있는 올리브·갈색 튜닉과 밧줄 벨트, 갈색 바지, 샌들. 포즈 6장 — `run`, `cry`, `determined`, `carry-baby`, `speak`, `hold-baby`. (`carry-baby`·`hold-baby`에는 크림색 담요에 싸인 아기가 함께 그려져 있다.)
- **baby (아기)**: 크림색 담요에 싸인 작은 아기. 포즈 2장 — `sleep`(눈 감고 잠), `safe`(깨어 웃음).
- **neighbours (마을 사람들)**: 머리수건을 쓴 여자 1명과 모자 쓴 남자 2명, 갈색·테라코타 의상. 상반신 구도. 포즈 3장 — `shout`(손 들고 외침), `ask`(궁금해하며 묻기), `gather`(모여 듣기).
- **rabbi (랍비)**: 긴 흰 수염, 전통 갈색 로브와 머리 덮개, 상반신 구도. 포즈 1장 — `speak`.

## 핵심 사물 시트

- **fire**: `fire_burning.webp` — 주황·붉은 불꽃 다발과 불티.
- **house**: `house_burning.webp`(불타는 집, 검은 연기), `house_damaged.webp`(그을려 무너진 지붕, 불꽃 없음).
- **cot**: `cot_found.webp` — 크림색 담요와 베개가 있는 나무 아기 침대(빈 침대).
- **smoke**: `smoke_thick.webp`(짙고 검은 연기 구름), `smoke_clearing.webp`(옅게 걷히는 연기 줄기).

## 배경 스타일 및 목록 (빈 장소, 3장)

- **bg-01.webp**: `village` — 황혼빛 마을 광장, 황토색 집들과 테라코타 지붕, 올리브 나무.
- **bg-02.webp**: `street outside house` — 별 뜬 밤, 집 앞 돌 거리 (불·연기 없음, `house_burning`을 얹어 사용).
- **bg-03.webp**: `inside burning house` — 불빛이 가장자리에서 비치는 집 안, 침대와 점토 항아리, 연기 낀 분위기.

## 파일 목록 (총 21개)

| 파일 | 분류 | 비고 |
| --- | --- | --- |
| `bg-01.webp` | 배경 | village (RGB, ≤150,000바이트) |
| `bg-02.webp` | 배경 | street outside house (RGB, ≤150,000바이트) |
| `bg-03.webp` | 배경 | inside burning house (RGB, ≤150,000바이트) |
| `father_run.webp` | 인물 | 오른쪽으로 달림 (RGBA, ≤30,000바이트) |
| `father_cry.webp` | 인물 | 볼을 감싸고 울음 (RGBA, ≤30,000바이트) |
| `father_determined.webp` | 인물 | 결의에 차 달릴 자세 (RGBA, ≤30,000바이트) |
| `father_carry-baby.webp` | 인물 | 아기를 안고 달림 (RGBA, ≤30,000바이트) |
| `father_speak.webp` | 인물 | 손을 들어 말함 (RGBA, ≤30,000바이트) |
| `father_hold-baby.webp` | 인물 | 아기를 가슴에 안음 (RGBA, ≤30,000바이트) |
| `baby_sleep.webp` | 인물 | 담요 속에서 잠 (RGBA, ≤30,000바이트) |
| `baby_safe.webp` | 인물 | 깨어 웃음, 안전함 (RGBA, ≤30,000바이트) |
| `neighbours_shout.webp` | 인물 | 손 들고 외침 (RGBA, ≤30,000바이트) |
| `neighbours_ask.webp` | 인물 | 궁금해하며 물음 (RGBA, ≤30,000바이트) |
| `neighbours_gather.webp` | 인물 | 모여서 들음 (RGBA, ≤30,000바이트) |
| `rabbi_speak.webp` | 인물 | 손을 들어 가르침 (RGBA, ≤30,000바이트) |
| `fire_burning.webp` | 사물 | 타오르는 불꽃 (RGBA, ≤30,000바이트) |
| `house_burning.webp` | 사물 | 불타는 집 (RGBA, ≤30,000바이트) |
| `house_damaged.webp` | 사물 | 불에 그을린 집 (RGBA, ≤30,000바이트) |
| `cot_found.webp` | 사물 | 나무 아기 침대 (RGBA, ≤30,000바이트) |
| `smoke_thick.webp` | 사물 | 짙은 검은 연기 (RGBA, ≤30,000바이트) |
| `smoke_clearing.webp` | 사물 | 걷히는 옅은 연기 (RGBA, ≤30,000바이트) |
