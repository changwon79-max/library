# jesus-is-alive — Jesus Is Alive — 연출 가이드

*교훈: Jesus is alive! · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- mary — 외형: 긴 갈색 머리의 여자, 단순한 옷 · 포즈: walk, sad, run, happy
- angel — 외형: 밝은 흰 옷의 천사 · 포즈: idle, speak
- peter — 외형: 짧은 갈색 머리와 수염의 남자 · 포즈: run, look
- jesus — 외형: 갈색 머리와 수염의 남자, 단순한 옷 · 포즈: idle, speak, smile
- friends — 외형: 예수님의 친구들 무리 · 포즈: idle, happy

## 사물 시트
- stone — 상태: in-place → rolled-away
- cloth — 상태: folded

## s1 — Mary goes to the tomb
- 배경: bg-01
- 등장: mary walk [0.35, 0.75]; jesus idle [0.88, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter mary from left, pose walk
  - c2: pose mary sad
  - c3: fx quiet early morning, soft birdsong
  - c4: enter jesus from right, pose idle
- 문장 (Int1):
  1. "Very early on Sunday morning, Mary went to the tomb." — c1, k1
  2. "The sky was still dark and quiet." — c3
  3. "She felt sad, because Jesus had died on Friday." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, k1, c4 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c1, k1

## s2 — The empty tomb
- 배경: bg-02
- 등장: mary sad [0.3, 0.75]; stone rolled-away [0.75, 0.7]; cloth folded [0.55, 0.8]; jesus idle [0.12, 0.75]
- 카메라: k1 zoom-in stone 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mary from left, pose walk
  - c2: emphasise stone rolled-away
  - c3: pose mary sad
  - c4: emphasise cloth folded
  - c5: enter jesus from left, pose idle
- 문장 (Int1):
  1. "When she arrived, the big stone had rolled away." — c1, c2
  2. "Mary bent down and looked into the tomb." — c3
  3. "Jesus' body was not there, only the cloths." — c4, c5
- Starter 연결: 1→c2 · 2→c3, c4
- Easy 연결: 1→c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c4, c5

## s3 — The angel speaks
- 배경: bg-02
- 등장: angel idle [0.6, 0.65]; mary sad [0.3, 0.75]; jesus idle [0.88, 0.7]
- 카메라: k1 zoom-in angel 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter angel from fade, pose idle
  - c2: pose angel speak
  - c3: pose mary sad
  - c4: fx soft warm light inside the tomb
  - c5: enter jesus from right, pose idle
- 문장 (Int1):
  1. "Inside, an angel in bright clothes was sitting there." — c1, c4
  2. "'Do not be afraid,' the angel said kindly." — c2
  3. "'Jesus is not here. He is alive again!'" — c2, k1, c5
- Starter 연결: 1→c1 · 2→c2, c5
- Easy 연결: 1→c1 · 2→c2, k1, c5
- Int2 연결: 1→c1, c4 · 2→c2 · 3→c2, k1, c5

## s4 — Mary runs with the news
- 배경: bg-03
- 등장: mary run [0.3, 0.75]; peter look [0.65, 0.75]; friends idle [0.82, 0.78]; angel idle [0.12, 0.76]; jesus idle [0.5, 0.76]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter mary from left, pose run
  - c2: pose peter look
  - c3: idle friends idle
  - c4: pose mary happy
  - c5: enter angel from left, pose idle
  - c6: enter jesus from right, pose idle
- 문장 (Int1):
  1. "Mary ran all the way to tell Peter." — c1, k1
  2. "The other friends listened with wide, surprised eyes." — c2, c3
  3. "'The tomb is empty! Jesus is alive!' she cried." — c4, c6
- Starter 연결: 1→c1 · 2→c4, c6
- Easy 연결: 1→c1, k1 · 2→c4, c6
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4, c5, c6

## s5 — Jesus calls her name
- 배경: bg-01
- 등장: mary sad [0.4, 0.75]; jesus idle [0.65, 0.72]
- 카메라: k1 zoom-in jesus 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose mary sad
  - c2: enter jesus from fade, pose idle
  - c3: pose jesus speak
  - c4: pose mary happy
  - c5: pose jesus smile
- 문장 (Int1):
  1. "Later, Mary stood crying quietly in the garden." — c1
  2. "A man behind her said, 'Why are you crying?'" — c2, c3
  3. "Then he said, 'Mary,' and she knew Jesus' voice." — c3, c4
- Starter 연결: 1→c2 · 2→c3, c4
- Easy 연결: 1→c2 · 2→c3, c4, k1
- Int2 연결: 1→c1 · 2→c3 · 3→c4, c5

## s6 — I have seen Jesus
- 배경: bg-04
- 등장: mary happy [0.35, 0.75]; peter look [0.62, 0.75]; friends happy [0.82, 0.78]; jesus idle [0.12, 0.76]
- 카메라: k1 zoom-out mary 1.3x → 1.0x 2000ms
- 연출:
  - c1: enter mary from left, pose run
  - c2: pose mary happy
  - c3: pose friends happy
  - c4: pose peter look
  - c5: enter jesus from left, pose idle
- 문장 (Int1):
  1. "Mary hurried back to Jesus' friends with the news." — c1, c5
  2. "'I have seen Jesus with my own eyes!'" — c2
  3. "Their sad hearts filled with wonder and great joy." — c3, k1
- Starter 연결: 1→c2, c5 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c2, c5
- Int2 연결: 1→c1, c2, c5 · 2→c2 · 3→c3, k1

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s2 — 'Tap the stone.' · 대상: stone · 반응: rolled-away react
- i2: predict, after s3 — 'Who will Mary meet in the garden?' · 선택지: Jesus / a king · 정답: Jesus · 힌트: The angel said Jesus is alive.
- i3: tap, after s5 — 'Tap Jesus.' · 대상: jesus · 반응: smile react
- i4: quiz, after s6 — 'What did the angel say?' · 선택지: Jesus is alive / Jesus is sleeping · 정답: Jesus is alive · 힌트: Remember the bright angel in the tomb.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s1 이른 아침 새소리, s4 달리는 발소리

## 일러스트 명세
- 배경 (4장): bg-01 새벽 동산과 무덤 입구가 있는 빈 장소; bg-02 돌무덤 안 빈 공간; bg-03 동산에서 마을로 이어지는 길; bg-04 친구들이 모이는 집 안 빈 방
- 인물 포즈: mary walk, sad, run, happy; angel idle, speak; peter run, look; jesus idle, speak, smile; friends idle, happy
- 핵심 사물: stone in-place; stone rolled-away; cloth folded
- 총 파일 수: 20개 (상한 24개)
