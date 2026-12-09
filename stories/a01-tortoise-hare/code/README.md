# 코드 (Code)

이 이야기의 코드 산출물이 들어가는 폴더.

- `data.json` — 스토리 데이터 (생산 가이드 8절 JSON 구조: 장면, 연출 cue, 수준별 문장, 인터랙션)
- 구현 메모 — 리더 연출·인터랙션 구현 시 이 이야기에만 해당되는 특이사항

공용 리더/플레이어 코드는 코드 단계에서 위치를 정함. 기존 데이터·오디오를 덮어쓰지 않음. 배포는 Won 승인 후.

## 구현 메모 (A01, 2026-12-09)

- `data.json` — `python3 stories/reader/tools/convert.py stories/a01-tortoise-hare --size hare=0.36 --size tortoise=0.26 --size crowd=0.16`
- 장면 6, 배경 3장 재사용 (s1·s6 bg-01, s2·s4·s5 bg-02, s3 bg-03), 이미지 12장 전부 사용.
- 인터랙션 3개 (i2 tap after s2, i1 predict after s3, i3 tap after s6). 첫 장면 뒤 없음, 장면당 1개.
- guide가 열어 둔 부분:
  - s1 Int2 연결(1→c1 · 2→c3 · 3→c1)에 거북이 등장 c2가 없음 → Int2에서는 거북이를 s1 시작부터 보여 줌.
  - s5 카메라 `zoom-out tortoise 1.3x → 1.0x` → 장면은 전체 구도로 시작, k1 때 1.3배로 다가갔다가 1.0배로 물러남.
  - s2 `pan right 0.3` → 배경(3:2)이 4:3 화면보다 넓은 만큼만 이동 (1.0배라 이동 폭이 작음).
  - s5에서 hare가 [0.8, 0.7]로 이동해 tortoise [0.8, 0.75]와 겹침 — guide 좌표 그대로.
  - fx(코 고는 소리, 환호 소리)는 오디오 파일이 없어 이름만 작은 표시로 보여 줌.
- 검수: 4수준(Starter 12, Easy 12, Int1 18, Int2 17문장) 끝까지 읽힘, 문장 원고와 글자 단위 일치, 교훈 표시, 인터랙션 건너뛰기·정답·오답 피드백 확인, 수준 전환·단어 탭·인물 탭·글자 크기·움직임 줄이기·오프라인 확인, 콘솔 오류 0.

## 모션·배치 수정 (2026-12-10)

- 배치를 실제 배경과 대조해 다시 맞춤 (data.json의 cast 좌표, move 목표 좌표, 인물 크기·보는 방향만; 문장·교훈·인터랙션·cue 연결은 그대로, guide 원문은 각 cue의 `source`에 남아 있음).
  - 크기(배경 높이 비율): hare 0.30, tortoise 0.20, crowd 0.14 — 거북이는 어느 포즈에서도 토끼보다 작음.
  - s1 hare [0.36,0.8] · tortoise [0.64,0.84] / s2 hare [0.34,0.86]→[0.66,0.66], tortoise [0.16,0.92]→[0.42,0.9] (트랙 위)
  - s3 자는 hare [0.72,0.86] (나무 아래 땅) / s4 tortoise [0.22,0.92]→[0.45,0.85] (트랙), 자는 hare [0.19,0.7] (트랙 옆 풀밭), crowd [0.74,0.44] (뒤쪽)
  - s5 hare [0.64,0.64]→[0.5,0.88], tortoise win [0.3,0.9] (결승선), crowd [0.76,0.44] / s6 tortoise [0.52,0.84], hare [0.32,0.8] (거북이 쪽을 봄), crowd [0.7,0.58]
- 보는 방향: hare idle·boast·sleep = left, run = right / tortoise idle·walk = left (startled, win, crowd는 정면).
- 카메라 cue는 guide 연결대로만 나옴: s1 줌인 = Int1 3문장, s2 팬 = Easy·Int1·Int2 1문장, s5 줌아웃 = Int1·Int2 3문장. **Starter에는 guide에 카메라 연결이 없음.**
- 자는 토끼는 '높이 고정' 규칙 때문에 서 있는 토끼와 높이가 같아서 가로로 큼 (서 있을 때보다 커 보일 수 있음).
