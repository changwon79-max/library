# naked-king — The Naked King — 연출 가이드

*교훈: It takes courage to speak the truth. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- king — 외형: 왕관을 쓴 왕 · 포즈: idle, proud, walk, look-down, kneel, grateful
- tailors — 외형: 두 명의 재단사 · 포즈: bow, smile
- child — 외형: 작은 아이 · 포즈: idle, laugh, point, shout
- courtiers — 외형: 궁정 신하들 · 포즈: cheer, silent
- servants — 외형: 궁전 하인들 · 포즈: idle, bow

## 사물 시트
- clothes — 상태: promised → worn → absent

## s1 — The king's demand
- 배경: bg-01
- 등장: king idle [0.3, 0.7]; servants idle [0.7, 0.75]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter king from left, pose idle
  - c2: enter servants from right, pose idle
  - c3: pose king proud
  - c4: pose servants bow
- 문장 (Int1):
  1. "Long ago, a king loved fine clothes more than anything else." — c1, c3
  2. "Every morning he asked his servants for a new robe." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2, c4
- Int2 연결: 1→c1, c3 · 2→c2, c4

## s2 — The tailors' promise
- 배경: bg-01
- 등장: king proud [0.5, 0.7]; tailors bow [0.3, 0.75]; servants idle [0.7, 0.75]
- 카메라: k1 focus tailors 1.2x 1200ms
- 연출:
  - c1: enter tailors from left, pose bow
  - c2: pose tailors smile
  - c3: pose king proud
  - c4: emphasise clothes promised
- 문장 (Int1):
  1. "One day two tailors came to the palace with big smiles." — c1, c2
  2. "'We make cloth that only wise people can see,' they said." — c2, c4
  3. "Each tailor smiled, and the king felt very pleased." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2, c4
- Int2 연결: 1→c1, c2 · 2→c2, c4 · 3→c2, c3

## s3 — The procession
- 배경: bg-02
- 등장: king walk [0.3, 0.7]; courtiers cheer [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter king from left, pose walk
  - c2: enter courtiers from right, pose cheer
  - c3: react courtiers cheer
  - c4: pose king proud
  - c5: emphasise clothes worn
- 문장 (Int1):
  1. "The king walked out in his fine new clothes." — c1, c5
  2. "His courtiers cheered and cried, 'What fine clothes!'" — c2, c3
  3. "Nobody wanted to say that they could see nothing." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c5 · 2→c2, c3
- Int2 연결: 1→c1, c5 · 2→c2, c3 · 3→c3, c4

## s4 — The child's truth
- 배경: bg-02
- 등장: king proud [0.5, 0.7]; courtiers cheer [0.7, 0.7]; child idle [0.2, 0.75]
- 카메라: k1 zoom-in child 1.0x → 1.4x 1500ms
- 연출:
  - c1: enter child from left, pose idle
  - c2: pose child laugh
  - c3: pose child point
  - c4: react child shout
  - c5: pose king look-down
  - c6: react courtiers silent
- 문장 (Int1):
  1. "Then a small child began to laugh and point." — c1, c2, c3
  2. "'The king has no clothes on!' the child shouted." — c4, c5
  3. "'That is the truth!'" — c4, c6
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1, c2, c3 · 2→c4, c5
- Int2 연결: 1→c1, c2, c3 · 2→c4, c5 · 3→c4, c6

## s5 — The silent realisation
- 배경: bg-02
- 등장: king look-down [0.5, 0.7]; courtiers silent [0.7, 0.7]; child point [0.2, 0.75]
- 카메라: k1 zoom-in king 1.0x → 1.3x 1500ms
- 연출:
  - c1: react courtiers silent
  - c2: pose king look-down
  - c3: emphasise clothes absent
  - c4: pose king idle
- 문장 (Int1):
  1. "At once the whole palace went quiet." — c1
  2. "The king looked down and saw his bare skin." — c2, c3
  3. "He knew at last that the child was right." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2, c4

## s6 — The king's promise
- 배경: bg-01
- 등장: king kneel [0.5, 0.7]; child idle [0.3, 0.75]; courtiers silent [0.7, 0.7]
- 카메라: k1 zoom-out king 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose king kneel
  - c2: pose child idle
  - c3: pose king grateful
  - c4: pose king idle
- 문장 (Int1):
  1. "'You are brave,' the king said kindly." — c1, c2
  2. "'Thank you for telling me the truth.'" — c1, c3
  3. "From that day, the king listened to the truth." — c3, c4
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, c2 · 2→c1, c3
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the king to see him proud.' · 대상: king · 반응: proud react
- i2: predict, after s2 — 'Will the king see the cloth?' · 선택지: Yes, No · 정답: No · 힌트: Only wise people can see it.
- i3: tap, after s4 — 'Tap the child to hear the truth.' · 대상: child · 반응: shout react
- i4: quiz, after s5 — 'What did the king see when he looked down?' · 선택지: Fine clothes, His bare skin, Nothing · 정답: His bare skin · 힌트: The child was right.
- i5: tap, after s6 — 'Tap the king to hear his promise.' · 대상: king · 반응: grateful react

## 오디오
- 내레이션: 영국식 영어, regal then gentle voice
- 효과음: s2 imaginary weaving sound, s3 crowd cheer, s4 child laugh, s5 silence, s6 gentle music

## 일러스트 명세
- 배경 (2장): bg-01 palace throne room; bg-02 palace courtyard
- 인물 포즈: king idle, proud, walk, look-down, kneel, grateful; tailors bow, smile; child idle, laugh, point, shout; courtiers cheer, silent; servants idle, bow
- 핵심 사물: clothes promised; clothes worn; clothes absent
- 총 파일 수: 21개 (상한 24개)
