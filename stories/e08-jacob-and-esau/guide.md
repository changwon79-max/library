# jacob-and-esau — Jacob and Esau — 연출 가이드

*교훈: God can heal broken families. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- jacob — 외형: 갈색 머리의 동생, 밝은 옷 · 포즈: idle, walk, sad, smile, kneel
- esau — 외형: 붉은 머리의 형, 사냥꾼 옷 · 포즈: idle, angry, smile, hug
- isaac — 외형: 흰 수염의 노인 · 포즈: idle, bless
- rebekah — 외형: 긴 머리의 어머니 · 포즈: idle, smile

## 사물 시트
- stew — 상태: bowl
- gift — 상태: herd
- light — 상태: glow

## s1 — Twin brothers
- 배경: bg-01
- 등장: esau idle [0.65, 0.75]; jacob idle [0.4, 0.75]; isaac idle [0.8, 0.75]; rebekah idle [0.2, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter esau from right, pose idle
  - c2: enter jacob from left, pose idle
  - c3: fx birds singing
  - c4: react esau
- 문장 (Int1):
  1. "Isaac and Rebekah had twin sons, Jacob and Esau." — c1, c2
  2. "Esau was a hunter who loved the fields." — c1
  3. "Jacob was quiet and stayed near the tents." — c2, c4
- Starter 연결: 1→c1, c2 · 2→c1, c4
- Easy 연결: 1→c1, c2 · 2→c1, c2, c4
- Int2 연결: 1→c1, c2 · 2→c1 · 3→c2, c4

## s2 — A bowl of stew
- 배경: bg-02
- 등장: esau idle [0.6, 0.75]; jacob idle [0.4, 0.75]; stew bowl [0.5, 0.68]
- 카메라: k1 zoom-in stew 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter esau from right, pose idle
  - c2: emphasise stew bowl
  - c3: pose jacob smile
- 문장 (Int1):
  1. "One day Esau came home hungry and tired." — c1
  2. "'Give me some stew,' he begged Jacob." — c2
  3. "Esau sold his birthright for a bowl of stew." — c2, c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c2, c3

## s3 — The blessing
- 배경: bg-03
- 등장: jacob idle [0.45, 0.75]; isaac bless [0.65, 0.75]; esau idle [0.12, 0.75]
- 카메라: k1 zoom-in isaac 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter jacob from left, pose idle
  - c2: pose isaac bless
  - c3: fx quiet tent
  - c4: enter esau from left, pose idle
- 문장 (Int1):
  1. "Later, Jacob pretended to be his brother Esau." — c1, c4
  2. "Old Isaac could not see well." — c2
  3. "Isaac blessed Jacob with a wonderful blessing." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c4 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c2

## s4 — Jacob runs away
- 배경: bg-04
- 등장: esau angry [0.3, 0.75]; jacob walk [0.55, 0.75]; light glow [0.75, 0.35]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose esau angry
  - c2: move jacob to [0.85, 0.75], pose walk
  - c3: enter light from fade
  - c4: emphasise light glow
- 문장 (Int1):
  1. "When Esau heard, he was very angry." — c1
  2. "Jacob had to run away from home." — c2, k1
  3. "But God's light promised, 'I will be with you.'" — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3, c4

## s5 — Coming home
- 배경: bg-04
- 등장: jacob kneel [0.45, 0.75]; gift herd [0.7, 0.78]; esau idle [0.12, 0.75]
- 카메라: k1 pan left 0.3
- 연출:
  - c1: move jacob to [0.5, 0.75], pose walk
  - c2: emphasise gift herd
  - c3: pose jacob kneel
  - c4: enter esau from left, pose idle
- 문장 (Int1):
  1. "Many years passed, and Jacob became rich." — c1
  2. "God told Jacob to go back home." — c1
  3. "Jacob sent gifts ahead, hoping Esau would forgive." — c2, c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## s6 — Brothers again
- 배경: bg-05
- 등장: esau hug [0.45, 0.75]; jacob smile [0.6, 0.75]
- 카메라: k1 zoom-in esau 1.0x → 1.3x 1500ms
- 연출:
  - c1: move esau to [0.5, 0.75], pose hug
  - c2: pose jacob smile
  - c3: fx happy tears and laughter
- 문장 (Int1):
  1. "Esau ran to meet Jacob and hugged him." — c1
  2. "Both brothers cried with happy tears." — c3
  3. "God had healed their broken family." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c3 · 3→c2

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap Esau.' · 대상: esau · 반응: idle react
- i2: predict, after s4 — 'Will Esau forgive Jacob one day?' · 선택지: Yes, he will / No, he will not · 정답: Yes, he will · 힌트: God heals families.
- i3: tap, after s5 — 'Tap the gifts.' · 대상: gift · 반응: herd react
- i4: quiz, after s6 — 'What did Esau sell for stew?' · 선택지: His birthright / His tent · 정답: His birthright · 힌트: It was his special blessing.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 새소리, s6 기쁜 웃음소리

## 일러스트 명세
- 배경 (5장): bg-01 천막 마을; bg-02 천막 앞; bg-03 아버지 천막 안; bg-04 먼 길; bg-05 만남의 들판
- 인물 포즈: jacob idle, walk, sad, smile, kneel; esau idle, angry, smile, hug; isaac idle, bless; rebekah idle, smile
- 핵심 사물: stew bowl; gift herd; light glow
- 총 파일 수: 21개 (상한 24개)
