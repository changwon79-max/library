# goso-the-teacher — Goso the Teacher — 연출 가이드

*교훈: Teaching is the joy of sharing. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Goso — 외형: 친절한 교사 복장의 남성 · 포즈: idle, walk-slow, carry-drum-book, teach-story, sing-song, bow-thank
- villagers — 외형: 다양한 연령의 마을 사람들 무리 · 포즈: idle, gather-around, listen-close, clap-softly, cheer-warmly

## 사물 시트
- drum — 상태: carried → played → rested
- book — 상태: carried → opened → closed

## s1 — Goso arrives
- 배경: bg-01
- 등장: Goso walk-slow [0.2, 0.7]
- 카메라: k1 zoom-in Goso 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Goso from left, pose walk-slow
  - c2: pose Goso carry-drum-book
  - c3: fx golden sunlight shimmer
- 문장 (Int1):
  1. "Goso walked slowly to the village square." — c1
  2. "He carried a bright drum and a red book." — c2
  3. "The golden sun shone brightly on his path." — c3, k1
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — Villagers gather
- 배경: bg-02
- 등장: Goso teach-story [0.5, 0.6]; villagers gather-around [0.5, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter villagers from right, pose gather-around
  - c2: pose Goso teach-story
  - c3: react villagers listen-close
- 문장 (Int1):
  1. "Villagers gathered eagerly around Goso." — c1
  2. "'Come and learn something new today,' he said with a smile." — c2
  3. "Young children sat close to hear his words." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s3 — Story time
- 배경: bg-02
- 등장: Goso teach-story [0.5, 0.6]; villagers listen-close [0.5, 0.7]
- 연출:
  - c1: pose Goso teach-story
  - c2: emphasise Goso teach-story
  - c3: react villagers listen-close
  - c4: fx laughter rises
- 문장 (Int1):
  1. "Goso told an old story about a clever hare." — c1
  2. "The hare outwitted a very greedy lion." — c2
  3. "Everyone laughed loudly at the hare's clever trick." — c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s4 — Song time
- 배경: bg-02
- 등장: Goso sing-song [0.5, 0.6]; villagers listen-close [0.5, 0.7]
- 카메라: k1 zoom-in Goso 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose Goso sing-song
  - c2: emphasise Goso sing-song
  - c3: react villagers listen-close
  - c4: fx melody floats softly
- 문장 (Int1):
  1. "Goso sang a bright song about the sun." — c1
  2. "His voice rose clear and warm." — c2, k1
  3. "The melody floated softly over the quiet square." — c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — Learning
- 배경: bg-02
- 등장: Goso teach-story [0.5, 0.6]; villagers listen-close [0.5, 0.7]
- 연출:
  - c1: pose Goso teach-story
  - c2: react villagers clap-softly
  - c3: emphasise villagers listen-close
- 문장 (Int1):
  1. "Villagers listened carefully and learned the lesson." — c1, c3
  2. "They clapped softly and whispered the moral." — c2
  3. "They promised to share the story at home." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c3

## s6 — Farewell
- 배경: bg-02
- 등장: Goso bow-thank [0.5, 0.6]; villagers cheer-warmly [0.5, 0.7]
- 카메라: k1 zoom-out Goso 1.2x → 1.0x 2000ms
- 연출:
  - c1: pose Goso bow-thank
  - c2: react villagers cheer-warmly
  - c3: fx cheering sound
- 문장 (Int1):
  1. "Everyone thanked Goso warmly for his teaching." — c1, c2
  2. "Goso bowed and promised to return soon." — c1
  3. "The village felt deeply hopeful and united." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c2 · 4→c3, k1

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will Goso teach the villagers?' · 선택지: A story, A song, Both · 정답: Both · 힌트: He carries a drum and a book.
- i2: tap, after s3 — 'Tap Goso to hear the story.' · 대상: Goso · 반응: teach-story react
- i3: tap, after s4 — 'Tap the villagers to hear them clap.' · 대상: villagers · 반응: clap-softly react
- i4: quiz, after s5 — 'What did the villagers promise to do?' · 선택지: Share the story, Build a house, Plant a tree · 정답: Share the story · 힌트: They promised to share at home.
- i5: tap, after s6 — 'Tap Goso to see him bow.' · 대상: Goso · 반응: bow-thank react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 지적인 목소리
- 효과음: s3 웃음 소리, s4 멜로디 소리, s6 환호 소리

## 일러스트 명세
- 배경 (2장): bg-01 dirt path to village square; bg-02 village square
- 인물 포즈: Goso idle, walk-slow, carry-drum-book, teach-story, sing-song, bow-thank; villagers idle, gather-around, listen-close, clap-softly, cheer-warmly
- 핵심 사물: drum carried; drum played; drum rested; book carried; book opened; book closed
- 총 파일 수: 19개 (상한 24개)
