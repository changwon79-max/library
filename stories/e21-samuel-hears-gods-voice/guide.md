# samuel-hears-gods-voice — Samuel Hears God's Voice — 연출 가이드

*교훈: God speaks; we can listen. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- samuel — 외형: 단순한 옷을 입은 소년 · 포즈: sleep, wake, run, listen, speak
- eli — 외형: 흰 수염의 나이 든 제사장 · 포즈: sleep, wake, speak

## 사물 시트
- lamp — 상태: glow → dim
- bed — 상태: ready

## s1 — Night in God's house
- 배경: bg-01
- 등장: samuel sleep [0.45, 0.78]; lamp glow [0.7, 0.55]; eli sleep [0.12, 0.78]
- 카메라: k1 zoom-in lamp 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose samuel sleep
  - c2: idle lamp glow
  - c3: fx very quiet night sounds
  - c4: enter eli from left, pose sleep
- 문장 (Int1):
  1. "Samuel was a young boy serving in God's house." — c1
  2. "Eli was old, and his eyes were weak." — c3, c4
  3. "One night, Samuel lay down while the lamp still burned." — c1, c2, k1
- Starter 연결: 1→c1, c4 · 2→c1, c2
- Easy 연결: 1→c1, c4 · 2→c1, c2
- Int2 연결: 1→c1, c4 · 2→c3 · 3→c1, c2, k1

## s2 — Samuel, Samuel
- 배경: bg-01
- 등장: samuel run [0.45, 0.78]; eli sleep [0.75, 0.78]; bed ready [0.12, 0.8]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: fx gentle voice calls Samuel
  - c2: pose samuel run
  - c3: idle eli sleep
  - c4: enter bed from fade
- 문장 (Int1):
  1. "Then God called out, 'Samuel, Samuel!'" — c1
  2. "Samuel jumped up and ran to Eli." — c2, k1
  3. "'Here I am. You called me,' he said." — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2
- Easy 연결: 1→c1, k1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c4, k1 · 3→c2, c3

## s3 — I did not call
- 배경: bg-01
- 등장: samuel wake [0.45, 0.78]; eli speak [0.7, 0.78]
- 카메라: k1 zoom-out samuel 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose eli wake
  - c2: pose eli speak
  - c3: move samuel to [0.3, 0.78], pose wake
- 문장 (Int1):
  1. "Eli answered, 'I did not call you, my son.'" — c1, c2
  2. "'Go back and lie down again,' he said." — c2
  3. "Samuel obeyed and lay down in the quiet house." — c3, k1
- Starter 연결: 1→c2 · 2→c3, k1
- Easy 연결: 1→c2 · 2→c3, k1
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c3, k1

## s4 — The third call
- 배경: bg-01
- 등장: samuel run [0.45, 0.78]; eli wake [0.72, 0.78]
- 카메라: k1 pan left 0.25 2400ms
- 연출:
  - c1: fx gentle voice calls Samuel
  - c2: pose samuel run
  - c3: react eli wake
- 문장 (Int1):
  1. "God called Samuel again, a third time that night." — c1, k1
  2. "Samuel ran to Eli once more, ready to listen." — c2
  3. "Then Eli understood that God was calling Samuel." — c3
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c3

## s5 — Speak, Lord
- 배경: bg-01
- 등장: samuel listen [0.45, 0.78]; lamp glow [0.7, 0.55]; eli sleep [0.12, 0.78]
- 카메라: k1 zoom-in samuel 1.0x → 1.3x 1500ms
- 연출:
  - c1: idle samuel listen
  - c2: emphasise lamp glow
  - c3: react samuel speak
  - c4: enter eli from left, pose sleep
- 문장 (Int1):
  1. "Eli taught Samuel the right words to say." — c1, c4
  2. "Samuel lay down and waited in the quiet." — c1
  3. "'Speak, Lord. Your servant is listening,' Samuel answered." — c3, k1
- Starter 연결: 1→c3, k1 · 2→c2
- Easy 연결: 1→c3, k1 · 2→c2
- Int2 연결: 1→c1, c4 · 2→c1 · 3→c3, k1

## s6 — Morning truth
- 배경: bg-02
- 등장: samuel speak [0.4, 0.78]; eli speak [0.65, 0.78]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: pose samuel speak
  - c2: pose eli speak
  - c3: fx morning birds outside
- 문장 (Int1):
  1. "In the morning, Samuel told Eli everything honestly." — c1, c3
  2. "Eli said, 'He is the Lord. Let him do what is good.'" — c2, k1
  3. "Samuel grew up, and God was with him always." — c1
- Starter 연결: 1→c1, k1 · 2→c3
- Easy 연결: 1→c1, c3, k1 · 2→c3
- Int2 연결: 1→c3 · 2→c1, k1 · 3→c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the lamp.' · 대상: lamp · 반응: glow react
- i2: predict, after s3 — 'Who is calling Samuel?' · 선택지: God is calling him / Eli is calling him · 정답: God is calling him · 힌트: Eli said he did not call.
- i3: tap, after s5 — 'Tap Samuel listening.' · 대상: samuel · 반응: listen react
- i4: quiz, after s6 — 'What did Samuel say to God?' · 선택지: Speak, Lord. I am listening / Please go away · 정답: Speak, Lord. I am listening · 힌트: Eli taught him the words.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s2 부드럽게 부르는 음성, s6 아침 새소리

## 일러스트 명세
- 배경 (2장): bg-01 밤의 하나님의 집 안; bg-02 해 뜨는 하나님의 집 문
- 인물 포즈: samuel sleep, wake, run, listen, speak; eli sleep, wake, speak
- 핵심 사물: lamp glow; lamp dim; bed ready
- 총 파일 수: 13개 (상한 24개)
