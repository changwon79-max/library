# paul-and-silas-sing-in-prison — Paul and Silas Sing in Prison — 연출 가이드

*교훈: Sing and pray in trouble; God is near. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- paul — 외형: 검은 머리의 남자, 여행 옷차림 · 포즈: walk, pray, sing, smile
- silas — 외형: 갈색 머리의 남자, 여행 옷차림 · 포즈: idle, sing, smile
- girl — 외형: 긴 머리의 어린 소녀, 단순한 옷 · 포즈: sad, happy
- crowd — 외형: 거리의 사람들 · 포즈: angry
- jailer — 외형: 열쇠를 찬 남자, 간수 옷차림 · 포즈: idle, afraid, smile, wash
- prisoners — 외형: 감옥 안의 사람들 · 포즈: listen
- family — 외형: 간수의 가족 · 포즈: happy

## 사물 시트
- chains — 상태: fastened → fallen
- prison-door — 상태: closed → open

## s1 — Paul and Silas help a girl
- 배경: bg-01
- 등장: paul walk [0.35, 0.75]; silas idle [0.5, 0.75]; girl sad [0.65, 0.75]
- 카메라: k1 pan right 0.3
- 연출:
  - c1: enter paul from left, pose walk
  - c2: enter silas from left, pose idle
  - c3: pose girl happy
  - c4: enter crowd from right, pose angry
- 문장 (Int1):
  1. "Paul and Silas travelled to the city of Philippi." — c1, c2, k1
  2. "There they told many people about Jesus." — c1, c2
  3. "They helped a girl, but her owners were angry." — c3, c4
- Starter 연결: 1→c1, c2 · 2→c3
- Easy 연결: 1→c1, c2, k1 · 2→c3, c4
- Int2 연결: 1→c1, c2, k1 · 2→c3 · 3→c4

## s2 — Put in prison
- 배경: bg-02
- 등장: paul walk [0.4, 0.75]; silas idle [0.55, 0.75]; jailer idle [0.75, 0.75]; chains fastened [0.45, 0.85]; prison-door closed [0.15, 0.6]
- 카메라: k1 pan right 0.25 2400ms
- 연출:
  - c1: enter paul from right, pose walk
  - c2: enter silas from right, pose idle
  - c3: emphasise chains fastened
  - c4: emphasise prison-door closed
  - c5: react paul
- 문장 (Int1):
  1. "The city leaders had Paul and Silas beaten." — c1, c2
  2. "Then they put them in the inner prison." — c1, c2, c4, k1
  3. "Their feet were fastened in heavy wooden blocks." — c3, c5
- Starter 연결: 1→c1, c2, k1 · 2→c4, c5
- Easy 연결: 1→c1, c2, c4, k1 · 2→c3, c5
- Int2 연결: 1→c1, c2 · 2→c1, c2, c4, k1 · 3→c3, c5

## s3 — Singing at midnight
- 배경: bg-02
- 등장: paul pray [0.4, 0.75]; silas sing [0.55, 0.75]; prisoners listen [0.8, 0.75]
- 카메라: k1 zoom-in paul 1.0x → 1.2x 1500ms
- 연출:
  - c1: pose paul pray
  - c2: pose silas sing
  - c3: idle prisoners listen
  - c4: fx gentle singing in the dark
- 문장 (Int1):
  1. "At midnight, Paul and Silas were praying to God." — c1, k1
  2. "They sang songs of praise in the dark." — c2, c4
  3. "The other prisoners listened to them quietly." — c3, c4
- Starter 연결: 1→c1 · 2→c2, c4
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, c4 · 3→c3

## s4 — The earthquake
- 배경: bg-02
- 등장: paul pray [0.4, 0.75]; silas sing [0.55, 0.75]; chains fallen [0.45, 0.85]; prison-door open [0.15, 0.6]
- 카메라: k1 zoom-out prison-door 1.3x → 1.0x 2000ms
- 연출:
  - c1: fx gentle rumbling, walls shake softly
  - c2: pose prison-door open
  - c3: pose chains fallen
- 문장 (Int1):
  1. "Suddenly, a great earthquake shook the whole prison." — c1
  2. "All the doors flew open at once." — c2, k1
  3. "Everyone's chains fell off their hands and feet." — c3
- Starter 연결: 1→c1 · 2→c2, k1
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2, k1 · 3→c3

## s5 — The jailer wakes up
- 배경: bg-02
- 등장: jailer afraid [0.2, 0.75]; paul smile [0.5, 0.75]; silas smile [0.65, 0.75]; prison-door open [0.15, 0.6]
- 카메라: k1 focus jailer 1.2x 1200ms
- 연출:
  - c1: enter jailer from left, pose afraid
  - c2: pose paul smile
  - c3: pose silas smile
- 문장 (Int1):
  1. "The jailer woke up and saw the open doors." — c1, k1
  2. "He was afraid, but Paul called out to him." — c1, c2
  3. "'Do not hurt yourself. We are all here!'" — c2, c3
- Starter 연결: 1→c1, k1 · 2→c2, c3
- Easy 연결: 1→c1, k1 · 2→c2, c3
- Int2 연결: 1→c1, k1 · 2→c1, c2 · 3→c2

## s6 — The jailer believes
- 배경: bg-03
- 등장: jailer wash [0.35, 0.75]; paul smile [0.55, 0.75]; silas smile [0.7, 0.75]; family happy [0.85, 0.75]
- 카메라: k1 zoom-out jailer 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose jailer wash
  - c2: pose family happy
  - c3: fx water splashing gently, happy voices
- 문장 (Int1):
  1. "'What must I do to be saved?' the jailer asked." — c1
  2. "'Believe in Jesus,' Paul and Silas answered." — c2
  3. "That night, the jailer and his family were baptised." — c2, c3, k1
- Starter 연결: 1→c2 · 2→c2, c3
- Easy 연결: 1→c2 · 2→c2, c3, k1
- Int2 연결: 1→c1 · 2→c2 · 3→c1, c2, c3

## 인터랙션 (4개, 전부 건너뛰기 가능)
- i1: tap, after s3 — 'Tap Silas.' · 대상: silas · 반응: sing react
- i2: predict, after s3 — 'What will happen while they sing?' · 선택지: an earthquake opens the doors / they fall asleep · 정답: an earthquake opens the doors · 힌트: God is near them.
- i3: tap, after s4 — 'Tap the chains.' · 대상: chains · 반응: fallen react
- i4: quiz, after s6 — 'What did Paul and Silas do at midnight?' · 선택지: they sang and prayed / they ran away · 정답: they sang and prayed · 힌트: Think about the dark prison.

## 오디오
- 내레이션: 영국식 영어, 차분하고 따뜻한 목소리 (E 시리즈 목소리 확정 후)
- 효과음: s3 조용한 찬양 소리, s4 부드러운 땅 울림 소리

## 일러스트 명세
- 배경 (3장): bg-01 빌립보 거리, 빈 풍경; bg-02 돌벽 감옥 안, 빈 장소; bg-03 간수의 집, 빈 장소
- 인물 포즈: paul walk, pray, sing, smile; silas idle, sing, smile; girl sad, happy; crowd angry; jailer idle, afraid, smile, wash; prisoners listen; family happy
- 핵심 사물: chains fastened; chains fallen; prison-door closed; prison-door open
- 총 파일 수: 23개 (상한 24개)
