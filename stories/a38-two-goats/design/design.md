# A38 The Two Goats — 디자인

*테마: 이솝우화 (A01과 동일) — 밝고 선명한 3D 렌더링풍 동화 일러스트, 채도 높은 색감, 파란 하늘, 초록 초원, 동글동글한 형태, 큰 눈의 귀여운 동물, 부드러운 음영, 깨끗하고 밝은 분위기.*
*날짜: 2026-12-10 · 이미지 15장 (guide.md 일러스트 명세 15장 = 상한 24장 이내). 그림 안에 글자 없음.*

## 캐릭터

- **goats (두 염소)**: 정확히 두 마리 — 흰 털 염소와 갈색 털 염소, 굽은 뿔, 분홍 코, 처진 귀, 큰 친근한 눈. 포즈 9장 — idle, walk, proud, stare, push, fall, swim, shake, ashamed.

## 사물

- **bridge (다리)**: 상태 3장 — intact (멀쩡한 좁은 나무다리), cracking (갈라지는 다리), broken (부러진 다리).

## 배경

- **bg-01.webp**: 강 위 좁은 다리. 인물·동물 없음.
- **bg-02.webp**: 강 속 부러진 다리. 인물·동물 없음.
- **bg-03.webp**: 풀밭 강둑. 인물·동물 없음.

## 파일 목록 (전수 검증 통과)

| 파일 | 크기 (px) | 바이트 | 상한 | 비고 |
| --- | --- | --- | --- | --- |
| bg-01.webp | 1280×853 | 118,434 | 150KB | 강 위 좁은 다리 (RGB) |
| bg-02.webp | 1280×853 | 128,652 | 150KB | 부러진 다리 강 (RGB) |
| bg-03.webp | 1280×853 | 123,918 | 150KB | 풀밭 강둑 (RGB) |
| goats_idle.webp | 512×352 | 30,512 | 30KB | 서 있음 |
| goats_walk.webp | 512×310 | 30,564 | 30KB | 걸음 |
| goats_proud.webp | 512×346 | 30,324 | 30KB | 자랑스러움 |
| goats_stare.webp | 640×356 | 30,158 | 30KB | 노려봄 |
| goats_push.webp | 576×359 | 30,366 | 30KB | 밀침 |
| goats_fall.webp | 448×340 | 30,664 | 30KB | 떨어짐 |
| goats_swim.webp | 576×258 | 30,276 | 30KB | 헤엄침 |
| goats_shake.webp | 320×211 | 30,396 | 30KB | 몸 털기 |
| goats_ashamed.webp | 640×356 | 30,136 | 30KB | 부끄러움 |
| bridge_intact.webp | 640×263 | 30,548 | 30KB | 멀쩡한 다리 |
| bridge_cracking.webp | 640×184 | 29,342 | 30KB | 갈라지는 다리 |
| bridge_broken.webp | 640×200 | 28,256 | 30KB | 부러진 다리 |

## 방법

- 생성: 서브에이전트 4팀 (배경 3장, 두 염소 9포즈, 다리 3상태). 전 장 TU가 직접 눈으로 확인.
- 후처리: `stories-work/design/process_design.py` — 배경 RGB webp ≤150KB, 인물·사물은 rembg u2netp 투명 배경 + webp ≤30KB. 15장 ALL PASS.
- 합성 확인: bg-01 + bridge_intact + goats_push — 가장자리 깨끗, 흰 후광 없음.
