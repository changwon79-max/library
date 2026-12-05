# oak-and-reeds — The Oak and the Reeds — 연출 가이드

*교훈: Better to bend than to break. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- oak — 외형: tall tree with rough bark · 포즈: idle, proud, broken
- reeds — 외형: cluster of soft green reeds · 포즈: idle, sway, bend-low, stand-up

## 사물 시트
- 없음

## s1 — By the river
- 배경: bg-01
- 등장: oak proud [0.3, 0.6]; reeds sway [0.7, 0.7]
- 카메라: k1 zoom-in reeds 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter oak from left, pose proud
  - c2: enter reeds from right, pose sway
  - c3: idle oak proud
  - c4: react reeds sway
- 문장 (Int1):
  1. "The tall oak stood proudly by the flowing river." — c1, c3
  2. "At its feet grew soft green reeds." — c2, c4, k1
  3. "They lived together for many happy years." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c3 · 3→c2, c4
- Int2 연결: 1→c1, c3 · 2→c2, c4, k1 · 3→c3

## s2 — The oak boasts
- 배경: bg-01
- 등장: oak proud [0.3, 0.5]; reeds sway [0.7, 0.7]
- 카메라: k1 focus oak 1.2x 1200ms
- 연출:
  - c1: pose oak proud
  - c2: react reeds sway
  - c3: emphasise oak proud
- 문장 (Int1):
  1. "'I am big and strong,' said the oak proudly." — c1, k1
  2. "'You little reeds are so weak,' he laughed." — c3
  3. "The reeds said nothing and moved gently in the breeze." — c1, c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, c2
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c1, c2

## s3 — The reeds answer
- 배경: bg-01
- 등장: reeds sway [0.7, 0.7]; oak proud [0.3, 0.5]
- 연출:
  - c1: pose reeds sway
  - c2: idle oak proud
  - c3: react reeds sway
- 문장 (Int1):
  1. "'Do not be so proud,' the reeds said in gentle voices." — c1, c3
  2. "'The wind can hurt a tree that will not bend.'" — c1, c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c3 · 2→c1, c2
- Int2 연결: 1→c1 · 2→c1, c3 · 3→c1, c2

## s4 — The storm arrives
- 배경: bg-02
- 등장: oak idle [0.3, 0.6]; reeds idle [0.7, 0.7]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: idle oak proud
  - c2: idle reeds sway
  - c3: fx thunder rumble
- 문장 (Int1):
  1. "That night, dark clouds covered the sky." — c1, k1
  2. "A storm came with heavy rain and loud wind." — c2, c3
  3. "Thunder rumbled over the hills." — c3
- Starter 연결: 1→k1, c3 · 2→c3
- Easy 연결: 1→k1 · 2→c3, k1
- Int2 연결: 1→k1, c3 · 2→c3, k1

## s5 — The oak breaks
- 배경: bg-02
- 등장: oak proud [0.3, 0.5]; reeds bend-low [0.7, 0.7]
- 카메라: k1 zoom-in oak 1.0x → 1.4x 2000ms
- 연출:
  - c1: pose oak proud
  - c2: pose oak broken
  - c3: pose reeds bend-low
  - c4: fx wind howl
  - c5: fx crack sound
- 문장 (Int1):
  1. "The wind pushed hard against the oak." — c1, c4, k1
  2. "The oak would not bend, so it broke with a crack." — c2, c5, k1
  3. "The little reeds bent low and let the wind pass." — c3, c4
- Starter 연결: 1→c1, c4 · 2→c1
- Easy 연결: 1→c1, c4 · 2→c2, c5
- Int2 연결: 1→c1, c4, k1 · 2→c2, c5, k1 · 3→c3, c4

## s6 — Morning after
- 배경: bg-03
- 등장: reeds stand-up [0.7, 0.6]; oak broken [0.3, 0.7]
- 카메라: k1 zoom-out reeds 1.3x → 1.0x 1500ms
- 연출:
  - c1: pose reeds stand-up
  - c2: idle oak broken
  - c3: pose reeds stand-up
  - c4: fx gentle river sound
- 문장 (Int1):
  1. "In the morning, the storm had gone." — k1, c4
  2. "The reeds stood up again, but the oak lay broken." — c1, c2
  3. "'Better to bend than to break,' the reeds said softly." — c3, c4
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c2 · 2→c1
- Int2 연결: 1→k1, c4 · 2→c1, c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the oak survive the storm?' · 선택지: Yes, No · 정답: No · 힌트: The reeds warn that trees which never bend break in great storms.
- i2: tap, after s1 — 'Tap the oak to see it stand proud.' · 대상: oak · 반응: proud react
- i3: tap, after s2 — 'Tap the reeds to see them sway.' · 대상: reeds · 반응: sway react
- i4: tap, after s5 — 'Tap the reeds to see them bend low.' · 대상: reeds · 반응: bend-low react
- i5: quiz, after s6 — 'What did the reeds whisper at the end?' · 선택지: 'Better to bend than to break', 'We are stronger than the oak', 'The wind is our friend' · 정답: 'Better to bend than to break'

## 오디오
- 내레이션: 영국식 영어, 차분하고 깊은 목소리
- 효과음: s4 천둥 소리, s5 바람 소리와 나무 부러지는 소리, s6 잔잔한 강물 소리

## 일러스트 명세
- 배경 (3장): bg-01 riverbank daytime; bg-02 riverbank stormy night; bg-03 riverbank morning
- 인물 포즈: oak idle, proud, broken; reeds idle, sway, bend-low, stand-up
- 핵심 사물: 없음
- 총 파일 수: 10개 (상한 24개)
