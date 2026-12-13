# deborah-the-judge — Deborah the Judge — 연출 가이드

*교훈: God gives wisdom to those who listen. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- deborah — 외형: 머리 수건을 쓴 지혜로운 여자 · 포즈: idle, speak, sing
- barak — 외형: 군사 지도자 남자 · 포즈: idle, listen, lead
- crowd — 외형: 이스라엘 백성 무리 · 포즈: idle, cheer, sing
- soldiers — 외형: 이스라엘 군사 무리 · 포즈: march, idle

## 사물 시트
- palm-tree — 상태: shade
- river — 상태: calm → flooded
- chariot — 상태: stuck

## s1 — A sad time
- 배경: bg-01
- 등장: crowd idle [0.45, 0.8]; soldiers idle [0.75, 0.75]; chariot stuck [0.12, 0.8]
- 카메라: k1 zoom-in crowd 1.0x → 1.3x 1800ms
- 연출:
  - c1: pose crowd idle
  - c2: enter soldiers from right, pose idle
  - c3: fx distant chariot wheels
  - c4: enter chariot from fade
- 문장 (Int1):
  1. "God's people were suffering under a cruel king." — c1, k1
  2. "His general, Sisera, had many iron chariots." — c2, c3, c4
  3. "The people cried to God for help." — c1
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3, c4 · 3→c1

## s2 — Under the palm tree
- 배경: bg-02
- 등장: deborah speak [0.45, 0.75]; palm-tree shade [0.6, 0.55]; crowd idle [0.7, 0.82]
- 카메라: k1 zoom-in deborah 1.0x → 1.3x 1500ms
- 연출:
  - c1: idle palm-tree shade
  - c2: pose deborah speak
  - c3: enter crowd from left, pose idle
- 문장 (Int1):
  1. "Deborah was a prophet and a judge in Israel." — c2, k1
  2. "She sat under a palm tree each day." — c1
  3. "People came to her, and she gave wise answers." — c3
- Starter 연결: 1→c2, k1 · 2→c1
- Easy 연결: 1→c2, k1 · 2→c1
- Int2 연결: 1→c2, k1 · 2→c1 · 3→c3

## s3 — God's message for Barak
- 배경: bg-02
- 등장: deborah speak [0.4, 0.75]; barak listen [0.65, 0.75]
- 카메라: k1 zoom-out deborah 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter barak from right, pose listen
  - c2: pose deborah speak
- 문장 (Int1):
  1. "Deborah sent for Barak and spoke God's message." — c1, c2
  2. "'Take ten thousand men to Mount Tabor,' she said." — c2
  3. "'God will give Sisera's army into your hands.'" — c2, k1
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c2, k1

## s4 — Deborah goes too
- 배경: bg-03
- 등장: barak listen [0.4, 0.75]; deborah speak [0.6, 0.75]; crowd idle [0.8, 0.82]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose barak listen
  - c2: react deborah speak
  - c3: enter crowd from left, pose idle
- 문장 (Int1):
  1. "Barak answered, 'I will go if you go with me.'" — c1, k1
  2. "Deborah said, 'I will gladly go with you.'" — c2
  3. "Together they gathered the army on the mountain." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — The flooded river
- 배경: bg-04
- 등장: deborah speak [0.25, 0.72]; barak lead [0.45, 0.75]; river flooded [0.75, 0.8]; chariot stuck [0.85, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose deborah speak
  - c2: move barak to [0.65, 0.75], pose lead
  - c3: emphasise river flooded
  - c4: emphasise chariot stuck
  - c5: fx rain and rushing river
- 문장 (Int1):
  1. "Deborah cried, 'Go now! God goes before you!'" — c1
  2. "Barak and his men rushed down the mountain." — c2, k1
  3. "Rain flooded the river, and the chariots were stuck." — c3, c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3, c5
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4, c5

## s6 — A song of praise
- 배경: bg-01
- 등장: deborah sing [0.4, 0.75]; crowd sing [0.65, 0.82]; barak idle [0.25, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose deborah sing
  - c2: pose crowd sing
  - c3: idle barak idle
  - c4: fx joyful singing with tambourines
- 문장 (Int1):
  1. "Deborah and Barak sang a joyful song to God." — c1, c2, c4
  2. "'Praise God, who rescued his people!' they sang." — c1, c2, k1
  3. "Then the land enjoyed peace for many years." — c3
- Starter 연결: 1→c1, c4, k1 · 2→c3
- Easy 연결: 1→c1, c2, c4, k1 · 2→c3
- Int2 연결: 1→c1, c2, c4 · 2→c1, c2, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the palm tree.' · 대상: palm-tree · 반응: shade react
- i2: predict, after s3 — 'Will Barak go to battle?' · 선택지: Yes, and Deborah will go too / No, he will hide at home · 정답: Yes, and Deborah will go too · 힌트: Deborah is brave and wise.
- i3: tap, after s5 — 'Tap the flooded river.' · 대상: river · 반응: flooded react
- i4: quiz, after s6 — 'Where did Deborah sit to judge?' · 선택지: Under a palm tree / In a palace · 정답: Under a palm tree · 힌트: People came to her there.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s5 비와 강물 소리, s6 기쁜 노래 소리

## 일러스트 명세
- 배경 (4장): bg-01 언덕 아래 빈 마을; bg-02 종려나무가 있는 빈 들판; bg-03 계곡이 보이는 산꼭대기; bg-04 산 아래 강 계곡
- 인물 포즈: deborah idle, speak, sing; barak idle, listen, lead; crowd idle, cheer, sing; soldiers march, idle
- 핵심 사물: palm-tree shade; river calm; river flooded; chariot stuck
- 총 파일 수: 19개 (상한 24개)
