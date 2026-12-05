# friend — A Friend — 연출 가이드

*교훈: A true friend stands by you when you are in need. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- man — 외형: 평범한 옷을 입은 남자 · 포즈: idle, talk, worried, call, tired, thank, understand
- friend — 외형: 평범한 옷을 입은 남자 · 포즈: idle, talk, smile, walk, work, tired

## 사물 시트
- 없음

## s1 — The small town
- 배경: bg-01
- 등장: man idle [0.2, 0.7]; friend idle [0.8, 0.7]
- 카메라: k1 pan right 0.5
- 연출:
  - c1: enter man from left, pose idle
  - c2: enter friend from right, pose idle
  - c3: pose man talk
  - c4: pose friend talk
- 문장 (Int1):
  1. "Long ago, a man lived in a small town." — c1
  2. "His good friend lived just down the road." — c2, k1
  3. "Every day they talked and laughed together." — c3, c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — The question
- 배경: bg-01
- 등장: man talk [0.4, 0.6]; friend smile [0.6, 0.6]
- 카메라: k1 zoom-in friend 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose man talk
  - c2: pose friend smile
  - c3: pose friend talk
- 문장 (Int1):
  1. "One day the man asked, 'What is a true friend?'" — c1
  2. "His friend smiled and said, 'You will see one day.'" — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3, k1

## s3 — Trouble at night
- 배경: bg-02
- 등장: man worried [0.5, 0.6]
- 카메라: k1 zoom-in man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose man worried
  - c2: pose man call
  - c3: fx telephone ring sound
- 문장 (Int1):
  1. "One cold night, trouble came to the man's house." — c1
  2. "He called his friend at once." — c2
  3. "'Please come and help me!' he said." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3, k1

## s4 — Through the dark
- 배경: bg-03
- 등장: friend walk [0.2, 0.7]
- 카메라: k1 pan left 0.4
- 연출:
  - c1: enter friend from right, pose walk
  - c2: move friend to [0.8, 0.7], pose walk
  - c3: emphasise friend walk
- 문장 (Int1):
  1. "The friend got up from his warm bed." — c1
  2. "He walked through the dark streets to help." — c2, k1
  3. "The night was cold, but he did not stop." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s5 — All through the night
- 배경: bg-02
- 등장: friend work [0.4, 0.6]; man tired [0.6, 0.6]
- 카메라: k1 focus friend 1.2x 1200ms
- 연출:
  - c1: pose friend work
  - c2: pose man tired
  - c3: emphasise friend work
- 문장 (Int1):
  1. "The friend stayed all through the night." — c1
  2. "He worked and worked until the trouble was gone." — c1, c3, k1
  3. "The man watched him with tired eyes." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1, c3, k1 · 2→c2

## s6 — Morning understanding
- 배경: bg-02
- 등장: man thank [0.4, 0.6]; friend tired [0.6, 0.6]
- 카메라: k1 zoom-out man 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose man thank
  - c2: pose friend tired
  - c3: pose man understand
- 문장 (Int1):
  1. "In the morning the man said, 'Thank you, my friend.'" — c1
  2. "He understood at last." — c3
  3. "A true friend stands by you when you are in need." — c1, c2, c3
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3 · 3→c1, c2, c3
- Int2 연결: 1→c1 · 2→c1 · 3→c3 · 4→c1, c2, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'What will a true friend do?' · 선택지: Help at once, Wait until morning, Send a message · 정답: Help at once · 힌트: The friend smiles and says 'You will see one day.'
- i2: tap, after s3 — 'Tap the man to hear him call.' · 대상: man · 반응: call react
- i3: tap, after s5 — 'Tap the friend to see him work.' · 대상: friend · 반응: work react
- i4: quiz, after s6 — 'What does a true friend do?' · 선택지: Stands by you in need, Gives gifts, Tells jokes · 정답: Stands by you in need · 힌트: The man learned this in the morning.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s3 전화벨 소리

## 일러스트 명세
- 배경 (4장): bg-01 small town street; bg-02 man's house interior; bg-03 dark quiet street; bg-04 friend's bedroom
- 인물 포즈: man idle, talk, worried, call, tired, thank, understand; friend idle, talk, smile, walk, work, tired
- 핵심 사물: 없음
- 총 파일 수: 17개 (상한 24개)
