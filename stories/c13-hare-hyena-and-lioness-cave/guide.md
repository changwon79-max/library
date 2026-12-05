# hare-hyena-and-lioness-cave — The Hare, the Hyena and the Lioness's Cave — 연출 가이드

*교훈: Wit finds a way out even in danger. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- hare — 외형: 긴 귀와 빠른 다리를 가진 토끼 · 포즈: idle, walk, chat, enter-cautious, pretend-ill, whisper, escape, wait
- hyena — 외형: 반점 무늬와 굽은 등을 가진 하이에나 · 포즈: idle, walk, chat, enter, frightened, shake, concerned, run, fetch-water, return
- lioness — 외형: 황금빛 털과 날카로운 눈을 가진 암사자 · 포즈: idle, block-exit, sleep

## 사물 시트
- 없음

## s1 — Walk across plain
- 배경: bg-01
- 등장: hare walk [0.2, 0.7]; hyena walk [0.8, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter hare from left, pose walk
  - c2: enter hyena from right, pose walk
  - c3: pose hare chat
  - c4: pose hyena chat
- 문장 (Int1):
  1. "The hare and the hyena walked slowly across the wide golden plain." — c1, c2, k1
  2. "They chatted happily about the bright warm sun today." — c3, c4
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c1, c2
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c1, c2

## s2 — Enter the cave
- 배경: bg-02
- 등장: hare enter-cautious [0.3, 0.6]; hyena enter [0.7, 0.6]
- 카메라: k1 zoom-in hare 1.0x → 1.3x 1500ms
- 연출:
  - c1: move hare to [0.3, 0.6], pose enter-cautious
  - c2: move hyena to [0.7, 0.6], pose enter
  - c3: emphasise hare enter-cautious
- 문장 (Int1):
  1. "Soon they reached a dark mysterious cave hidden by large rocks." — c1, c2
  2. "The curious hare entered the cavern first with caution." — c1, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2, k1 · 2→c1, k1 · 3→c2, c1

## s3 — Lioness blocks exit
- 배경: bg-02
- 등장: lioness block-exit [0.5, 0.4]; hyena frightened [0.5, 0.7]; hare idle [0.3, 0.7]
- 카메라: k1 zoom-in lioness 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lioness from top, pose block-exit
  - c2: pose hyena frightened
  - c3: pose hyena shake
- 문장 (Int1):
  1. "A powerful lioness returned and blocked the only exit very firmly." — c1, k1
  2. "The frightened hyena shook with great fear inside." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c1

## s4 — Hare pretends illness
- 배경: bg-02
- 등장: hare pretend-ill [0.4, 0.6]; hyena concerned [0.6, 0.6]; lioness sleep [0.5, 0.4]
- 카메라: k1 focus hare 1.2x 1200ms
- 연출:
  - c1: pose hare pretend-ill
  - c2: pose hare whisper
  - c3: pose hyena concerned
- 문장 (Int1):
  1. "The clever hare pretended to be terribly ill and very weak." — c1
  2. "'I cannot move,' the hare whispered softly to the hyena." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c3, c1

## s5 — Hyena leaves for water
- 배경: bg-02
- 등장: hyena run [0.9, 0.6]; lioness sleep [0.5, 0.4]; hare escape [0.1, 0.6]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: move hyena to [0.9, 0.6], pose run
  - c2: pose hyena fetch-water
  - c3: pose lioness sleep
  - c4: move hare to [0.1, 0.6], pose escape
- 문장 (Int1):
  1. "The hyena left quickly to fetch fresh water from the nearby river." — c1, c2, c3
  2. "He ran swiftly away through the tall green grass." — c1, c2
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2, k1 · 2→c4
- Int2 연결: 1→c1, c2, k1 · 2→c1, c2, c4 · 3→c3, c1

## s6 — Hare escapes safely
- 배경: bg-01
- 등장: hare wait [0.5, 0.7]; hyena return [0.8, 0.7]
- 카메라: k1 zoom-out hare 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose hare wait
  - c2: enter hyena from right, pose return
  - c3: fx night crickets
- 문장 (Int1):
  1. "The hare slipped out through a narrow gap while the lioness slept deeply inside." — c1
  2. "He waited safely on the open plain under the stars." — c1, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c2 · 2→c1
- Int2 연결: 1→c1, k1 · 2→c1, k1 · 3→c1, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the hare find a way to escape?' · 선택지: Yes, No · 정답: Yes · 힌트: The hare is clever and thinks of a plan.
- i2: tap, after s4 — 'Tap the hare to see him pretend to be ill.' · 대상: hare · 반응: pretend-ill react
- i3: tap, after s5 — 'Tap the hyena to see him run to the river.' · 대상: hyena · 반응: run react
- i4: quiz, after s6 — 'Why did the hyena leave the cave?' · 선택지: To fetch water, To hunt, To sleep · 정답: To fetch water · 힌트: The hare asked him to bring water.
- i5: tap, after s6 — 'Tap the hare to celebrate his escape.' · 대상: hare · 반응: wait react

## 오디오
- 내레이션: 영국식 영어, warm and steady voice
- 효과음: s3 lioness roar, s5 running footsteps, s6 night crickets

## 일러스트 명세
- 배경 (2장): bg-01 wide golden plain with baobab; bg-02 dark mysterious cave interior
- 인물 포즈: hare idle, walk, chat, enter-cautious, pretend-ill, whisper, escape, wait; hyena idle, walk, chat, enter, frightened, shake, concerned, run, fetch-water, return; lioness idle, block-exit, sleep
- 핵심 사물: 없음
- 총 파일 수: 23개 (상한 24개)
