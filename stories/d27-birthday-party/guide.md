# birthday-party — The Birthday Party — 연출 가이드

*교훈: Friends make a birthday sweet. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- Akello — 외형: 노란 꽃무늬 드레스를 입은 9살 소녀 · 포즈: wake, wear-dress, happy, hold-bag
- Apio — 외형: 어머니, 부엌에서 요리하는 모습 · 포즈: bake, light-candle, smile
- Etop — 외형: 아켈로의 동생, 의자에 앉아 있는 아이 · 포즈: sit, hug, eat
- Jajja — 외형: 할머니, 망고를 주는 모습 · 포즈: idle, tell-story
- Okello — 외형: 아버지, 손님을 맞이하는 모습 · 포즈: welcome
- Opolot — 외형: 친구, 망고를 가져온 소년 · 포즈: arrive
- Auma — 외형: 친구, 천 가방을 준 소녀 · 포즈: arrive
- Nono — 외형: 염소, 마당을 어슬렁거림 · 포즈: wander
- Simba — 외형: 개, 문가에 앉아 있음 · 포즈: stay-close

## 사물 시트
- cake — 상태: unbaked → baked → shared
- candle — 상태: unlit → lit → out
- mango — 상태: on-tree → ripe → given
- cloth-bag — 상태: sewn → given → held
- fire — 상태: unlit → crackling → out

## s1 — Birthday morning
- 배경: bg-01
- 등장: Akello wake [0.3, 0.7]; Jajja idle [0.6, 0.6]; Etop hug [0.8, 0.7]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Akello from left, pose wake
  - c2: pose Akello wear-dress
  - c4: enter Etop from left, pose hug
  - c5: pose Akello happy
- 문장 (Int1):
  1. "Akello woke up early on her birthday morning." — c1, k1
  2. "She put on her favourite yellow flower dress." — c2
  3. "'Today I am nine!' she called happily." — c4, c5
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c4
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c4, c5

## s2 — Baking the cake
- 배경: bg-02
- 등장: Apio bake [0.4, 0.6]; Etop sit [0.6, 0.7]; Simba stay-close [0.8, 0.8]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter Apio from left, pose bake
  - c2: enter Etop from right, pose sit
  - c3: enter Simba from bottom, pose stay-close
  - c5: pose Apio smile
- 문장 (Int1):
  1. "Her mother Apio baked a big cake at home." — c1
  2. "Etop and Simba sat close and watched." — c2, c3
  3. "'The cake smells sweet,' said Etop." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c2
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c2 · 4→c5

## s3 — Friends arrive
- 배경: bg-03
- 등장: Opolot arrive [0.2, 0.7]; Auma arrive [0.3, 0.7]; Okello welcome [0.5, 0.6]; Nono wander [0.7, 0.8]; Akello happy [0.5, 0.5]
- 카메라: k1 zoom-in Opolot 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter Opolot from left, pose arrive
  - c2: enter Auma from left, pose arrive
  - c3: pose Okello welcome
  - c4: pose Nono wander
  - c7: pose Akello happy
- 문장 (Int1):
  1. "Opolot and Auma arrived in the yard under the mango tree." — c1, c2
  2. "'Happy birthday, Akello!' they shouted together." — c1, c2, c7
  3. "Her father Okello smiled, and Nono the goat looked up." — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c1, c2, c7

## s4 — Gift giving
- 배경: bg-03
- 등장: Opolot arrive [0.2, 0.7]; Auma arrive [0.8, 0.7]; Akello happy [0.5, 0.65]; Okello welcome [0.5, 0.4]; Nono wander [0.7, 0.8]
- 카메라: k1 zoom-in Akello 1.0x → 1.3x 1500ms
- 연출:
  - c3: pose Akello happy
  - c4: pose Akello hold-bag
  - c7: emphasise mango given
  - c8: emphasise cloth-bag given
