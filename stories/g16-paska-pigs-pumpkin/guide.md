# paska-pigs-pumpkin — Paska Pig's Pumpkin — 연출 가이드

*교훈: Take care of something every day, and it will grow. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

*G 시리즈 연출 원칙: 후렴 "Paska pats her pumpkin."이 나올 때마다 Paska가 호박(싹)을 토닥이는 포즈(pat)로 통통, 글자 배지 fx "P p — pumpkin!"가 뜸 (모든 수준 같은 연출 → 아이가 따라 외침). P로 시작하는 낱말이 들리면 그 그림이 강조됨. s6 찾기 장면은 물건이 읽는 순서대로 반짝이고, s7 Cheer는 모두 응원 포즈.*

## 캐릭터 시트
- paska — 외형: 통통한 분홍 돼지, 교복, 물뿌리개 · 포즈: idle, plant, water, pat, proud, cheer
- pupils — 외형: Palm Tree School 학생 친구들 무리 · 포즈: play, point, eat, cheer

## 사물 시트
- plant — 호박 싹/덩굴 · 상태: sprout
- pumpkin — 크고 둥근 주황 호박 · 상태: big
- soup — 호박 수프가 든 큰 솥 · 상태: pot
- pen — 찾기 장면 그림: pen · 상태: shown
- pencil — 찾기 장면 그림: pencil · 상태: shown
- parrot — 찾기 장면 그림: parrot · 상태: shown
- pineapple — 찾기 장면 그림: pineapple · 상태: shown
- paper — 찾기 장면 그림: paper · 상태: shown

## s1 — A pumpkin seed
- 배경: bg-01
- 등장: paska plant [0.42, 0.78]
- 카메라: k1 zoom-in paska 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter paska from left, pose idle
  - c2: pose paska plant
- 문장 (Int1):
  1. "Paska is a pink pig and a pupil at Palm Tree School." — c1
  2. "One day, she plants a pumpkin seed in the school garden." — c2, k1
- Starter 연결: 1→c1, c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — Every day
- 배경: bg-01
- 등장: paska water [0.38, 0.78]; plant sprout [0.6, 0.84]
- 카메라: k1 zoom-in plant 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose paska water
  - c2: emphasise plant sprout
  - c3: react paska pat
  - c4: fx P p — pumpkin!
- 문장 (Int1):
  1. "Every day, Paska pours water on the plant." — c1, c2, k1
  2. "She pulls out the weeds." — c2
  3. "Paska pats her pumpkin." — c3, c4
- Starter 연결: 1→c1 · 2→c3, c4, k1
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3, c4

## s3 — Paska is patient
- 배경: bg-02
- 등장: paska water [0.38, 0.78]; plant sprout [0.55, 0.84]; pupils play [0.8, 0.78]
- 카메라: k1 pan right 0.25
- 연출:
  - c1: pose pupils play
  - c2: react paska water
  - c3: fx Phew!
  - c4: react paska pat
  - c5: fx P p — pumpkin!
- 문장 (Int1):
  1. "The other pupils play, but Paska is patient." — c1, c2, k1
  2. "She keeps caring for her plant." — c2
  3. "Paska pats her pumpkin." — c4, c5
- Starter 연결: 1→c2 · 2→c4, c5, k1
- Easy 연결: 1→c2, c3 · 2→c4, c5, k1
- Int2 연결: 1→c1, c2, c3 · 2→c2 · 3→c4, c5, k1

## s4 — A perfect pumpkin
- 배경: bg-01
- 등장: paska proud [0.3, 0.78]; pumpkin big [0.58, 0.82]; pupils point [0.82, 0.78]
- 카메라: k1 zoom-in pumpkin 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter pumpkin from fade
  - c2: pose pupils point
  - c3: emphasise pumpkin big
  - c4: fx Grow, grow!
  - c5: react paska pat
  - c6: fx P p — pumpkin!
- 문장 (Int1):
  1. "The plant grows bigger and bigger." — c3, c4
  2. "Soon there is a big, round, orange pumpkin!" — c1, c3, k1
  3. "Paska pats her pumpkin." — c5, c6
- Starter 연결: 1→c1, c3, k1 · 2→c5, c6
- Easy 연결: 1→c4 · 2→c1, c3, k1 · 3→c5, c6
- Int2 연결: 1→c3, c4 · 2→c1, c3, k1 · 3→c2

