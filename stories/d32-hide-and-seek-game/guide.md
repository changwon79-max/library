# hide-and-seek-game — The Hide-and-Seek Game — 연출 가이드

*교훈: Play safe, play together. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 작은 천 가방을 멘 소녀 · 포즈: idle, smile, run, hide, lonely, happy, sorry
- Opolot — 외형: 손을 들어 세는 소년 · 포즈: idle, count, laugh, search, shout
- Auma — 외형: 카사바 밭 뒤에 숨는 소녀 · 포즈: idle, hide, laugh, run, shout, search
- Jajja — 외형: 저녁 이야기를 하는 할머니 · 포즈: story-tell

## 사물 시트
- mango — 상태: on-tree → picked → shared

## s1 — Meeting at the mango tree
- 배경: bg-01
- 등장: Akello idle [0.2, 0.7]; Opolot idle [0.5, 0.7]; Auma idle [0.8, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: enter Opolot from right, pose idle
  - c3: enter Auma from right, pose idle
  - c4: pose Akello smile
  - c5: emphasise Opolot idle
- 문장 (Int1):
  1. "One sunny afternoon, Akello, Opolot and Auma met under the big mango tree." — c1, c2, c3
  2. "'Let us play hide-and-seek,' said Akello with a smile." — c4, k1
  3. "'Good idea,' said Opolot, 'I will count first.'" — c5
- Starter 연결: 1→c1, c2, c3 · 2→c1, c2, c3
- Easy 연결: 1→c1, c2, c3 · 2→c1, c2, c3 · 3→c4, k1
- Int2 연결: 1→c1, c2, c3 · 2→c4, k1 · 3→c5

## s2 — Counting and hiding
- 배경: bg-01
- 등장: Opolot count [0.5, 0.7]; Akello run [0.2, 0.6]; Auma run [0.8, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose Opolot count
  - c2: move Akello to [0.1, 0.6], pose run
  - c3: move Auma to [0.9, 0.6], pose run
  - c4: exit Akello to left
  - c5: exit Auma to right
- 문장 (Int1):
  1. "Opolot closed his eyes and counted to ten." — c1
  2. "Akello and Auma ran away fast to hide." — c2, c3, k1
- Starter 연결: 1→c1 · 2→c2, c3, k1
- Easy 연결: 1→c1 · 2→c2, c3, k1
- Int2 연결: 1→c1, c2, c3 · 2→c1 · 3→c2, c3, k1

## s3 — Finding Auma
- 배경: bg-02
- 등장: Opolot search [0.3, 0.7]; Auma hide [0.7, 0.7]
- 카메라: k1 focus Auma 1.2x 1200ms
- 연출:
  - c1: enter Opolot from left, pose search
  - c2: enter Auma from right, pose hide
  - c3: pose Opolot laugh
  - c4: react Auma laugh
  - c5: pose Opolot search
- 문장 (Int1):
  1. "Opolot found Auma behind the cassava garden." — c1, c2, k1
  2. "'Found you!' he laughed." — c3, c4
  3. "But he could not find Akello anywhere." — c5
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1, c2, k1 · 2→c5
- Int2 연결: 1→c1, c2, k1 · 2→c5 · 3→c5

## s4 — Akello hides far away
- 배경: bg-03
- 등장: Akello hide [0.5, 0.6]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose hide
  - c2: pose Akello lonely
  - c3: fx birds go quiet
- 문장 (Int1):
  1. "Akello hid far away near the borehole path." — c1, k1
  2. "She sat alone behind a bush for a long time." — c2, k1
  3. "Nobody came, and the sun began to go down." — c3, k1
- Starter 연결: 1→c1, k1 · 2→c2, k1
- Easy 연결: 1→c1, k1 · 2→c2, k1 · 3→c2, c3, k1
- Int2 연결: 1→c1, k1 · 2→c2, c3, k1 · 3→c2, k1

## s5 — Friends call Akello back
- 배경: bg-03
- 등장: Akello happy [0.5, 0.6]; Opolot shout [0.2, 0.5]; Auma shout [0.8, 0.5]
- 카메라: k1 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Akello happy
  - c2: pose Opolot shout
  - c3: pose Auma shout
  - c4: move Akello to [0.5, 0.5], pose run
- 문장 (Int1):
  1. "Then Akello heard her friends calling her name." — c1
  2. "'Akello! Where are you?' they shouted." — c2, c3
  3. "She felt happy and ran back to them." — c4, k1
- Starter 연결: 1→c1 · 2→c4, k1
- Easy 연결: 1→c1 · 2→c4, k1
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4, k1

## s6 — Playing together again
- 배경: bg-01
- 등장: Akello sorry [0.3, 0.7]; Opolot search [0.5, 0.7]; Auma search [0.7, 0.7]; Jajja story-tell [0.5, 0.4]
- 카메라: k1 zoom-in mango 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Akello sorry
  - c2: pose Akello hide
  - c3: pose Opolot search
  - c4: pose Auma search
  - c5: pose Akello happy
  - c6: pose Opolot laugh
  - c7: pose Auma laugh
  - c8: enter Jajja from left, pose story-tell
  - c9: emphasise mango shared
  - c10: fx laughter
- 문장 (Int1):
  1. "'Sorry, I hid too far,' said Akello." — c1
  2. "They played again, and this time she hid behind the mango tree." — c2, c3, c4
  3. "'Play safe, play together,' they all said, laughing over sweet mangoes." — c5, c8, c9
- Starter 연결: 1→c1 · 2→c2, c3, c4
- Easy 연결: 1→c1 · 2→c2, c3, c4 · 3→c5, c8, c9
- Int2 연결: 1→c1 · 2→c2 · 3→c5, c8, k1 · 4→c6, c7, c10
## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Where will Akello hide?' · 선택지: Near the tree, Far away by the borehole, Behind the cassava · 정답: Far away by the borehole · 힌트: She wants to win the game.
- i2: tap, after s3 — 'Tap Opolot to help him search.' · 대상: Opolot · 반응: search react
- i3: tap, after s5 — 'Tap Akello to run home.' · 대상: Akello · 반응: run react
- i4: quiz, after s4 — 'Why did Akello hide so far away?' · 선택지: To win the game, To see the borehole, To be alone · 정답: To win the game · 힌트: She waited because she wanted to win.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 부드러운 목소리
- 효과음: s2 숫자 세는 소리, s3 웃음 소리, s4 새소리 그침, s5 부르는 소리, s6 웃음과 망고 먹는 소리

## 일러스트 명세
- 배경 (3장): bg-01 yard with mango tree; bg-02 cassava garden; bg-03 borehole path
- 인물 포즈: Akello idle, smile, run, hide, lonely, happy, sorry; Opolot idle, count, laugh, search, shout; Auma idle, hide, laugh, run, shout, search; Jajja story-tell
- 핵심 사물: mango on-tree; mango shared
- 총 파일 수: 24개 (상한 24개)