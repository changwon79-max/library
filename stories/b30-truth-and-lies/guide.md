# truth-and-lies — Truth and Lies — 연출 가이드

*교훈: Truth is stronger than lies. · Interaction Level: 2 · 장면 5개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- truth — 외형: 진실을 의인화한 여성, 처음에는 고운 옷을 입음 · 포즈: idle, walk, swim, look-down, stand-tall, speak
- lies — 외형: 거짓말을 의인화한 남성, 처음에는 누더기 옷을 입음 · 포즈: idle, walk, swim, smile-sly, laugh, speak
- townspeople — 외형: 마을 광장에 모인 군중 · 포즈: welcome, chase, cheer

## 사물 시트
- fine-clothes — 상태: on-truth → on-lies
- ragged-clothes — 상태: on-lies → on-ground → offered

## s1 — The meeting
- 배경: bg-01
- 등장: truth idle [0.3, 0.7]; lies idle [0.7, 0.7]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter truth from left, pose idle
  - c2: enter lies from right, pose idle
  - c3: emphasise fine-clothes on-truth
  - c4: emphasise ragged-clothes on-lies
  - c5: pose truth speak
- 문장 (Int1):
  1. "One sunny day, Truth met Lies on a long road." — c1, c2, k1
  2. "Truth wore fine clothes, but Lies wore ragged ones." — c3, c4
  3. "'Let us travel together,' said Truth with a smile." — c5
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3, c4 · 3→c5 · 4→c5

## s2 — The river swap
- 배경: bg-02
- 등장: truth swim [0.3, 0.5]; lies swim [0.6, 0.5]; fine-clothes on-lies [0.6, 0.4]
- 카메라: k1 zoom-in fine-clothes 1.0x → 1.3x 1500ms
- 연출:
  - c1: move truth to [0.3, 0.5], pose swim
  - c2: move lies to [0.6, 0.5], pose swim
  - c3: pose lies smile-sly
  - c4: pose fine-clothes on-lies
  - c5: pose truth look-down
  - c6: pose truth speak
- 문장 (Int1):
  1. "Soon they came to a river and swam to get clean." — c1, c2
  2. "While Truth swam, Lies put on the fine clothes." — c3, c4, k1
  3. "'Those are mine!' cried Truth." — c5, c6
- Starter 연결: 1→c1 · 2→c3, c4
- Easy 연결: 1→c1, c2 · 2→c3, c4
- Int2 연결: 1→c1, c2 · 2→c3, c4, k1 · 3→c5, c6

## s3 — The town deception
- 배경: bg-03
- 등장: lies walk [0.5, 0.5]; truth walk [0.3, 0.7]; townspeople welcome [0.5, 0.3]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move lies to [0.5, 0.5], pose walk
  - c2: move truth to [0.3, 0.7], pose walk
  - c3: react townspeople welcome
  - c4: pose townspeople chase
  - c5: react truth look-down
- 문장 (Int1):
  1. "Lies walked into the town wearing the fine clothes." — c1, k1
  2. "'Welcome, Truth!' the people said happily." — c3
  3. "They chased poor ragged Truth out of the town." — c4, c5
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1, k1 · 2→c3 · 3→c4
- Int2 연결: 1→c1, k1 · 2→c3 · 3→c4, c5 · 4→c4, c5

## s4 — Truth's choice
- 배경: bg-01
- 등장: truth idle [0.3, 0.7]; lies idle [0.7, 0.7]; ragged-clothes on-ground [0.7, 0.8]
- 연출:
  - c1: pose ragged-clothes on-ground
  - c2: pose truth speak
  - c3: pose truth stand-tall
  - c4: move truth to [0.5, 0.7], pose walk
- 문장 (Int1):
  1. "Later, Lies left his torn clothes on the ground." — c1
  2. "'I will not wear lies,' said Truth." — c2, c3
  3. "Truth walked on with no clothes at all." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1 · 2→c2, c3 · 3→c4

## s5 — Truth prevails
- 배경: bg-01
- 등장: truth walk [0.5, 0.7]; townspeople welcome [0.5, 0.3]
- 카메라: k1 zoom-out truth 1.3x → 1.0x 2000ms
- 연출:
  - c1: move truth to [0.5, 0.7], pose walk
  - c2: pose truth speak
  - c3: react townspeople welcome
- 문장 (Int1):
  1. "Naked Truth still walked and spoke true words everywhere." — c1
  2. "'I am Truth,' she said, 'and I never tell lies.'" — c2
  3. "Truth was strong, so people listened at last." — c1, c3, k1
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2 · 3→c3
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c3, k1 · 4→c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will Truth get her fine clothes back?' · 선택지: Yes, No · 정답: No · 힌트: Lies runs away wearing the fine clothes.
- i2: tap, after s3 — 'Tap the townspeople to see them welcome Lies.' · 대상: townspeople · 반응: welcome react
- i3: tap, after s4 — 'Tap Truth to see her stand brave.' · 대상: truth · 반응: stand-tall react
- i4: quiz, after s5 — 'What did Truth choose instead of wearing Lies' ragged clothes?' · 선택지: Fine clothes, Ragged clothes, No clothes · 정답: No clothes · 힌트: She walked on with no clothes at all.

## 오디오
- 내레이션: 영국식 영어, 맑고 차분한 목소리
- 효과음: s2 물소리, s3 군중 웅성임, s5 부드러운 바람 소리

## 일러스트 명세
- 배경 (3장): bg-01 dusty road; bg-02 cool river; bg-03 town square
- 인물 포즈: truth idle, walk, swim, look-down, stand-tall, speak; lies idle, walk, swim, smile-sly, laugh, speak; townspeople welcome, chase, cheer
- 핵심 사물: fine-clothes on-truth; fine-clothes on-lies; ragged-clothes on-lies; ragged-clothes on-ground; ragged-clothes offered
- 총 파일 수: 23개 (상한 24개)
