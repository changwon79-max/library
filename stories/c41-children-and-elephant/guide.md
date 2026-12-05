# children-and-elephant — Unanana-bosele (The Children and the Elephant) — 연출 가이드

*교훈: Courage and wit save friends. · Interaction Level: 2 · 장면 7개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- boy — 외형: 용감한 소년 · 포즈: idle, hide, walk, offer, smile, point
- children — 외형: 아이들 무리 · 포즈: idle, run, laugh, swallowed, safe
- elephant — 외형: 큰 회색 코끼리 · 포즈: idle, appear, swallow, look-down, sniff, sneeze
- mum — 외형: 아이들의 어머니 · 포즈: happy

## 사물 시트
- flower — 상태: in-grass → in-hand → at-nose

## s1 — The children play
- 배경: bg-01
- 등장: children idle [0.3, 0.7]; boy idle [0.7, 0.7]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: enter children from left, pose idle
  - c2: enter boy from right, pose idle
  - c3: pose boy point
  - c4: move children to [0.7, 0.7], pose run
  - c5: pose children laugh
- 문장 (Int1):
  1. "One sunny morning, the children went to play in the tall grass." — c1, c2
  2. "'Let's play hide and seek!' said the boy." — c3
  3. "They laughed and ran under the warm sun." — c4, c5
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5

## s2 — The elephant appears
- 배경: bg-01
- 등장: elephant appear [0.5, 0.6]; children swallowed [0.5, 0.7]; boy point [0.7, 0.7]
- 카메라: k1 zoom-in elephant 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter elephant from left, pose appear
  - c2: pose elephant swallow
  - c3: pose children swallowed
  - c4: pose boy point
- 문장 (Int1):
  1. "Suddenly a big grey elephant appeared." — c1, k1
  2. "It swallowed the children in one big gulp." — c2, c3
  3. "'Oh no!' cried the boy." — c4
- Starter 연결: 1→c2, c3 · 2→c1, c2, c3
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c3

## s3 — The boy finds the flower
- 배경: bg-02
- 등장: boy hide [0.3, 0.6]; flower in-grass [0.4, 0.65]
- 카메라: k1 focus flower 1.2x 1200ms
- 연출:
  - c1: move boy to [0.3, 0.6], pose hide
  - c2: enter flower from pop, pose in-grass
  - c3: pose boy idle
  - c4: pose flower in-hand
  - c5: pose boy offer
- 문장 (Int1):
  1. "The brave boy hid quickly behind a bush." — c1
  2. "There he found a tickly yellow flower." — c2, c3, c4
  3. "'This flower will help,' he said." — c5
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c5

## s4 — The boy offers the flower
- 배경: bg-01
- 등장: boy walk [0.4, 0.7]; elephant look-down [0.6, 0.6]; flower in-hand [0.45, 0.65]
- 카메라: k1 zoom-in elephant 1.0x → 1.3x 1500ms
- 연출:
  - c1: move boy to [0.5, 0.7], pose walk
  - c2: pose boy offer
  - c3: pose elephant look-down
- 문장 (Int1):
  1. "The boy walked up to the elephant." — c1
  2. "'Please smell this lovely flower,' he said politely." — c2
  3. "The elephant looked down at the little boy." — c3, k1
- Starter 연결: 1→c2
- Easy 연결: 1→c2 · 2→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — The elephant sneezes
- 배경: bg-01
- 등장: elephant sniff [0.5, 0.6]; flower at-nose [0.5, 0.55]; boy point [0.7, 0.7]
- 카메라: k1 zoom-in elephant 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose elephant sniff
  - c2: pose flower at-nose
  - c3: pose elephant sneeze
  - c4: fx big sneeze sound
  - c5: pose boy point
- 문장 (Int1):
  1. "The elephant sniffed the tickly flower." — c1, c2
  2. "It sneezed a mighty 'Achoo!'" — c3, c4
  3. "The ground shook with the big sneeze." — c4, c5
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4 · 3→c4, c5

## s6 — The children are safe
- 배경: bg-01
- 등장: children safe [0.5, 0.7]; boy smile [0.4, 0.7]; elephant idle [0.7, 0.6]
- 카메라: k1 zoom-out children 1.3x → 1.0x 2000ms
- 연출:
  - c1: exit elephant to right
  - c2: enter children from fade, pose safe
  - c3: pose children laugh
  - c4: pose boy smile
  - c5: pose children laugh
- 문장 (Int1):
  1. "Out came the children, safe on the soft grass!" — c1, c2
  2. "They hugged the brave boy tightly." — c3, c4
  3. "'You saved us!' they cheered." — c5
- Starter 연결: 1→c1, c2 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, c5 · 3→c4

## s7 — Home and moral
- 배경: bg-03
- 등장: children run [0.3, 0.6]; boy walk [0.5, 0.6]; mum happy [0.7, 0.6]
- 연출:
  - c1: move children to [0.7, 0.5], pose run
  - c2: move boy to [0.5, 0.5], pose walk
  - c3: enter mum from right, pose happy
  - c4: pose boy smile
  - c5: pose children laugh
- 문장 (Int1):
  1. "The happy children walked home to their mum." — c1, c2, c3
  2. "'Courage and wit save friends,' said the boy with a smile." — c4
  3. "That night they all smiled together." — c5
- Starter 연결: 1→c1, c2 · 2→c4
- Easy 연결: 1→c1, c2 · 2→c4
- Int2 연결: 1→c1, c2, c3 · 2→c4 · 3→c5

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the boy do with the flower?' · 선택지: Eat it, Make the elephant sneeze, Give it to mum · 정답: Make the elephant sneeze · 힌트: The flower is tickly.
- i2: tap, after s2 — 'Tap the elephant to see it swallow.' · 대상: elephant · 반응: swallow react
- i3: tap, after s5 — 'Tap the boy to see him cheer.' · 대상: boy · 반응: smile react
- i4: quiz, after s6 — 'How did the boy save the children?' · 선택지: He ran away, He used a tickly flower, He fought the elephant · 정답: He used a tickly flower · 힌트: The flower made the elephant sneeze.

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 긴장감 있는 목소리
- 효과음: s2 삼키는 소리, s5 큰 재채기 소리, s6 환호 소리

## 일러스트 명세
- 배경 (3장): bg-01 tall grass field; bg-02 bush in tall grass; bg-03 home village path
- 인물 포즈: boy idle, hide, walk, offer, smile, point; children idle, run, laugh, swallowed, safe; elephant idle, appear, swallow, look-down, sniff, sneeze; mum happy
- 핵심 사물: flower in-grass; flower in-hand; flower at-nose
- 총 파일 수: 24개 (상한 24개)
