# ass-and-load-of-salt — The Ass and the Load of Salt — 연출 가이드

*교훈: The same trick does not work twice. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- ass — 외형: 회색 털과 긴 귀를 가진 당나귀 · 포즈: idle, walk, slip, smug, careful, struggle
- merchant — 외형: 모자와 앞치마를 두른 상인 · 포즈: idle, walk, load, cross, explain

## 사물 시트
- salt-bags — 상태: loaded → dissolved
- sponge-bags — 상태: dry → soaked-heavy

## s1 — Loading the salt
- 배경: bg-01
- 등장: merchant idle [0.3, 0.7]; ass idle [0.7, 0.7]
- 카메라: k1 zoom-in ass 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter merchant from left, pose idle
  - c2: enter ass from right, pose idle
  - c3: pose merchant load
  - c4: pose merchant idle
  - c5: pose ass idle
- 문장 (Int1):
  1. "A merchant had a patient ass." — c1, c2, c3
  2. "One morning he filled the bags with salt." — c4
  3. "'Hold still,' he said, lifting them onto the ass's back." — c5, k1
- Starter 연결: 1→c3
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c5, k1

## s2 — On the road to the stream
- 배경: bg-02
- 등장: merchant walk [0.2, 0.7]; ass walk [0.4, 0.7]
- 카메라: k1 pan right 0.4; k2 focus ass 1.2x 1200ms
- 연출:
  - c1: enter merchant from left, pose walk
  - c2: enter ass from left, pose walk
  - c3: move merchant to [0.8, 0.7], pose walk
  - c4: move ass to [0.6, 0.7], pose walk
  - c5: pose ass careful
- 문장 (Int1):
  1. "The ass walked along the dusty road to market." — c1, c2, k1
  2. "Soon they came to a shallow stream." — c3, c4, k2
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4, k2
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, k2 · 3→c5

## s3 — The salt dissolves
- 배경: bg-03
- 등장: ass slip [0.5, 0.6]
- 카메라: k1 zoom-in ass 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter ass from top, pose slip
  - c2: pose ass idle
  - c3: pose ass smug
  - c4: move ass to [0.5, 0.4], pose walk
  - c5: fx salt dissolving with soft splash
- 문장 (Int1):
  1. "The ass slipped and fell in the water." — c1
  2. "The salt melted away and the load felt light." — c2, c5, k1
  3. "'That was easy!' thought the ass." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c5
- Easy 연결: 1→c1 · 2→c2, c5 · 3→c3
- Int2 연결: 1→c1 · 2→c2, c5, k1 · 3→c3, c4

## s4 — The ass tricks again
- 배경: bg-03
- 등장: merchant walk [0.3, 0.7]; ass smug [0.5, 0.7]
- 카메라: k1 zoom-in ass 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter merchant from left, pose walk
  - c2: enter ass from left, pose smug
  - c3: pose ass slip
  - c4: pose ass idle
  - c5: pose ass smug
  - c6: fx splash and salt dissolving
- 문장 (Int1):
  1. "The next day the merchant loaded salt again." — c1, c2
  2. "The ass fell in the stream on purpose." — c3, c6
  3. "'My clever trick works!' he thought." — c5, k1
- Starter 연결: 1→c3 · 2→c4, c6
- Easy 연결: 1→c1, c2 · 2→c3, c6 · 3→c1
- Int2 연결: 1→c1, c2 · 2→c3, c6 · 3→c5, k1

## s5 — Sponges replace salt
- 배경: bg-01
- 등장: merchant cross [0.3, 0.7]; ass idle [0.7, 0.7]
- 카메라: k1 focus merchant 1.2x 1200ms
- 연출:
  - c1: enter merchant from left, pose cross
  - c2: enter ass from right, pose idle
  - c3: pose merchant load
  - c4: pose ass idle
  - c5: fx bag filling sound
- 문장 (Int1):
  1. "The merchant was cross." — c1
  2. "He filled the bags with soft sponges instead." — c3, c4, k1
- Starter 연결: 1→c3
- Easy 연결: 1→c3, k1
- Int2 연결: 1→c1 · 2→c3, k1

## s6 — The sponges grow heavy
- 배경: bg-03
- 등장: ass smug [0.5, 0.5]
- 카메라: k1 zoom-in ass 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter ass from left, pose smug
  - c2: pose ass slip
  - c3: pose ass struggle
  - c4: pose ass idle
  - c5: fx splash and water soaking
  - c6: fx groan
- 문장 (Int1):
  1. "The ass slipped in the stream again." — c1, c2
  2. "But the wet sponges grew very heavy." — c3, c5, k1
  3. "'Oh no!' groaned the poor ass." — c4, c6
- Starter 연결: 1→c2 · 2→c3, c5
- Easy 연결: 1→c2 · 2→c3, c5 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c3, c5, k1 · 3→c4, c6

## s7 — The lesson learned
- 배경: bg-02
- 등장: merchant explain [0.3, 0.7]; ass struggle [0.5, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter merchant from left, pose explain
  - c2: enter ass from right, pose struggle
  - c3: pose ass careful
  - c4: move merchant to [0.6, 0.7], pose walk
  - c5: move ass to [0.4, 0.7], pose careful
- 문장 (Int1):
  1. "The ass walked home slowly and carefully." — c1, c2
  2. "He never played tricks in the water again." — c3, c5, k1
- Starter 연결: 1→c3, c5, k1 · 2→c3
- Easy 연결: 1→c3, c5, k1 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3, c5, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the ass try the same trick again?' · 선택지: Yes, No · 정답: Yes · 힌트: The ass thought it was a wonderful trick.
- i2: quiz, after s6 — 'Why did the load become heavy this time?' · 선택지: The sponges soaked up water, The salt came back, The merchant added stones · 정답: The sponges soaked up water · 힌트: The sponges were thirsty.
- i3: tap, after s1 — 'Tap the ass to feel the heavy load.' · 대상: ass · 반응: idle react
- i4: tap, after s7 — 'Tap the merchant to hear the lesson.' · 대상: merchant · 반응: explain react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 이야기꾼 목소리
- 효과음: s3 소금 녹는 소리, s4 물보라와 소금 녹는 소리, s5 자루 채우는 소리, s6 스펀지 물 흡수 소리, s6 신음 소리

## 일러스트 명세
- 배경 (3장): bg-01 merchant's yard; bg-02 dusty road through fields; bg-03 shallow stream
- 인물 포즈: ass idle, walk, slip, smug, careful, struggle; merchant idle, walk, load, cross, explain
- 핵심 사물: salt-bags loaded; salt-bags dissolved; sponge-bags dry; sponge-bags soaked-heavy
- 총 파일 수: 18개 (상한 24개)
