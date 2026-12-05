# legs-and-horns — The Legs and the Horns — 연출 가이드

*교훈: The legs you despise may save your life. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- deer — 외형: 갈색 털과 흰 반점을 가진 젊은 사슴 · 포즈: idle, admire, look-down, ashamed, run, startled, caught, cry
- hunter — 외형: 녹색 옷을 입은 사냥꾼 · 포즈: walk, idle, catch

## 사물 시트
- branches — 상태: free → tangled → holding

## s1 — River reflection
- 배경: bg-01
- 등장: deer idle [0.3, 0.7]
- 카메라: k1 zoom-in deer 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter deer from left, pose idle
  - c2: pose deer admire
  - c3: fx gentle water ripple sound
- 문장 (Int1):
  1. "A deer stood by a river and looked at himself in the water." — c1, k1
  2. "'What a fine animal I am,' he said with a smile." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1 · 2→c2, k1

## s2 — Admiring horns
- 배경: bg-01
- 등장: deer admire [0.3, 0.7]
- 카메라: k1 focus deer 1.2x 1200ms
- 연출:
  - c1: pose deer admire
  - c2: emphasise deer admire
  - c3: fx proud sound
- 문장 (Int1):
  1. "He admired his two beautiful horns." — c1, k1
  2. "'These horns are my treasure,' he said proudly." — c2, c3
  3. "'They look like a crown on my head.'" — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2

## s3 — Disliking legs
- 배경: bg-01
- 등장: deer look-down [0.3, 0.7]
- 카메라: k1 zoom-in deer 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose deer look-down
  - c2: pose deer ashamed
  - c3: fx sigh sound
- 문장 (Int1):
  1. "Then he looked down at his thin legs." — c1, k1
  2. "'These legs are ugly,' he sighed." — c2, c3
  3. "'I am ashamed of them.'" — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2

## s4 — Hunter arrives
- 배경: bg-02
- 등장: deer startled [0.3, 0.6]; hunter walk [0.7, 0.5]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: enter hunter from right, pose walk
  - c2: pose deer startled
  - c3: fx twig snap sound
- 문장 (Int1):
  1. "Suddenly, a hunter arrived in the forest." — c1, k1
  2. "The deer heard a noise and lifted his head." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s5 — Flight across meadow
- 배경: bg-03
- 등장: deer run [0.2, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move deer to [0.8, 0.7], pose run
  - c2: emphasise deer run
  - c3: fx running sound
- 문장 (Int1):
  1. "The deer ran away quickly on his thin legs." — c1, k1
  2. "They carried him fast across the grass." — c1, c2
  3. "'My legs are saving me!' he thought." — c2, c3
- Starter 연결: 1→c1 · 2→c1
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3

## s6 — Horns caught
- 배경: bg-02
- 등장: deer caught [0.4, 0.6]; branches tangled [0.5, 0.5]
- 카메라: k1 zoom-in branches 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose deer caught
  - c2: react branches tangled
  - c3: fx struggle sound
- 문장 (Int1):
  1. "But his horns caught in the branches of a tree." — c1, c2, k1
  2. "He pulled and pulled, but he could not get free." — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1, c3

## s7 — Caught and realisation
- 배경: bg-02
- 등장: deer cry [0.4, 0.6]; hunter catch [0.6, 0.5]
- 카메라: k1 zoom-out deer 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose hunter catch
  - c2: pose deer cry
  - c3: fx caught sound
- 문장 (Int1):
  1. "The hunter caught the deer." — c1, k1
  2. "'I despised my good legs,' the deer cried." — c2, c3
  3. "'My lovely horns brought me trouble, and now I understand my mistake.'" — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2, c3 · 3→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the deer to see him admire his reflection.' · 대상: deer · 반응: admire react
- i2: predict, after s3 — 'Will the deer escape the hunter?' · 선택지: Yes, No · 정답: No · 힌트: His horns may trap him.
- i3: tap, after s5 — 'Tap the deer to see him run.' · 대상: deer · 반응: run react
- i4: tap, after s6 — 'Tap the branches to see them hold tight.' · 대상: branches · 반응: tangled react
- i5: quiz, after s7 — 'What did the deer learn about his legs and horns?' · 선택지: His legs are good and horns cause trouble, His horns are best, His legs are weak · 정답: His legs are good and horns cause trouble · 힌트: The deer cried about his mistake.

## 오디오
- 내레이션: 영국식 영어, 부드럽고 성찰적인 목소리
- 효과음: s1 물결 소리, s3 한숨 소리, s4 나뭇가지 부러지는 소리, s5 달리는 소리, s6 몸부림 소리, s7 잡히는 소리

## 일러스트 명세
- 배경 (3장): bg-01 river bank; bg-02 forest; bg-03 meadow
- 인물 포즈: deer idle, admire, look-down, ashamed, run, startled, caught, cry; hunter walk, idle, catch
- 핵심 사물: branches free; branches tangled; branches holding
- 총 파일 수: 17개 (상한 24개)
