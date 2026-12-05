# astrologer-who-fell-into-a-well — The Astrologer Who Fell into a Well — 연출 가이드

*교훈: Look to what is near before reaching for what is far. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- astrologer — 외형: an old man who studies stars · 포즈: idle, gaze-up, walk, slip, fall, tremble, grateful, watch-steps
- traveller — 외형: a kind passerby with a rope · 포즈: idle, pull-rope, smile

## 사물 시트
- well — 상태: hidden → open → exited
- rope — 상태: coiled → lowered → used
- water — 상태: low → rising → high

## s1 — Night sky
- 배경: bg-01
- 등장: astrologer gaze-up [0.5, 0.3]
- 카메라: k1 zoom-in astrologer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter astrologer from bottom, pose idle
  - c2: pose astrologer gaze-up
  - c3: emphasise astrologer gaze-up
- 문장 (Int1):
  1. "The night sky shone with many bright stars." — c1
  2. "An astrologer stared up, dreaming of distant worlds." — c2
  3. "He whispered a wish to the shining sky." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s2 — Narrow path
- 배경: bg-02
- 등장: astrologer walk [0.3, 0.7]; well hidden [0.5, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move astrologer to [0.7, 0.7], pose walk
  - c2: pose astrologer gaze-up
  - c3: fx cool breeze sound
- 문장 (Int1):
  1. "He walked along a narrow path near the village." — c1, k1
  2. "His eyes stayed fixed on the glittering heavens." — c2
  3. "The cool breeze brushed his cheek gently." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2, c3

## s3 — Missed well
- 배경: bg-02
- 등장: astrologer gaze-up [0.5, 0.6]; well hidden [0.5, 0.8]
- 카메라: k1 zoom-in well 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose astrologer gaze-up
  - c2: pose astrologer slip
  - c3: pose well open
  - c4: move astrologer to [0.5, 0.9], pose fall
- 문장 (Int1):
  1. "He looked up and did not see the well." — c1
  2. "His foot slipped on the hidden edge." — c2, c3
  3. "He did not watch where he stepped." — c2, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s4 — Deep well
- 배경: bg-03
- 등장: astrologer fall [0.5, 0.5]; water low [0.5, 0.8]
- 카메라: k1 zoom-out astrologer 1.3x → 1.0x 2000ms
- 연출:
  - c1: move astrologer to [0.5, 0.9], pose fall
  - c2: pose astrologer tremble
  - c3: pose water rising
  - c4: fx echo sound
- 문장 (Int1):
  1. "He fell into a deep, dark well." — c1
  2. "Cold water rose around his trembling body." — c2, c3
  3. "Echoes of his fall rang in the darkness." — c2, c4, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4 · 4→c2, c4, k1

## s5 — Rescue
- 배경: bg-03
- 등장: astrologer tremble [0.5, 0.8]; traveller idle [0.5, 0.2]; rope coiled [0.5, 0.3]
- 카메라: k1 focus traveller 1.2x 1200ms
- 연출:
  - c1: enter traveller from top, pose idle
  - c2: move traveller to [0.5, 0.3], pose pull-rope
  - c3: pose rope lowered
  - c4: move astrologer to [0.5, 0.3], pose grateful
  - c5: pose traveller smile
- 문장 (Int1):
  1. "A traveller heard his cries and came quickly." — c1
  2. "He pulled the astrologer out with a rope." — c2, c3, c4
  3. "The traveller smiled and offered a warm blanket." — c5, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3, c4
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, c5

## s6 — Lesson learned
- 배경: bg-02
- 등장: astrologer watch-steps [0.5, 0.7]; traveller smile [0.7, 0.7]
- 연출:
  - c1: pose astrologer watch-steps
  - c2: pose astrologer gaze-up
  - c3: react traveller smile
  - c4: fx warm sound
- 문장 (Int1):
  1. "The astrologer learned to watch his steps carefully." — c1
  2. "He now looks at the ground before the stars." — c2
  3. "He thanked the traveller and promised to be careful." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4 · 4→c1, c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the astrologer notice the well ahead?' · 선택지: Yes, No · 정답: No · 힌트: His eyes stay fixed on the heavens.
- i2: quiz, after s5 — 'What did the traveller use to pull the astrologer up?' · 선택지: A rope, A ladder, A branch · 정답: A rope · 힌트: The traveller lowered a sturdy rope.
- i3: tap, after s1 — 'Tap the astrologer to see him gaze at the stars.' · 대상: astrologer · 반응: gaze-up react
- i4: tap, after s4 — 'Tap the water to see it rise.' · 대상: water · 반응: rising react
- i5: tap, after s6 — 'Tap the astrologer to see him watch his step.' · 대상: astrologer · 반응: watch-steps react

## 오디오
- 내레이션: 영국식 영어, 차분하고 생각에 잠긴 목소리
- 효과음: s2 시원한 바람 소리, s4 메아리 소리, s6 따뜻한 종소리

## 일러스트 명세
- 배경 (3장): bg-01 starry night sky; bg-02 narrow winding path beside sleeping village; bg-03 deep stone well interior
- 인물 포즈: astrologer idle, gaze-up, walk, slip, fall, tremble, grateful, watch-steps; traveller idle, pull-rope, smile
- 핵심 사물: well hidden; well open; well exited; rope coiled; rope lowered; rope used; water low; water rising; water high
- 총 파일 수: 23개 (상한 24개)