- 문장 (Int1):
  1. "Opolot gave her sweet mangoes from his garden." — c7
  2. "Auma gave her a small cloth bag she had sewn." — c8
  3. "'Thank you, my friends,' said Akello with a smile." — c3, c4, k1
- Starter 연결: 1→c7 · 2→c3
- Easy 연결: 1→c7, c8 · 2→c3
- Int2 연결: 1→c7 · 2→c8 · 3→c3, c4 · 4→c3, c4

## s5 — Cake sharing
- 배경: bg-03
- 등장: Apio light-candle [0.3, 0.6]; Akello happy [0.5, 0.65]; Etop eat [0.4, 0.7]; Opolot arrive [0.6, 0.65]; Auma arrive [0.7, 0.65]; Okello welcome [0.5, 0.4]; Jajja idle [0.4, 0.4]; Nono wander [0.8, 0.8]; Simba stay-close [0.2, 0.8]
- 카메라: k1 zoom-in candle 1.0x → 1.4x 1500ms; k2 zoom-out Akello 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose Apio light-candle
  - c3: pose Akello happy
  - c4: pose Etop eat
  - c7: emphasise candle lit
  - c8: emphasise cake shared
- 문장 (Int1):
  1. "Apio lit one bright candle, and then she cut the cake into small pieces." — c1, c7, k1
  2. "Everyone sang the happy birthday song and shared the sweet cake together." — c3, c8, k2
  3. "Even little Etop had two pieces." — c4
- Starter 연결: 1→c1 · 2→c8
- Easy 연결: 1→c1, c7 · 2→c3, c8 · 3→c4
- Int2 연결: 1→c1, c7 · 2→c3, c8 · 3→c4 · 4→c4

## s6 — Evening stories
- 배경: bg-03
- 등장: Jajja tell-story [0.5, 0.5]; Akello hold-bag [0.4, 0.6]; Opolot arrive [0.6, 0.6]; Auma arrive [0.7, 0.55]; Etop hug [0.3, 0.65]; Okello welcome [0.5, 0.35]; Apio smile [0.45, 0.35]; Nono wander [0.8, 0.75]; Simba stay-close [0.2, 0.75]
- 카메라: k1 pan left 0.2
- 연출:
  - c1: pose Jajja tell-story
  - c2: pose Akello hold-bag
  - c3: pose Akello happy
  - c4: fx night ambience
- 문장 (Int1):
  1. "In the evening Jajja told stories under the mango tree." — c1, k1
  2. "Akello held her new cloth bag and felt happy." — c2
  3. "'Friends make a birthday sweet,' she said." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will Akello say when she gets her gifts?' · 선택지: 'Thank you', 'I want more' · 정답: 'Thank you' · 힌트: She is polite.
- i2: tap, after s4 — 'Tap Opolot to see him arrive.' · 대상: Opolot · 반응: arrive react
- i3: tap, after s5 — 'Tap Etop to see him eat cake.' · 대상: Etop · 반응: eat react
- i4: quiz, after s6 — 'What did Akello whisper at the end?' · 선택지: 'Friends make a birthday sweet.', 'The cake was sweet.' · 정답: 'Friends make a birthday sweet.' · 힌트: She whispered it under the stars.
- i5: tap, after s6 — 'Tap Jajja to hear her tell a story.' · 대상: Jajja · 반응: tell-story react

## 오디오
- 내레이션: 영국식 영어, warm and gentle voice
- 효과음: s2 fire crackling, s5 candle lighting, s6 night ambience

## 일러스트 명세
- 배경 (3장): bg-01 home bedroom; bg-02 kitchen; bg-03 yard under mango tree
- 인물 포즈: Akello wake, wear-dress, happy, hold-bag; Apio bake, light-candle, smile; Etop sit, hug, eat; Jajja idle, tell-story; Okello welcome; Opolot arrive; Auma arrive; Nono wander; Simba stay-close
- 핵심 사물: cake shared; candle lit; mango given; cloth-bag held
- 총 파일 수: 24개 (상한 24개)