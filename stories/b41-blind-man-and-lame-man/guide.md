# blind-man-and-lame-man — The Blind Man and the Lame Man — 연출 가이드

*교훈: Together we can go where neither can go alone. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- blind man — 외형: 눈을 감고 지팡이를 든 남자 · 포즈: idle, walk, carry, look-lost, smile, creep, listen, follow, happy
- lame man — 외형: 다리가 불편해 지팡이에 의지한 남자 · 포즈: idle, ride, point, look-sad, smile, creep
- rich man — 외형: 화려한 옷을 입은 부자 · 포즈: idle, shout, angry
- guests — 외형: 잔치에 모인 손님들 · 포즈: cheer, run

## 사물 시트
- 없음

## s1 — The feast
- 배경: bg-01
- 등장: rich man idle [0.2, 0.6]; guests cheer [0.8, 0.6]; blind man idle [0.1, 0.7]; lame man idle [0.9, 0.7]
- 카메라: k1 zoom-in blind man 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rich man from left, pose idle
  - c2: enter guests from right, pose cheer
  - c3: enter blind man from left, pose creep
  - c4: enter lame man from right, pose creep
- 문장 (Int1):
  1. "A rich man gave a big feast in his garden." — c1, c2
  2. "The trees were heavy with sweet fruit." — c1
  3. "A blind man and a lame man crept in quietly." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c3, c4

## s2 — The angry rich man
- 배경: bg-01
- 등장: rich man shout [0.5, 0.5]; blind man look-lost [0.2, 0.7]; lame man look-sad [0.8, 0.7]; guests run [0.5, 0.5]
- 카메라: k1 zoom-in rich man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rich man shout
  - c2: react guests run
  - c3: exit guests to right
- 문장 (Int1):
  1. "Suddenly the rich man saw them and shouted, 'Thieves!'" — c1, k1
  2. "Everyone ran away as fast as they could." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c1 · 3→c2, c3
- Int2 연결: 1→c1, k1 · 2→c1 · 3→c2, c3

## s3 — Left behind
- 배경: bg-01
- 등장: blind man look-lost [0.3, 0.6]; lame man look-sad [0.7, 0.6]
- 연출:
  - c1: pose blind man look-lost
  - c2: pose lame man look-sad
  - c3: emphasise blind man look-lost
  - c4: emphasise lame man look-sad
- 문장 (Int1):
  1. "Only the blind man and the lame man were left." — c1, c2
  2. "The blind man could not see the way out." — c3
  3. "The lame man could not run at all." — c4
- Starter 연결: 1→c1, c2 · 2→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c3 · 3→c2, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c3, c4

## s4 — The idea
- 배경: bg-01
- 등장: blind man listen [0.4, 0.6]; lame man point [0.6, 0.6]
- 카메라: k1 zoom-in lame man 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose lame man point
  - c2: pose blind man listen
  - c3: move blind man to [0.5, 0.5], pose carry
  - c4: pose lame man ride
- 문장 (Int1):
  1. "Then the lame man had an idea." — c1, k1
  2. "'Carry me on your back,' he said, 'and I will be your eyes.'" — c2
  3. "The blind man lifted him onto his back." — c3, c4
- Starter 연결: 1→c2 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## s5 — Finding the gate
- 배경: bg-01
- 등장: blind man carry [0.3, 0.6]; lame man point [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: move blind man to [0.7, 0.5], pose carry
  - c2: pose lame man point
  - c3: react blind man follow
- 문장 (Int1):
  1. "The lame man called out which way to go." — c2, k1
  2. "Step by step, they found the gate." — c1, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c1, c3
- Int2 연결: 1→c2, k1 · 2→c2 · 3→c1, c3

## s6 — Safe outside
- 배경: bg-02
- 등장: blind man idle [0.4, 0.7]; lame man smile [0.6, 0.7]
- 카메라: k1 zoom-out blind man 1.3x → 1.0x 2000ms
- 연출:
  - c1: move blind man to [0.5, 0.7], pose idle
  - c2: pose lame man smile
  - c3: pose blind man smile
  - c4: react blind man happy
- 문장 (Int1):
  1. "At last they were safe outside the garden." — c1, k1
  2. "'We did it together,' they said with a smile." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the blind man and the lame man find a way out together?' · 선택지: Yes, No · 정답: Yes · 힌트: The lame man has a clever idea.
- i2: tap, after s4 — 'Tap the lame man to see him point the way.' · 대상: lame man · 반응: point react
- i3: tap, after s5 — 'Tap the blind man to see him walk.' · 대상: blind man · 반응: walk react
- i4: quiz, after s5 — 'Who carried whom on their back?' · 선택지: The blind man carried the lame man, The lame man carried the blind man · 정답: The blind man carried the lame man · 힌트: The lame man said, 'Carry me on your back.'
- i5: tap, after s6 — 'Tap both men to celebrate.' · 대상: blind man · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 차분한 목소리
- 효과음: s2 화난 외침, s4 들어 올리는 소리, s6 기쁜 종소리

## 일러스트 명세
- 배경 (2장): bg-01 garden with fruit trees; bg-02 path outside garden
- 인물 포즈: blind man idle, walk, carry, look-lost, smile, creep, listen, follow, happy; lame man idle, ride, point, look-sad, smile, creep; rich man idle, shout, angry; guests cheer, run
- 핵심 사물: 없음
- 총 파일 수: 22개 (상한 24개)
