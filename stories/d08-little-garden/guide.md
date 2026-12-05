# little-garden — The Little Garden — 연출 가이드

*교훈: Hard work grows good food. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 어린 소녀 · 포즈: walk, dig, water, pull-weeds, carry-water, pick-insects, harvest, happy, speak, look-down
- Okello — 외형: 아버지 · 포즈: walk, dig, speak, smile, work, pick-insects

## 사물 시트
- seeds — 상태: in-hand → planted → sprouted
- soil — 상태: soft → dug → covered → dry
- plants — 상태: seeds → sprouts → growing
- weeds — 상태: present → removed
- insects — 상태: absent → eating → removed
- groundnuts — 상태: underground → harvested

## s1 — Starting the garden
- 배경: bg-01
- 등장: Akello walk [0.3, 0.7]; Okello walk [0.7, 0.7]
- 카메라: k1 zoom-in Okello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose walk
  - c2: enter Okello from right, pose walk
  - c3: pose Akello dig
  - c4: pose Okello dig
  - c7: pose Okello speak
  - c8: pose Akello speak
- 문장 (Int1):
  1. "One morning Akello and her father Okello walked to the little garden." — c1, c2
  2. "They dug small holes and planted groundnut seeds together." — c3, c4
  3. "'These seeds will grow big and strong,' said Okello." — c7, k1
- Starter 연결: 1→c3, c4
- Easy 연결: 1→c3, c4 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c4, c7 · 3→c3, c4 · 4→c8

## s2 — Plants grow
- 배경: bg-01
- 등장: Akello water [0.4, 0.7]; plants sprouts [0.6, 0.6]
- 카메라: k1 pan right 0.3; k2 zoom-in plants 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise plants sprouts
  - c2: pose Akello water
  - c3: pose Akello pull-weeds
  - c4: fx water pouring
- 문장 (Int1):
  1. "The bright sun shone on the young plants." — k1
  2. "Soon small green plants pushed up through the dark soil." — c1, k2
  3. "Akello watered them and pulled out the weeds." — c2, c3, c4
- Starter 연결: 1→k1
- Easy 연결: 1→k1 · 2→c1, k2 · 3→c3
- Int2 연결: 1→k1 · 2→c1, k2 · 3→c2, c3, c4

## s3 — Insects attack
- 배경: bg-01
- 등장: Akello pick-insects [0.4, 0.7]; Okello pick-insects [0.6, 0.7]; insects eating [0.5, 0.5]
- 카메라: k1 zoom-in insects 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise insects eating
  - c2: pose Akello pick-insects
  - c3: pose Okello pick-insects
  - c4: pose Okello speak
  - c5: react Akello look-down
  - c6: emphasise insects removed
- 문장 (Int1):
  1. "One day insects came and began to eat the leaves." — c1, k1
  2. "Akello and Okello picked the insects off leaf by leaf." — c2, c3
  3. "'We must not let them win,' said Okello." — c4
- Starter 연결: 1→c1, k1
- Easy 연결: 1→c1, k1 · 2→c5
- Int2 연결: 1→c1, k1 · 2→c4, c2, c3 · 3→c5, c6

## s4 — Dry season arrives
- 배경: bg-01
- 등장: Akello carry-water [0.3, 0.7]; Okello work [0.7, 0.7]
- 카메라: k1 zoom-in soil 1.0x → 1.3x 1500ms; k2 focus Akello 1.2x 1200ms
- 연출:
  - c1: enter Akello from left, pose carry-water
  - c2: pose Okello work
  - c3: pose soil dry
  - c4: pose Akello speak
  - c5: pose Akello look-down
- 문장 (Int1):
  1. "Then the dry season came with very little rain." — c3, k1
  2. "Akello carried water from the borehole in a heavy can." — c1
  3. "Her arms ached but she did not stop." — c5, k2
- Starter 연결: 1→c1, c3
- Easy 연결: 1→c1, c3 · 2→c1, c2
- Int2 연결: 1→c1, c3, k1 · 2→c1, c3 · 3→c4, c5, k2

## s5 — Hard work continues
- 배경: bg-01
- 등장: Akello dig [0.3, 0.7]; Okello work [0.7, 0.7]
- 카메라: k1 pan right 0.2; k2 focus Okello 1.2x 1200ms
- 연출:
  - c1: pose Akello dig
  - c2: pose Okello work
  - c3: pose Okello speak
  - c4: pose Okello smile
  - c5: pose Akello look-down
  - c6: pose Akello dig
- 문장 (Int1):
  1. "The work was hard but Akello kept helping her father." — c1, c2, k1
  2. "'Hard work grows good food,' Okello said with a smile." — c3, c4, k2
  3. "Akello smiled back and kept working." — c6
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c1, c2
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4, k2 · 3→c5, c6

## s6 — Harvest celebration
- 배경: bg-01
- 등장: Akello harvest [0.3, 0.7]; Okello work [0.7, 0.7]
- 카메라: k1 zoom-in groundnuts 1.0x → 1.3x 1500ms; k2 focus Akello 1.2x 1200ms
- 연출:
  - c1: pose Okello speak
  - c2: pose Akello look-down
  - c3: pose Akello harvest
  - c4: pose Okello work
  - c5: pose groundnuts harvested
  - c6: pose Akello happy
  - c7: pose Akello speak
  - c8: pose Okello smile
- 문장 (Int1):
  1. "At last harvest time came." — c1
  2. "Akello and Okello pulled up the groundnuts from the warm earth." — c3, c4, c5
  3. "'Look at all these groundnuts!' cried Akello happily." — c6, c7
- Starter 연결: 1→c5, c6
- Easy 연결: 1→c3, c4, c5 · 2→c6, c8
- Int2 연결: 1→c1, c2 · 2→c3, c5, k1 · 3→c6, c7, k2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the garden survive the insects?' · 선택지: Yes, No · 정답: Yes · 힌트: Akello and Okello pick the insects off together.
- i2: tap, after s4 — 'Tap Akello to see her carry water.' · 대상: Akello · 반응: carry-water react
- i3: quiz, after s5 — 'What does Okello say grows good food?' · 선택지: Hard work, Luck, Magic · 정답: Hard work · 힌트: He says it while smiling at Akello.
- i4: tap, after s6 — 'Tap Akello to celebrate the harvest.' · 대상: Akello · 반응: happy react

## 오디오
- 내레이션: 영국식 영어, warm and patient voice
- 효과음: s3 insect buzzing, s4 water pouring, s6 cheering

## 일러스트 명세
- 배경 (1장): bg-01 garden near home
- 인물 포즈: Akello walk, dig, water, pull-weeds, carry-water, pick-insects, harvest, happy, speak, look-down; Okello walk, dig, speak, smile, work, pick-insects
- 핵심 사물: seeds planted; soil dug; plants sprouts; insects eating; insects removed; soil dry; groundnuts harvested
- 총 파일 수: 24개 (상한 24개)