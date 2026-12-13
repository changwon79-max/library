# nehemiah-builds-the-wall — Nehemiah Builds the Wall — 연출 가이드

*교훈: Pray and work together; God helps us finish. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- nehemiah — 외형: 짧은 수염의 남자, 단순한 옷 · 포즈: idle, pray, work, smile
- king — 외형: 왕관과 화려한 옷을 입은 왕 · 포즈: idle, smile
- builders — 외형: 일하는 사람들 무리 · 포즈: work, cheer
- enemies — 외형: 멀리서 지켜보는 사람들 · 포즈: idle, angry

## 사물 시트
- wall — 상태: broken → half → finished
- trowel — 상태: held

## s1 — Sad news about the wall
- 배경: bg-01
- 등장: nehemiah idle [0.5, 0.75]; king idle [0.12, 0.75]
- 카메라: k1 zoom-in nehemiah 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter nehemiah from left, pose idle
  - c2: pose nehemiah pray
  - c3: fx quiet, sad music
  - c4: enter king from left, pose idle
- 문장 (Int1):
  1. "Nehemiah worked for the king in a far land." — c1, c4
  2. "One day he heard sad news about Jerusalem." — c1, k1
  3. "The city wall was broken, and the gates were burnt." — c2, c3
- Starter 연결: 1→c1, c3 · 2→c3
- Easy 연결: 1→c1, c3 · 2→c3
- Int2 연결: 1→c1, c4 · 2→c1, k1 · 3→c2, c3

## s2 — Nehemiah prays and asks the king
- 배경: bg-01
- 등장: nehemiah pray [0.4, 0.75]; king idle [0.65, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose nehemiah pray
  - c2: enter king from right, pose idle
  - c3: pose king smile
  - c4: pose nehemiah smile
- 문장 (Int1):
  1. "Nehemiah prayed to God day and night." — c1
  2. "'Please help me rebuild the wall,' he prayed." — c1, k1
  3. "Then he bravely asked the king to let him go." — c2, c3, c4
- Starter 연결: 1→c1, k1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c1, k1 · 3→c2, c3, c4

## s3 — Looking at the broken wall
- 배경: bg-02
- 등장: nehemiah idle [0.4, 0.75]; wall broken [0.65, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter nehemiah from left, pose idle
  - c2: emphasise wall broken
  - c3: fx quiet night sounds
  - c4: react nehemiah
- 문장 (Int1):
  1. "Nehemiah travelled a long way to Jerusalem." — c1, k1
  2. "At night, he quietly rode around the broken wall." — c1, c2, c3
  3. "He saw stones and burnt gates everywhere." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1, k1 · 2→c2, c3, c4
- Int2 연결: 1→c1, k1 · 2→c1, c2, c3 · 3→c2, c4

## s4 — Everyone builds together
- 배경: bg-02
- 등장: nehemiah work [0.3, 0.75]; builders work [0.6, 0.75]; wall half [0.8, 0.7]; trowel held [0.45, 0.65]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: pose nehemiah work
  - c2: enter builders from right, pose work
  - c3: emphasise wall half
  - c4: fx happy building sounds
- 문장 (Int1):
  1. "'Let us build the wall together!' said Nehemiah." — c1, k1
  2. "Families worked side by side with stones and trowels." — c2, c4
  3. "Soon the wall was half finished." — c3
- Starter 연결: 1→c1, c2, k1 · 2→c3
- Easy 연결: 1→c2, c4, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2, c4 · 3→c3

## s5 — Enemies try to stop the work
- 배경: bg-02
- 등장: builders work [0.45, 0.75]; enemies idle [0.8, 0.75]; nehemiah pray [0.25, 0.75]
- 카메라: k1 zoom-in builders 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter enemies from right, pose idle
  - c2: pose enemies angry
  - c3: pose nehemiah pray
  - c4: pose builders work
- 문장 (Int1):
  1. "Some enemies laughed at the builders." — c1, c2, k1
  2. "'You will never finish!' they shouted." — c2
  3. "The people prayed to God and kept on building." — c3, c4
- Starter 연결: 1→c1, c2, k1 · 2→c3, c4
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c2 · 3→c3, c4

## s6 — The wall is finished
- 배경: bg-03
- 등장: nehemiah smile [0.35, 0.75]; builders cheer [0.6, 0.75]; wall finished [0.85, 0.7]; enemies idle [0.12, 0.75]
- 카메라: k1 zoom-out nehemiah 1.3x → 1.0x 2000ms
- 연출:
  - c1: emphasise wall finished
  - c2: pose builders cheer
  - c3: pose nehemiah smile
  - c4: fx joyful singing and cheering
  - c5: enter enemies from left, pose idle
- 문장 (Int1):
  1. "In only fifty-two days, the wall was finished!" — c1, k1
  2. "Everyone could see that God had helped them." — c3
  3. "The people sang with joy and thanked God." — c2, c4
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1, k1 · 2→c3, c5 · 3→c2, c4

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Nehemiah.' · 대상: nehemiah · 반응: pray react
- i2: predict, after s3 — 'What will Nehemiah do?' · 선택지: build the wall with the people / go back to the palace · 정답: build the wall with the people · 힌트: He prayed and came a long way.
- i3: tap, after s4 — 'Tap the builders.' · 대상: builders · 반응: cheer react
- i4: quiz, after s6 — 'How long did the wall take to build?' · 선택지: fifty-two days / fifty-two years · 정답: fifty-two days · 힌트: God helped them finish quickly.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s4 돌 쌓는 소리, s6 기쁜 노래

## 일러스트 명세
- 배경 (3장): bg-01 궁전 안 방; bg-02 무너진 성벽이 있는 도시 외곽; bg-03 완성된 성벽과 도시
- 인물 포즈: nehemiah idle, pray, work, smile; king idle, smile; builders work, cheer; enemies idle, angry
- 핵심 사물: wall broken; wall half; wall finished; trowel held
- 총 파일 수: 17개 (상한 24개)
