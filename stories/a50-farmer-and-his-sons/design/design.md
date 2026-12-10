# A50 The Farmer and His Sons — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 20장 (guide.md 일러스트 명세 항목 합계 20장; guide의 "총 파일 수 14개" 표기와 다름 — 명세에 적힌 항목을 전부 만듦, 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **farmer (농부)**: 나이 든 농부, 하얀 수염, 초록 셔츠, 큰 친근한 눈. 포즈 3장 — lie-ill, whisper, cough.
- **sons (아들들)**: 정확히 세 형제, 빨강·파랑·초록 셔츠, 갈색 바지, 큰 친근한 눈. 포즈 6장 — stand-worried, nod, dig, stand-tired, celebrate, farm.

## 배경·사물

- **bg-01.webp**: 농부의 침실. 인물·동물 없음.
- **bg-02.webp**: 포도밭. 인물·동물 없음.
- **vineyard-soil (포도밭 흙)**: untilled, dug, fertile 3상태.
- **treasure (보물)**: hidden, sought, absent 3상태.
- **vines (포도나무)**: dormant, growing, bountiful 3상태.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×960 | 95,422 | 150KB | 침실 (RGB) |
| bg-02.webp | 1280×960 | 98,050 | 150KB | 포도밭 (RGB) |
| farmer_lie-ill.webp | 640×519 | 29,908 | 30KB | 아파 누움 |
| farmer_whisper.webp | 640×447 | 30,378 | 30KB | 속삭임 |
| farmer_cough.webp | 640×479 | 30,330 | 30KB | 기침 |
| sons_stand-worried.webp | 384×297 | 30,112 | 30KB | 걱정하며 섬 |
| sons_nod.webp | 384×313 | 30,696 | 30KB | 끄덕임 |
| sons_dig.webp | 384×284 | 30,588 | 30KB | 땅 팜 |
| sons_stand-tired.webp | 384×260 | 30,540 | 30KB | 지쳐 섬 |
| sons_celebrate.webp | 384×254 | 30,502 | 30KB | 축하 |
| sons_farm.webp | 320×238 | 30,114 | 30KB | 농사 |
| vineyard-soil_untilled.webp | 640×373 | 28,520 | 30KB | 굳은 흙 |
| vineyard-soil_dug.webp | 640×462 | 30,708 | 30KB | 판 흙 |
| vineyard-soil_fertile.webp | 512×385 | 30,286 | 30KB | 기름진 흙 |
| treasure_hidden.webp | 640×375 | 29,796 | 30KB | 숨은 보물 |
| treasure_sought.webp | 640×605 | 29,646 | 30KB | 찾는 보물 |
| treasure_absent.webp | 576×332 | 30,148 | 30KB | 빈 구덩이 |
| vines_dormant.webp | 351×384 | 30,628 | 30KB | 겨울 포도나무 |
| vines_growing.webp | 448×344 | 29,984 | 30KB | 자라는 포도나무 |
| vines_bountiful.webp | 512×341 | 30,200 | 30KB | 풍성한 포도나무 |

## 방법

- 생성: 서브에이전트 5팀 (배경 2장, 농부 3포즈, 아들들 6포즈, 흙·보물·포도나무 각 3상태). 얼굴이 생긴 vineyard-soil_untilled는 다시 생성. 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 재시작으로 끊긴 마지막 1장은 rest 작업으로 마저 처리. 20장 ALL PASS.
- 합성 확인: bg-02 + sons_celebrate + vines_bountiful — 가장자리 깨끗, 흰 후광 없음.
