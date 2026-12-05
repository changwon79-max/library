# mosquito-and-ear — The Mosquito and the Ear — 연출 가이드

*교훈: Do not give up, even when others laugh at you. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- mosquito — 외형: 작은 모기 · 포즈: idle, fly, curious, brave, buzz, sad
- ear — 외형: 큰 귀 · 포즈: idle, laugh, listen

## 사물 시트
- 없음

## s1 — Mosquito notices ear
- 배경: bg-01
- 등장: mosquito idle [0.3, 0.6]; ear idle [0.7, 0.5]
- 카메라: k1 zoom-in mosquito 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter mosquito from left, pose idle
  - c2: pose mosquito curious
  - c3: move mosquito to [0.4, 0.5], pose fly
- 문장 (Int1):
  1. "A tiny mosquito sees a large ear." — c1
  2. "The mosquito feels curious about the ear." — c2
  3. "He watches the ear quietly from a green leaf." — c3, k1
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3 · 4→c3, k1

## s2 — Mosquito proposes marriage
- 배경: bg-01
- 등장: mosquito fly [0.4, 0.5]; ear idle [0.7, 0.5]
- 카메라: k1 focus mosquito 1.2x 1200ms
- 연출:
  - c1: move mosquito to [0.6, 0.5], pose fly
  - c2: pose mosquito brave
  - c3: pose ear idle
- 문장 (Int1):
  1. "One sunny day, the brave little mosquito flew to her." — c1, k1
  2. "'Ear, you are so lovely,' he said." — c2
  3. "'Will you marry me?'" — c2
- Starter 연결: 1→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1, k1 · 2→c2 · 3→c2

## s3 — Ear laughs at mosquito
- 배경: bg-01
- 등장: mosquito sad [0.5, 0.5]; ear laugh [0.7, 0.5]
- 카메라: k1 zoom-in ear 1.0x → 1.4x 1500ms
- 연출:
  - c1: pose ear laugh
  - c2: pose mosquito sad
  - c3: fx loud laugh sound
- 문장 (Int1):
  1. "The ear laughs at the mosquito." — c1, k1
  2. "The laugh sounds loud and unkind." — c1, c3
  3. "The mosquito feels sad but stays very brave." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c1, c3 · 3→c2 · 4→c2

## s4 — Mosquito refuses to quit
- 배경: bg-01
- 등장: mosquito brave [0.5, 0.5]; ear idle [0.7, 0.5]
- 연출:
  - c1: pose mosquito brave
  - c2: move mosquito to [0.6, 0.5], pose fly
  - c3: fx soft wing sound
- 문장 (Int1):
  1. "The mosquito stays alive and proud." — c1
  2. "He will not give up now." — c1
  3. "He flies around the ear each bright day." — c2, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c1 · 3→c2, c3

## s5 — Mosquito buzzes past ear
- 배경: bg-01
- 등장: mosquito buzz [0.5, 0.5]; ear listen [0.7, 0.5]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: move mosquito to [0.65, 0.5], pose buzz
  - c2: pose ear listen
  - c3: fx soft buzz sound
- 문장 (Int1):
  1. "The mosquito buzzes past the ear." — c1, k1
  2. "A soft buzz fills the air." — c1, c3
  3. "The gentle buzz reminds the ear of him." — c2
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c1, c3
- Int2 연결: 1→c1, k1 · 2→c1, c3 · 3→c2 · 4→c2

## s6 — Buzz tells everyone
- 배경: bg-02
- 등장: mosquito buzz [0.5, 0.5]; ear listen [0.7, 0.5]
- 카메라: k1 zoom-out mosquito 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose mosquito buzz
  - c2: pose ear listen
  - c3: fx night cricket sound
- 문장 (Int1):
  1. "The little buzz told everyone that the mosquito was still alive." — c1
  2. "The ear begins to listen to his buzz." — c2, k1
  3. "Even today, he buzzes near your ear at night." — c1, c3
- Starter 연결: 1→c1
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c1, c3

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s3 — 'Will the mosquito give up after being laughed at?' · 선택지: Yes, No · 정답: No · 힌트: He stays brave and proud.
- i2: tap, after s2 — 'Tap the mosquito to hear his brave words.' · 대상: mosquito · 반응: brave react
- i3: tap, after s5 — 'Tap the ear to see her listen.' · 대상: ear · 반응: listen react
- i4: quiz, after s6 — 'What does the mosquito do every night?' · 선택지: Buzz near your ear, Sleep on a leaf, Fly away · 정답: Buzz near your ear · 힌트: The last sentence tells you.

## 오디오
- 내레이션: 영국식 영어, 부드럽고 따뜻한 목소리
- 효과음: s3 큰 웃음 소리, s5 부드러운 윙윙 소리, s6 밤 귀뚜라미 소리

## 일러스트 명세
- 배경 (2장): bg-01 garden leaf; bg-02 garden at night
- 인물 포즈: mosquito idle, fly, curious, brave, buzz, sad; ear idle, laugh, listen
- 핵심 사물: 없음
- 총 파일 수: 11개 (상한 24개)
