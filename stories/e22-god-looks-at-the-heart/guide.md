# god-looks-at-the-heart — God Looks at the Heart — 연출 가이드

*교훈: God looks at the heart, not the outside. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- samuel — 외형: 흰 수염의 늙은 선지자, 긴 겉옷 · 포즈: idle, walk, pour
- jesse — 외형: 회색 머리의 아버지, 단순한 옷 · 포즈: idle, smile
- eliab — 외형: 키 크고 튼튼한 맏아들 · 포즈: idle, stand-tall
- brothers — 외형: 줄 선 형제들 무리 · 포즈: idle, watch
- david — 외형: 붉은 볼의 어린 목동 소년 · 포즈: idle, smile, kneel

## 사물 시트
- oil-horn — 상태: full → poured

## s1 — God sends Samuel
- 배경: bg-01
- 등장: samuel walk [0.3, 0.75]; jesse idle [0.88, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter samuel from left, pose walk
  - c2: idle samuel walk
  - c3: fx soft wind on the road
  - c4: enter jesse from right, pose idle
- 문장 (Int1):
  1. "Samuel was God's prophet, and he listened to God." — c1
  2. "One day God sent him to Bethlehem town." — c2
  3. "'I have chosen a new king there,' God said." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s2 — Samuel meets Jesse
- 배경: bg-02
- 등장: samuel idle [0.35, 0.75]; jesse idle [0.6, 0.75]; brothers idle [0.8, 0.75]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter samuel from left, pose idle
  - c2: enter jesse from right, pose idle
  - c3: idle brothers watch
- 문장 (Int1):
  1. "Samuel arrived at Jesse's house in Bethlehem." — c1
  2. "Jesse welcomed him and called his sons." — c2, k1
  3. "The sons stood in a line before Samuel." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s3 — Not the tallest son
- 배경: bg-02
- 등장: eliab stand-tall [0.45, 0.75]; samuel idle [0.25, 0.75]
- 카메라: k1 zoom-in eliab 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose eliab stand-tall
  - c2: idle samuel idle
  - c3: fx gentle light in the room
- 문장 (Int1):
  1. "Eliab, the oldest son, was tall and strong." — c1
  2. "Samuel thought, 'Surely this is the king.'" — c2
  3. "But God said, 'I look at the heart.'" — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s4 — Seven sons pass by
- 배경: bg-02
- 등장: brothers watch [0.55, 0.75]; samuel idle [0.25, 0.75]; jesse idle [0.8, 0.75]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: move brothers to [0.4, 0.75], pose watch
  - c2: idle samuel idle
  - c3: pose jesse idle
- 문장 (Int1):
  1. "One by one, seven sons walked past Samuel." — c1, k1
  2. "God had not chosen any of them." — c2
  3. "'Are these all your sons?' Samuel asked Jesse." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — David comes from the sheep
- 배경: bg-05
- 등장: david idle [0.5, 0.75]; samuel idle [0.12, 0.75]; jesse idle [0.88, 0.75]
- 카메라: k1 zoom-in david 1.0x → 1.3x 1800ms
- 연출:
  - c1: enter david from right, pose idle
  - c2: pose david smile
  - c3: fx soft sheep sounds
  - c4: enter samuel from left, pose idle
  - c5: enter jesse from right, pose idle
- 문장 (Int1):
  1. "'My youngest son David is with the sheep,' Jesse said." — c1, c5, k1
  2. "Samuel said, 'Send for him at once.'" — c2, c4
  3. "David came in from the green fields." — c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c3, c5
- Int2 연결: 1→c1, c5, k1 · 2→c2, c4 · 3→c3

## s6 — David is anointed
- 배경: bg-02
- 등장: david kneel [0.5, 0.75]; samuel pour [0.35, 0.75]; oil-horn poured [0.42, 0.55]; jesse smile [0.7, 0.75]
- 카메라: k1 zoom-in david 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose david kneel
  - c2: pose samuel pour
  - c3: emphasise oil-horn poured
- 문장 (Int1):
  1. "God said to Samuel, 'This is the one; anoint him.'" — c1
  2. "Samuel poured the oil on David's head." — c2
  3. "God's Spirit came on David from that day." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Samuel.' · 대상: samuel · 반응: walk react
- i2: predict, after s3 — 'Who will God choose?' · 선택지: the tallest son / the youngest son · 정답: the youngest son · 힌트: God looks at the heart.
- i3: tap, after s5 — 'Tap David.' · 대상: david · 반응: smile react
- i4: quiz, after s6 — 'What does God look at?' · 선택지: the heart / tall bodies · 정답: the heart · 힌트: Remember Eliab.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 바람 소리, s5 양 울음소리

## 일러스트 명세
- 배경 (3장): bg-01 베들레헴으로 가는 길과 마을; bg-02 이새의 집 안, 상이 있는 방; bg-05 양이 있는 초록 들판
- 인물 포즈: samuel idle, walk, pour; jesse idle, smile; eliab idle, stand-tall; brothers idle, watch; david idle, smile, kneel
- 핵심 사물: oil-horn full; oil-horn poured
- 총 파일 수: 17개 (상한 24개)
