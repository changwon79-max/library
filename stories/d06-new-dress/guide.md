# new-dress — The New Dress — 연출 가이드

*교훈: Giving is better than keeping. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 소녀, 노란 꽃무늬 드레스 착용 · 포즈: idle, play, wave, twirl, look-down, fold, give, happy
- Apio — 외형: 어머니 · 포즈: pack, call, walk, hold-up, clap, smile
- Simba — 외형: 개 · 포즈: chase
- boda boda — 외형: 오토바이 택시 · 포즈: arrive
- girl next door — 외형: 이웃 소녀 · 포즈: idle, smile

## 사물 시트
- parcel — 상태: closed → opened
- yellow-dress — 상태: folded
- new-dress — 상태: in-parcel → worn

## s1 — Akello at home
- 배경: bg-01
- 등장: Akello idle [0.3, 0.7]; Simba chase [0.7, 0.75]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose idle
  - c2: pose Akello play
  - c3: emphasise Akello idle
  - c4: enter Simba from right, pose chase
- 문장 (Int1):
  1. "Akello wore her favourite yellow flower dress today." — c1
  2. "She played happily under the big mango tree." — c2
  3. "The warm sun touched her red ribbons gently." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c4

## s2 — Market day
- 배경: bg-02
- 등장: Apio pack [0.2, 0.7]; Akello wave [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter Apio from left, pose pack
  - c2: pose Apio call
  - c3: enter Akello from right, pose wave
  - c4: move Apio to [0.8, 0.7], pose walk
- 문장 (Int1):
  1. "One market day, Apio packed tomatoes and onions for Soroti." — c1
  2. "'I have a surprise for you,' she said." — c2
  3. "Akello waved as Apio walked down the dusty road." — c3, c4, k1
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c3 · 3→c4

## s3 — Apio returns
- 배경: bg-01
- 등장: boda boda arrive [0.2, 0.6]; Apio hold-up [0.5, 0.7]; Akello idle [0.7, 0.7]; parcel closed [0.5, 0.6]
- 카메라: k1 zoom-in parcel 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter boda boda from left, pose arrive
  - c2: exit boda boda to left
  - c3: pose Apio hold-up
  - c4: enter Akello from right, pose idle
  - c5: react Apio call
- 문장 (Int1):
  1. "In the evening, Apio returned on a boda boda." — c1
  2. "She held up a brown parcel." — c3, k1
  3. "'Come and see, Akello!' she called." — c5
- Starter 연결: 1→c1, c3 · 2→c5
- Easy 연결: 1→c1 · 2→c3 · 3→c5
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c5

## s4 — Trying on the new dress
- 배경: bg-01
- 등장: Akello idle [0.5, 0.7]; Apio clap [0.3, 0.7]
- 카메라: k1 zoom-in new-dress 1.0x → 1.3x 1500ms
- 연출:
  - c1: emphasise parcel opened
  - c2: pose Akello twirl
  - c3: pose Apio clap
  - c4: pose Akello look-down
- 문장 (Int1):
  1. "Inside was a beautiful new dress." — c1, k1
  2. "Akello put it on and twirled around." — c2, c3
  3. "Then she looked at her old yellow dress." — c4
- Starter 연결: 1→c2 · 2→c4
- Easy 연결: 1→c2 · 2→c4
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s5 — Giving the old dress
- 배경: bg-04
- 등장: Akello fold [0.4, 0.7]; girl next door idle [0.7, 0.7]; Apio smile [0.5, 0.5]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose girl next door idle
  - c2: pose Akello fold
  - c3: move Akello to [0.7, 0.7], pose give
  - c4: pose Akello give
  - c5: pose girl next door smile
  - c6: pose Apio smile
- 문장 (Int1):
  1. "The girl next door had no dress at all." — c1
  2. "Akello folded her old dress and took it to give to the girl." — c2, c3
  3. "'This is for you,' she said softly." — c4, c5, c6
- Starter 연결: 1→c1 · 2→c4
- Easy 연결: 1→c1 · 2→c4
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4 · 4→c4, c5

## s6 — A kind heart
- 배경: bg-04
- 등장: girl next door smile [0.6, 0.7]; Apio smile [0.3, 0.7]; Akello happy [0.5, 0.5]
- 카메라: k1 zoom-out girl next door 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose girl next door smile
  - c2: pose Apio smile
  - c3: pose Akello happy
  - c4: fx warm chime
- 문장 (Int1):
  1. "The girl smiled and held the dress close." — c1
  2. "Apio said, 'I am proud of you, my daughter.'" — c2
  3. "Akello felt happy, because giving is better than keeping." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will Akello do with her old yellow dress?' · 선택지: Keep it, Give it away · 정답: Give it away · 힌트: She looked at it thoughtfully.
- i2: quiz, after s6 — 'What did Akello give to the girl next door?' · 선택지: Her new dress, Her old yellow dress, A toy · 정답: Her old yellow dress · 힌트: She folded the yellow dress carefully.
- i3: tap, after s4 — 'Tap Akello to see her twirl.' · 대상: Akello · 반응: twirl react
- i4: tap, after s6 — 'Tap the girl to see her smile.' · 대상: girl next door · 반응: smile react

## 오디오
- 내레이션: 영국식 영어, warm gentle voice
- 효과음: s4 parcel opening sound, s6 warm chime

## 일러스트 명세
- 배경 (3장): bg-01 home courtyard with mango tree; bg-02 dusty road to Soroti; bg-04 neighbour yard
- 인물 포즈: Akello idle, play, wave, twirl, look-down, fold, give, happy; Apio pack, call, walk, hold-up, clap, smile; Simba chase; boda boda arrive; girl next door idle, smile
- 핵심 사물: parcel closed; parcel opened; yellow-dress folded
- 총 파일 수: 24개 (상한 24개)