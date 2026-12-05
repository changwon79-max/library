# three-daughters-and-their-father — The Three Daughters and Their Father — 연출 가이드

*교훈: Love is shown by deeds, not by fine words. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- father — 외형: 나이 든 아버지 · 포즈: idle, listen, frown, angry
- three daughters — 외형: 세 딸 · 포즈: idle, declare, smile-confident, whisper, hope, whisper-humble, lower-eyes

## 사물 시트
- 없음

## s1 — The question
- 배경: bg-01
- 등장: father idle [0.5, 0.7]; three daughters idle [0.3, 0.7]; three daughters idle [0.5, 0.7]; three daughters idle [0.7, 0.7]
- 카메라: k1 zoom-in father 1.0x → 1.2x 1500ms
- 연출:
  - c1: enter father from left, pose idle
  - c2: enter three daughters from right, pose idle
  - c3: pose father listen
- 문장 (Int1):
  1. "The father asked his three daughters how much they loved him." — c1, c2
  2. "Each daughter answered with a different comparison." — c2, c3
  3. "He listened carefully to every reply." — c3, k1
- Starter 연결: 1→c1, c2
- Easy 연결: 1→c1, c2 · 2→c3
- Int2 연결: 1→c1, c2 · 2→c3 · 3→c2, c3

## s2 — Gold comparison
- 배경: bg-01
- 등장: father listen [0.5, 0.7]; three daughters declare [0.3, 0.7]; three daughters idle [0.5, 0.7]; three daughters idle [0.7, 0.7]
- 카메라: k1 zoom-in three daughters 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose three daughters declare
  - c2: pose three daughters smile-confident
  - c3: react father listen
  - c4: emphasise three daughters smile-confident
- 문장 (Int1):
  1. "The eldest said her love was like bright gold." — c1, k1
  2. "She smiled and waited for praise." — c2, c3
  3. "Gold glittered in the morning sun." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s3 — Jewel comparison
- 배경: bg-01
- 등장: father listen [0.5, 0.7]; three daughters idle [0.3, 0.7]; three daughters whisper [0.5, 0.7]; three daughters idle [0.7, 0.7]
- 카메라: k1 zoom-in three daughters 1.0x → 1.3x 1500ms
- 연출:
  - c1: pose three daughters whisper
  - c2: pose three daughters hope
  - c3: react father listen
  - c4: emphasise three daughters hope
- 문장 (Int1):
  1. "The middle daughter claimed her love shone like precious jewels." — c1, k1
  2. "She hoped her father would be pleased." — c2, c3
  3. "Jewels sparkled on the velvet cushion." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2, c3 · 3→c4

## s4 — The salt answer
- 배경: bg-01
- 등장: father listen [0.5, 0.7]; three daughters whisper-humble [0.5, 0.6]; three daughters idle [0.3, 0.6]; three daughters idle [0.7, 0.6]
- 카메라: k1 focus three daughters 1.2x 1200ms
- 연출:
  - c1: pose three daughters whisper-humble
  - c2: pose father frown
  - c3: emphasise three daughters whisper-humble
- 문장 (Int1):
  1. "The youngest whispered that her love was simple like salt." — c1, k1
  2. "Her father frowned at the humble answer." — c2
  3. "Salt preserves food for many days." — c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3

## s5 — The daughter sent away
- 배경: bg-01
- 등장: father angry [0.4, 0.7]; three daughters whisper-humble [0.6, 0.7]; three daughters idle [0.3, 0.6]; three daughters idle [0.7, 0.6]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: pose father angry
  - c2: move three daughters to [0.8, 0.7], pose whisper-humble
  - c3: exit three daughters to right
  - c4: fx silence echo
- 문장 (Int1):
  1. "The angry father sent the youngest daughter away from home." — c1
  2. "She left with a heavy heart." — c2, c3, k1
  3. "The house felt empty without her." — c4
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, c3, k1 · 3→c4

## s6 — The feast without salt
- 배경: bg-02
- 등장: father listen [0.4, 0.7]; three daughters idle [0.6, 0.7]
- 카메라: k1 zoom-in father 1.0x → 1.3x 1500ms; k2 focus three daughters 1.2x 1200ms
- 연출:
  - c1: pose father listen
  - c2: pose father frown
  - c3: enter three daughters from right, pose idle
  - c4: pose three daughters idle
  - c5: pose father listen
  - c6: fx gentle realisation
- 문장 (Int1):
  1. "One day the father came to a feast in her new home." — c1
  2. "Every dish had no salt, and the food tasted flat and dull." — c2
  3. "He saw his daughter smile and knew her love was true and strong." — c3, c4, k2
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, c5 · 4→c5, c6

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'What will the father do when he hears the youngest daughter's answer?' · 선택지: Praise her, Send her away, Ignore her · 정답: Send her away · 힌트: He frowned at her humble answer.
- i2: tap, after s4 — 'Tap the father to see his reaction.' · 대상: father · 반응: frown react
- i3: tap, after s5 — 'Tap the youngest daughter as she leaves.' · 대상: three daughters · 반응: whisper-humble react
- i4: quiz, after s6 — 'What did the youngest daughter say her love was like?' · 선택지: Gold, Jewels, Salt · 정답: Salt · 힌트: She said it preserves life.
- i5: tap, after s6 — 'Tap the father to see him understand.' · 대상: father · 반응: listen react

## 오디오
- 내레이션: 영국식 영어, 따뜻하고 느린 목소리
- 효과음: s5 떠나는 발소리, s6 깨달음 종소리

## 일러스트 명세
- 배경 (2장): bg-01 father's home; bg-02 daughter's feast hall
- 인물 포즈: father idle, listen, frown, angry; three daughters idle, declare, smile-confident, whisper, hope, whisper-humble, lower-eyes
- 핵심 사물: 없음
- 총 파일 수: 13개 (상한 24개)
