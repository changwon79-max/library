# anansi-and-hornets — Anansi and the Hornets — 연출 가이드

*교훈: Wit feeds the village. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Anansi — 외형: 거미 모양의 교활한 트릭스터 · 포즈: idle, carry-pot, splash-water, trick, walk
- hornets — 외형: 윙윙거리는 말벌 떼 · 포즈: settle, shiver, fly-in, fly-away
- children — 외형: 마을 아이들 · 포즈: pick-figs, cheer, idle
- people — 외형: 굶주린 마을 사람들 · 포즈: beg, eat, cheer

## 사물 시트
- pot — 상태: empty → filled-with-water → sealed
- figs — 상태: on-tree → picked

## s1 — The fig tree
- 배경: bg-01
- 등장: children pick-figs [0.3, 0.7]; children pick-figs [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter children from left, pose pick-figs
  - c2: pose children pick-figs
  - c3: react children cheer
- 문장 (Int1):
  1. "A fig tree full of ripe fruit stood near the village." — c1
  2. "The children picked sweet figs every morning." — c2
  3. "'What a lovely tree!' they said." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c3

## s2 — Hornets claim the tree
- 배경: bg-01
- 등장: hornets settle [0.5, 0.5]; children idle [0.3, 0.7]
- 카메라: k1 zoom-in hornets 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter hornets from top, pose settle
  - c2: pose hornets settle
  - c3: exit children to right
- 문장 (Int1):
  1. "One day a big swarm of hornets settled on the tree." — c1, k1
  2. "'These figs belong to us now!' buzzed the hornets." — c2
  3. "Nobody could pick the fruit." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c3

## s3 — Villagers beg Anansi
- 배경: bg-02
- 등장: Anansi idle [0.3, 0.7]; people beg [0.7, 0.7]
- 카메라: k1 zoom-in Anansi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Anansi from left, pose idle
  - c2: enter people from right, pose beg
  - c3: pose Anansi idle
- 문장 (Int1):
  1. "The village grew hungry." — c1, c2
  2. "There was no fruit for anyone." — c2
  3. "'Please help us, Anansi,' the people begged." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1, c2 · 2→c2, c3

## s4 — Anansi pretends rain
- 배경: bg-01
- 등장: Anansi splash-water [0.3, 0.6]; hornets shiver [0.7, 0.5]; pot filled-with-water [0.3, 0.5]
- 카메라: k1 pan up 0.2
- 연출:
  - c1: enter Anansi from left, pose carry-pot
  - c2: pose Anansi splash-water
  - c3: react hornets shiver
  - c4: fx splashing water sound
- 문장 (Int1):
  1. "Anansi filled his pot with water and splashed it over the tree." — c1, c2, c4
  2. "'Rain is falling!' he shouted." — c2
  3. "The hornets shivered." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — Hornets hide in the pot
- 배경: bg-01
- 등장: Anansi trick [0.3, 0.6]; hornets fly-in [0.5, 0.5]; pot empty [0.3, 0.5]
- 카메라: k1 zoom-in pot 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose Anansi trick
  - c2: move hornets to [0.3, 0.5], pose fly-in
  - c3: pose pot empty
  - c4: pose pot sealed
- 문장 (Int1):
  1. "'Fly into my empty pot, friends,' said clever Anansi." — c1, c3
  2. "'It is warm and dry in there.'" — c1
  3. "The hornets flew inside at once." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s6 — The village feasts
- 배경: bg-02
- 등장: Anansi walk [0.2, 0.7]; people eat [0.5, 0.7]; children cheer [0.8, 0.7]; pot sealed [0.1, 0.7]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: move Anansi to [0.8, 0.7], pose walk
  - c2: react people eat
  - c3: react children cheer
  - c4: exit pot to right
- 문장 (Int1):
  1. "Anansi put a lid on the pot and carried it far away." — c1, c4
  2. "The village ate sweet figs again." — c2
  3. "Wit feeds the village." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will Anansi trick the hornets?' · 선택지: Yes, No · 정답: Yes · 힌트: Anansi is known for his clever tricks.
- i2: quiz, after s5 — 'What did Anansi use to trap the hornets?' · 선택지: a net, a pot, a basket · 정답: a pot · 힌트: He told them it was warm and dry inside.
- i3: tap, after s1 — 'Tap the children to see them pick figs.' · 대상: children · 반응: pick-figs react
- i4: tap, after s4 — 'Tap the hornets to see them shiver.' · 대상: hornets · 반응: shiver react
- i5: tap, after s6 — 'Tap the children to celebrate.' · 대상: children · 반응: cheer react

## 오디오
- 내레이션: 영국식 영어, 따뜻한 이야기꾼 목소리
- 효과음: s4 물 튀는 소리, s5 날개 윙윙 소리, s6 즐거운 음악

## 일러스트 명세
- 배경 (2장): bg-01 fig tree near village; bg-02 village clearing
- 인물 포즈: Anansi idle, carry-pot, splash-water, trick, walk; hornets settle, shiver, fly-in, fly-away; children pick-figs, cheer, idle; people beg, eat, cheer
- 핵심 사물: pot empty; pot filled-with-water; pot sealed; figs on-tree; figs picked
- 총 파일 수: 22개 (상한 24개)
