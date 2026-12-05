# rabbis-last-will — A Rabbi's Last Will — 연출 가이드

*교훈: Leave behind a good name and a good life. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- rabbi — 외형: 나이 든 랍비, 침대에서 병든 모습 · 포즈: ill, speak, smile, eyes-closed
- sons — 외형: 두 아들, 젊은 남성 · 포즈: listen, ask, remember, work, idle

## 사물 시트
- 없음

## s1 — The rabbi calls his sons
- 배경: bg-01
- 등장: rabbi ill [0.5, 0.4]; sons listen [0.3, 0.6]; sons listen [0.7, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter rabbi from fade, pose ill
  - c2: enter sons from left, pose listen
  - c3: pose rabbi speak
- 문장 (Int1):
  1. "A wise old rabbi lay ill in his bed one quiet evening." — c1
  2. "He called his sons to his side and spoke in a soft voice." — c2, c3
  3. "'Come close, my dear sons,' he whispered." — c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c3 · 3→c3, k1

## s2 — The sons ask about the inheritance
- 배경: bg-01
- 등장: rabbi ill [0.5, 0.4]; sons ask [0.3, 0.6]; sons ask [0.7, 0.6]
- 연출:
  - c1: pose sons ask
  - c2: pose rabbi ill
- 문장 (Int1):
  1. "The sons sat down and asked what their father would leave them." — c1
  2. "'Father, what treasure will you give us?' they asked." — c1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1
- Int2 연결: 1→c1 · 2→c1 · 3→c2

## s3 — The rabbi reveals his treasure
- 배경: bg-01
- 등장: rabbi smile [0.5, 0.4]; sons listen [0.3, 0.6]; sons listen [0.7, 0.6]
- 카메라: k1 zoom-in rabbi 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose rabbi smile
  - c2: pose rabbi speak
  - c3: pose sons listen
- 문장 (Int1):
  1. "The rabbi smiled and said his treasure was not gold or silver." — c1, c2
  2. "'My treasure is a good name and a good life,' he said." — c2, k1
  3. "'Be honest and kind, and people will trust you,' he added." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2, k1 · 3→c2, c3

## s4 — The rabbi passes away
- 배경: bg-01
- 등장: rabbi eyes-closed [0.5, 0.4]; sons listen [0.3, 0.6]; sons listen [0.7, 0.6]
- 연출:
  - c1: pose rabbi speak
  - c2: pose rabbi eyes-closed
  - c3: react sons listen
  - c4: fx soft breath sound
- 문장 (Int1):
  1. "'Keep my words in your hearts,' the rabbi whispered." — c1
  2. "Then he closed his eyes and passed away in peace." — c2, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4

## s5 — The sons live by the words
- 배경: bg-02
- 등장: sons work [0.3, 0.6]; sons work [0.7, 0.6]
- 카메라: k1 pan right 0.4
- 연출:
  - c1: enter sons from left, pose work
  - c2: move sons to [0.5, 0.6], pose work
  - c3: pose sons remember
- 문장 (Int1):
  1. "The sons remembered every word and were honest each day." — c1, c3
  2. "They helped their neighbours and shared what they had." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c3 · 2→c2
- Int2 연결: 1→c1, c3 · 2→c2 · 3→c3

## s6 — The good name lives on
- 배경: bg-02
- 등장: sons idle [0.3, 0.6]; sons idle [0.7, 0.6]
- 연출:
  - c1: pose sons idle
  - c2: fx warm murmur sound
- 문장 (Int1):
  1. "People loved and trusted the two brothers." — c1, c2
  2. "'They are their father's true sons,' the people said with warm smiles." — c2
  3. "The rabbi's good name lived on for many long years." — c2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1, c2 · 2→c2
- Int2 연결: 1→c1, c2 · 2→c2 · 3→c2

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: tap, after s1 — 'Tap the rabbi to hear him whisper.' · 대상: rabbi · 반응: speak react
- i2: tap, after s2 — 'Tap the sons to see them ask.' · 대상: sons · 반응: ask react
- i3: predict, after s3 — 'Will the sons follow their father's advice?' · 선택지: Yes, No · 정답: Yes · 힌트: The rabbi said a good name is worth more than gold.
- i4: quiz, after s5 — 'What did the rabbi say was his treasure?' · 선택지: Gold, A good name and a good life, Land · 정답: A good name and a good life · 힌트: The rabbi smiled when he answered.
- i5: tap, after s6 — 'Tap the sons to see them remember.' · 대상: sons · 반응: remember react

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리
- 효과음: s4 부드러운 숨소리, s6 따뜻한 웅성임

## 일러스트 명세
- 배경 (2장): bg-01 quiet bedroom; bg-02 village street
- 인물 포즈: rabbi ill, speak, smile, eyes-closed; sons listen, ask, remember, work, idle
- 핵심 사물: 없음
- 총 파일 수: 11개 (상한 24개)
