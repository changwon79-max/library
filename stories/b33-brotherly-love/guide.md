# brotherly-love — Brotherly Love — 연출 가이드

*교훈: Brothers should love one another. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- brothers — 외형: two kind-faced brothers · 포즈: idle, think, carry-sack, pour-grain, walk

## 사물 시트
- sack — 상태: empty → filled → emptied

## s1 — The brothers on the hill
- 배경: bg-01
- 등장: brothers idle [0.3, 0.7]; brothers idle [0.7, 0.7]
- 연출:
  - c1: enter brothers from left, pose idle
  - c2: enter brothers from right, pose idle
- 문장 (Int1):
  1. "Two brothers lived on a hill with their barns of grain." — c1, c2
  2. "They were kind and worked hard every day." — c1, c2
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2 · 2→c1, c2

## s2 — Family differences
- 배경: bg-01
- 등장: brothers idle [0.3, 0.7]; brothers idle [0.7, 0.7]
- 연출:
  - c1: enter brothers from left, pose idle
  - c2: enter brothers from right, pose idle
- 문장 (Int1):
  1. "The older brother had many children in his house." — c1
  2. "The younger brother lived all alone." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2

## s3 — The older brother shares grain
- 배경: bg-01
- 등장: brothers think [0.3, 0.7]; sack empty [0.35, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter brothers from left, pose think
  - c2: emphasise brothers think
  - c3: pose brothers carry-sack
  - c4: move brothers to [0.7, 0.7], pose carry-sack
  - c5: pose brothers pour-grain
  - c6: react sack emptied
- 문장 (Int1):
  1. "One night the older brother thought, 'My brother is alone.'" — c1
  2. "'He needs more grain than me.'" — c2
  3. "So he carried grain to his brother's barn in the dark." — c3, c4, c5
- Starter 연결: 1→c3, c4, c5
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c3, c4 · 2→c2 · 3→c5, c6

## s4 — The younger brother carries grain
- 배경: bg-01
- 등장: brothers carry-sack [0.2, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter brothers from left, pose carry-sack
  - c2: move brothers to [0.5, 0.7], pose carry-sack
  - c3: pose brothers think
  - c4: pose brothers pour-grain
  - c5: react sack emptied
  - c6: move brothers to [0.9, 0.7], pose walk
- 문장 (Int1):
  1. "That same night the younger brother thought, 'My brother has a big family.'" — c1, c3
  2. "He secretly carried grain to his brother's barn too." — c2, c4, c5
- Starter 연결: 1→c2, c4
- Easy 연결: 1→c1, c3 · 2→c3 · 3→c2, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5, c6

## s5 — Morning finds piles unchanged
- 배경: bg-01
- 등장: brothers idle [0.3, 0.7]; brothers idle [0.7, 0.7]
- 카메라: k1 focus brothers 1.2x 1200ms
- 연출:
  - c1: enter brothers from left, pose idle
  - c2: enter brothers from right, pose idle
  - c3: pose brothers think
  - c4: emphasise brothers think
- 문장 (Int1):
  1. "Each morning both brothers saw their grain piles were the same." — c1, c2, c3
  2. "'How strange!' they said." — c4, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, c3 · 2→c4, k1 · 3→c4

## s6 — Brothers meet and embrace
- 배경: bg-01
- 등장: brothers carry-sack [0.2, 0.7]; brothers carry-sack [0.8, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter brothers from left, pose carry-sack
  - c2: enter brothers from right, pose carry-sack
  - c3: move brothers to [0.5, 0.7], pose carry-sack
  - c4: pose brothers think
  - c5: pose brothers idle
  - c6: fx sacks dropping
- 문장 (Int1):
  1. "One dark night the brothers met on the hill." — c1, c2, c3
  2. "Each one was carrying grain." — c3
  3. "They laughed and hugged each other with love." — c5, c6
- Starter 연결: 1→c1, c2 · 2→c5, c6
- Easy 연결: 1→c1, c2, c3 · 2→c5, c6
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c5, c6

## s7 — Temple built on blessed hill
- 배경: bg-02
- 등장: 
- 카메라: 
- 연출:
  - c1: fx divine light
  - c2: fx Temple rising
  - c3: fx storytelling voice
- 문장 (Int1):
  1. "God saw their love and blessed that happy spot." — c1
  2. "Many years later the holy Temple was built there." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s5 — 'Will the brothers meet on the hill tonight?' · 선택지: Yes, No · 정답: Yes · 힌트: Both brothers carry grain across the hill at night.
- i2: tap, after s3 — 'Tap the brothers to see them think.' · 대상: brothers · 반응: think react
- i3: tap, after s4 — 'Tap the brothers to see them carry the sack.' · 대상: brothers · 반응: carry-sack react
- i4: tap, after s6 — 'Tap the brothers to see them embrace.' · 대상: brothers · 반응: idle react
- i5: quiz, after s7 — 'What was built on the hill many years later?' · 선택지: A temple, A house, A barn · 정답: A temple · 힌트: The holy Temple was built on that blessed ground.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s4 자루 부스럭 소리, s6 자루 떨어지는 소리, s7 종소리

## 일러스트 명세
- 배경 (2장): bg-01 hill with barns; bg-02 hill with Temple
- 인물 포즈: brothers idle, think, carry-sack, pour-grain, walk
- 핵심 사물: sack empty; sack filled; sack emptied
- 총 파일 수: 10개 (상한 24개)
