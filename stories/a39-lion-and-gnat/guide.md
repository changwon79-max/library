# lion-and-gnat — The Lion and the Gnat — 연출 가이드

*교훈: Even the smallest can defeat the greatest. · Interaction Level: 2 · 장면 6개 · 기준: manuscript.json (Int1 문장)*

## 캐릭터 시트
- lion — 외형: golden mane, mighty lion · 포즈: sleep, idle, laugh, roar, swipe, hurt, wake
- gnat — 외형: tiny insect, small gnat · 포즈: fly, buzz, sting, dodge, hover, boast, struggle, caught
- spider — 외형: little spider · 포즈: idle, catch

## 사물 시트
- spider-web — 상태: intact → caught

## s1 — The lion sleeps
- 배경: bg-01
- 등장: lion sleep [0.5, 0.6]
- 카메라: k1 zoom-in lion 1.0x → 1.3x 1500ms
- 연출:
  - c1: enter lion from fade, pose sleep
  - c2: idle lion sleep
  - c3: emphasise lion sleep
- 문장 (Int1):
  1. "A big lion slept under a tall tree." — c1, k1
  2. "The sun warmed his golden fur." — c2
  3. "He dreamed of hunting on the savannah." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s2 — The gnat challenges
- 배경: bg-01
- 등장: lion wake [0.5, 0.6]; gnat fly [0.3, 0.4]
- 카메라: k1 focus gnat 1.2x 1200ms
- 연출:
  - c1: enter gnat from right, pose fly
  - c2: pose gnat boast
  - c3: pose lion wake
  - c4: pose lion laugh
- 문장 (Int1):
  1. "'I am not afraid of you,' said the little gnat." — c1, k1
  2. "The lion woke up and gave a big laugh." — c2
  3. "'You are so small,' he laughed, 'you cannot hurt me.'" — c3, c4
- Starter 연결: 1→c1 · 2→c3
- Easy 연결: 1→c1 · 2→c3, c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s3 — The gnat attacks
- 배경: bg-01
- 등장: lion roar [0.5, 0.6]; gnat buzz [0.5, 0.3]
- 카메라: k1 zoom-in lion 1.0x → 1.4x 1500ms
- 연출:
  - c1: move gnat to [0.5, 0.3], pose buzz
  - c2: pose gnat sting
  - c3: pose lion roar
  - c4: pose lion wake
- 문장 (Int1):
  1. "The gnat buzzed round the lion's ears." — c1
  2. "Then he gave the lion's nose a sharp sting." — c2, k1
  3. "The lion roared and jumped up from his nap." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4, k1

## s4 — The lion fails
- 배경: bg-01
- 등장: lion swipe [0.5, 0.6]; gnat hover [0.4, 0.4]; lion hurt [0.5, 0.6]
- 카메라: k1 pan right 0.2
- 연출:
  - c1: pose lion roar
  - c2: move lion to [0.6, 0.6], pose swipe
  - c3: pose lion hurt
  - c4: emphasise lion hurt
  - c5: pose gnat hover
  - c6: pose gnat boast
- 문장 (Int1):
  1. "The lion roared loudly and swiped at the gnat." — c1, c2, k1
  2. "His huge paw missed the tiny insect." — c2, c3
  3. "He pawed at his own face and hurt himself." — c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1 · 2→c2 · 3→c3, c4 · 4→c5, c6

## s5 — The gnat boasts
- 배경: bg-02
- 등장: gnat boast [0.5, 0.5]
- 카메라: k1 zoom-out gnat 1.3x → 1.0x 2000ms
- 연출:
  - c1: pose gnat boast
  - c2: move gnat to [0.8, 0.3], pose fly
  - c3: emphasise gnat boast
- 문장 (Int1):
  1. "The proud gnat flew away into the sunny sky." — c1, k1
  2. "'I beat the great lion!' he said to himself." — c2
  3. "He felt like the strongest animal on the savannah." — c3
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2
- Int2 연결: 1→c1 · 2→c2 · 3→c3, k1

## s6 — The gnat caught
- 배경: bg-03
- 등장: gnat fly [0.5, 0.5]; gnat caught [0.5, 0.5]; spider catch [0.5, 0.4]; spider-web caught [0.5, 0.5]
- 카메라: k1 zoom-in gnat 1.0x → 1.4x 1500ms
- 연출:
  - c1: move gnat to [0.5, 0.5], pose fly
  - c2: move gnat to [0.5, 0.5], pose caught
  - c3: pose gnat struggle
  - c4: enter spider from top, pose catch
  - c5: emphasise spider-web caught
- 문장 (Int1):
  1. "But the happy gnat flew into a spider's web." — c1
  2. "He pulled and pulled, but he could not get free." — c2, c5, k1
  3. "The little spider came out, and the gnat was caught." — c3, c4
- Starter 연결: 1→c1 · 2→c2
- Easy 연결: 1→c1 · 2→c2, c3 · 3→c4
- Int2 연결: 1→c1 · 2→c2, c5 · 3→c3, c4

## 인터랙션 (3–6개, 전부 건너뛰기 가능)
- i1: predict, after s2 — 'Will the tiny gnat defeat the mighty lion?' · 선택지: Yes, No · 정답: Yes · 힌트: The gnat is bold and the lion is sleeping.
- i2: tap, after s3 — 'Tap the lion to hear him roar.' · 대상: lion · 반응: roar react
- i3: tap, after s4 — 'Tap the gnat to see him hover.' · 대상: gnat · 반응: hover react
- i4: quiz, after s5 — 'What did the gnat say after he flew away?' · 선택지: 'I am tired', 'I beat the great lion!', 'I am sorry' · 정답: 'I beat the great lion!' · 힌트: The gnat was very proud.
- i5: tap, after s6 — 'Tap the spider web to see the gnat caught.' · 대상: spider-web · 반응: caught react

## 오디오
- 내레이션: 영국식 영어, deep warm voice for lion, high buzzing for gnat
- 효과음: s1 gentle savannah breeze, s3 sharp sting sound, s4 thunderous roar, s6 sticky web sound

## 일러스트 명세
- 배경 (3장): bg-01 savannah with acacia tree; bg-02 open savannah sky; bg-03 spider web in savannah grass
- 인물 포즈: lion sleep, idle, laugh, roar, swipe, hurt, wake; gnat fly, buzz, sting, dodge, hover, boast, struggle, caught; spider idle, catch
- 핵심 사물: spider-web intact; spider-web caught
- 총 파일 수: 22개 (상한 24개)