## s5 — Pumpkin soup
- 배경: bg-03
- 등장: paska proud [0.35, 0.78]; soup pot [0.55, 0.82]; pupils eat [0.8, 0.78]
- 카메라: k1 zoom-out paska 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise soup pot
  - c2: pose pupils eat
  - c3: fx Yum!
  - c4: react paska pat
  - c5: fx P p — pumpkin!
- 문장 (Int1):
  1. "Paska makes pumpkin soup in a big pot." — c1
  2. "She shares a plate with every pupil." — c2, k1
  3. "'Perfect!' they say." — c3
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, k1
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c1, c3 · 4→c4, c5

## s6 — Find the p things
- 배경: bg-04
- 등장: pen shown [0.18, 0.82]; pencil shown [0.36, 0.62]; parrot shown [0.55, 0.82]; pineapple shown [0.72, 0.62]; paper shown [0.88, 0.82]; paska idle [0.08, 0.8]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: emphasise pen shown
  - c2: emphasise pencil shown
  - c3: emphasise parrot shown
  - c4: emphasise pineapple shown
  - c5: emphasise paper shown
  - c6: react paska idle
  - c7: fx Find the p things!
- 문장 (Int1):
  1. "Look around and find things that begin with p." — c6, c7
  2. "There is a pen, a pot, a parrot and some paper." — c1, c3, k1
- Starter 연결: 1→c1, c3, k1
- Easy 연결: 1→c1, c3, k1
- Int2 연결: 1→c6, c7 · 2→c1, c2, k1

## s7 — Pp Cheer
- 배경: bg-01
- 등장: paska cheer [0.4, 0.78]; pupils cheer [0.7, 0.78]; pumpkin big [0.55, 0.84]; plant sprout [0.12, 0.2]; pen shown [0.37, 0.2]; parrot shown [0.63, 0.2]; pineapple shown [0.88, 0.2]
- 카메라: k1 zoom-out paska 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx P p!
  - c2: pose paska cheer
  - c3: emphasise plant sprout
  - c4: emphasise pen shown
  - c5: emphasise parrot shown
  - c6: emphasise pineapple shown
  - c7: react pupils cheer
- 문장 (Int1):
  1. "P is for Paska, the pink pig." — c1, c2
  2. "P is for pumpkin and plant." — c1, c3
  3. "P is for pupil and pat." — c1
  4. "Clap for P and p!" — c7, k1
- Starter 연결: 1→c1, c2 · 2→c7, k1
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c7, k1
- Int2 연결: 1→c1, c2 · 2→c1, c3 · 3→c1 · 4→c1, c4, c5 · 5→c7, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the plant.' · 대상: plant · 반응: sprout react
- i2: predict, after s3 — 'What will the plant grow?' · 선택지: A big pumpkin / A banana · 정답: A big pumpkin · 힌트: Paska planted a pumpkin seed.
- i3: tap, after s6 — 'Tap the pen.' · 대상: pen · 반응: shown react
- i4: quiz, after s7 — 'Which word begins with p?' · 선택지: cat / sun / pig · 정답: pig · 힌트: Listen for the first sound.

## 오디오
- 내레이션: 영국식 영어, 밝고 또박또박한 목소리. 후렴 "Paska pats her pumpkin."은 모든 수준에서 같은 억양·빠르기로 읽어 아이가 따라 하게 함.
- P로 시작하는 낱말의 첫소리를 분명하게 (늘이거나 따로 떼지 않음). s7 Cheer는 손뼉 박자에 맞춰 리듬 있게.
- 효과음: s2 졸졸 물 주는 소리, s4 와! 환호, s5 후루룩, s7 손뼉

## 일러스트 명세
- 그림 안에 글자 없음 (글자는 리더의 fx 배지로만 보여 줌).
- 배경 (4장): bg-01 학교 텃밭; bg-02 뜨거운 날 텃밭과 그늘; bg-03 학교 부엌; bg-04 p로 시작하는 물건이 가득한 교실
- 인물 포즈: paska idle, plant, water, pat, proud, cheer; pupils play, point, eat, cheer
- 핵심 사물: plant sprout; pumpkin big; soup pot; pen shown; pencil shown; parrot shown; pineapple shown; paper shown
- s6 찾기 장면: pen, pencil, parrot, pineapple, paper — 모두 또렷하게, 서로 겹치지 않게.
- 총 파일 수: 22개 (상한 24개)
