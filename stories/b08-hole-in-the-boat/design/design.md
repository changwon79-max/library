# B08 The Hole in the Boat — 디자인

*테마: 탈무드 (B01 확정, B01–B50 공통) — 따뜻하고 질감 있는 민속 동화 일러스트. 종이·콜라주 질감, 흙빛 팔레트(황토색·올리브 그린·테라코타·갈색·크림색), 평면적인 형태에 거친 붓결, 큰 머리의 단순한 인물, 장식적인 큰 나뭇잎, 손으로 그린 듯한 따뜻함.*
*날짜: 2026-12-11 · 작업자: NU · 이미지 23장 (상한 24장 이내)*

## 명세 총수 불일치와 조정

- `guide.md` 일러스트 명세는 총 21개라고 적혀 있지만, 나열된 상태를 다 세면 배경 1 + 인물 포즈 14 + 핵심 사물 상태 17 = 32개로 상한 24개를 넘는다.
- 그래서 장면 cue에서 실제로 쓰이는 상태만 골라 총 23개로 만들었다: 배경 1, man 6, passengers 8, 핵심 사물 8.
- 상한 때문에 cue 미사용 상태는 생략했다: drill `unused`/`set-aside`, hole `none`/`plugged`, water `none`/`high`/`drained`, cloth `stored`, bucket `stored`.

## 테마 및 화풍 (탈무드 시리즈 기준)

- **화풍**: B01과 같은 종이 오려 붙이기(콜라주)와 과슈/아크릴 거친 붓결의 민속 동화 일러스트.
- **색감**: 황토색(ochre), 올리브 그린(olive green), 따뜻한 갈색(umber/terracotta), 크림색(warm cream). 바다와 물에는 부드러운 파랑을 더했다.
- **인물 비례**: 약간 큰 머리와 단순하고 따뜻한 인상, 선명한 실루엣, 거친 종이 질감의 의상.
- **배경 스타일**: 인물·동물·글자 없는 빈 공간. 가장자리에 장식적인 큰 잎, 중앙 갑판에 인물 배치 공간 확보. 화면 비율 4:3 기준.

## 캐릭터 시트 (전 포즈 외형 고정)

- **man (구멍을 뚫는 남자)**: 짧은 검은 머리와 작은 수염, 어두운 키파, 갈색 로브와 크림색 바지, 밧줄 벨트, 샌들. 포즈 6장 — `idle`, `drill`, `defend`, `panic`, `work`, `ashamed`.
- **passengers (승객들, 3인 그룹)**: 올리브 머리수건과 테라코타 드레스의 나이 든 여성, 올리브 그린 튜닉의 수염 난 남성, 곱슬머리에 겨자색 튜닉과 크림 앞치마의 젊은 남성. 포즈 8장 — `idle`, `chat`, `afraid`, `shout`, `panic`, `work`, `cheer`, `forgive`.

## 핵심 사물 시트

- `drill_drilling.webp`: 나무 판자를 뚫는 손드릴과 말려 오르는 나무 부스러기.
- `hole_drilled.webp`: 판자에 뚫린 둥근 구멍과 물방울.
- `water_rising.webp`: 거품을 일으키며 솟아오르는 바닷물.
- `boat_floating.webp`: 잔잔한 파도 위에 떠 있는 돛단배.
- `boat_sinking.webp`: 거친 파도에 기울어 가라앉는 배.
- `boat_safe.webp`: 다시 바로 서서 안전해진 배와 햇빛 반짝임.
- `cloth_plugging.webp`: 판자 구멍을 막은 크림색 천.
- `bucket_in-use.webp`: 물을 쏟아내는 나무 양동이.

## 배경 스타일 및 목록 (빈 장소, 1장)

- **bg-01.webp**: `boat deck on calm sea` — 잔잔한 바다 위 고대 돛단배의 빈 나무 갑판. 낮은 벤치와 난간, 돛대와 접힌 크림색 돛, 멀리 부드러운 언덕, 장식적인 큰 잎.

## 파일 목록 (총 23개)

| 파일 | 분류 | 비고 |
| --- | --- | --- |
| `bg-01.webp` | 배경 | boat deck on calm sea (RGB, ≤150,000바이트) |
| `man_idle.webp` | 인물 | 차분히 섬 (RGBA, ≤30,000바이트) |
| `man_drill.webp` | 인물 | 무릎 꿇고 몰래 구멍을 뚫음 (RGBA, ≤30,000바이트) |
| `man_defend.webp` | 인물 | 두 손을 들고 변명함 (RGBA, ≤30,000바이트) |
| `man_panic.webp` | 인물 | 머리를 감싸고 겁먹음 (RGBA, ≤30,000바이트) |
| `man_work.webp` | 인물 | 무릎 꿇고 천으로 구멍을 막음 (RGBA, ≤30,000바이트) |
| `man_ashamed.webp` | 인물 | 고개 숙이고 부끄러워함 (RGBA, ≤30,000바이트) |
| `passengers_idle.webp` | 인물 | 승객들 나란히 섬 (RGBA, ≤30,000바이트) |
| `passengers_chat.webp` | 인물 | 즐겁게 이야기함 (RGBA, ≤30,000바이트) |
| `passengers_afraid.webp` | 인물 | 서로 붙잡고 겁먹음 (RGBA, ≤30,000바이트) |
| `passengers_shout.webp` | 인물 | 손가락질하며 항의함 (RGBA, ≤30,000바이트) |
| `passengers_panic.webp` | 인물 | 팔을 휘저으며 패닉 (RGBA, ≤30,000바이트) |
| `passengers_work.webp` | 인물 | 양동이와 천으로 함께 일함 (RGBA, ≤30,000바이트) |
| `passengers_cheer.webp` | 인물 | 팔을 들고 환호함 (RGBA, ≤30,000바이트) |
| `passengers_forgive.webp` | 인물 | 열린 손으로 용서함 (RGBA, ≤30,000바이트) |
| `drill_drilling.webp` | 사물 | 판자를 뚫는 손드릴 (RGBA, ≤30,000바이트) |
| `hole_drilled.webp` | 사물 | 뚫린 구멍과 물방울 (RGBA, ≤30,000바이트) |
| `water_rising.webp` | 사물 | 솟아오르는 바닷물 (RGBA, ≤30,000바이트) |
| `boat_floating.webp` | 사물 | 떠 있는 돛단배 (RGBA, ≤30,000바이트) |
| `boat_sinking.webp` | 사물 | 가라앉는 배 (RGBA, ≤30,000바이트) |
| `boat_safe.webp` | 사물 | 안전해진 배 (RGBA, ≤30,000바이트) |
| `cloth_plugging.webp` | 사물 | 구멍을 막은 천 (RGBA, ≤30,000바이트) |
| `bucket_in-use.webp` | 사물 | 물 쏟아내는 양동이 (RGBA, ≤30,000바이트) |
