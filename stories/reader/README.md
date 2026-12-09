# 이야기책 리더 (Story Reader)

`stories/reader/` — 이야기 읽는 화면. 기존 도서관 앱(index.html, app.js, data.js, styles.css, sw.js, manifest.json)과 분리되어 있고, 그 파일들은 건드리지 않음.

## 여는 법

- 서버 없이: `stories/reader/index.html`을 브라우저로 열면 됨 (file://).
- 웹으로: `/stories/reader/` 주소. 한 번 열면 `sw.js`가 리더·이야기 이미지를 저장해서 오프라인에서도 열림.

## 이야기 추가하는 법 (19편 하드코딩 없음)

1. 변환: `python3 stories/reader/tools/convert.py stories/<id> --size <인물>=<크기> ...`
   - `manuscript.json`(문장·교훈·목표 단어) + `guide.md`(장면·cue·카메라·인터랙션) → `stories/<id>/code/data.json`
   - 문장은 manuscript.json에서 글자 그대로 가져옴. guide의 Int1 문장과 원고가 다르면 실패함.
   - design/에 없는 이미지 파일명, 없는 포즈, 연결 안 된 cue, 수준별 문장 수와 연결 수 불일치가 있으면 data.json을 쓰지 않고 실패함.
   - `NOTE`로 나오는 줄은 가이드가 열어 둔 부분(예: 어떤 수준에서 등장 cue가 연결 안 됨). 지어내지 않고 리더 규칙으로 처리함 → 그 편 `code/README.md`에 적어 둠.
   - `--size`는 화면 배치 값(인물 상자 한 변 = 배경 높이의 비율). 이야기 내용이 아님. 없으면 0.3.
2. 묶기: `python3 stories/reader/tools/build.py` → `stories-bundle.js` 다시 만듦. `code/data.json`이 있는 편은 모두 목록에 나옴.

## data.json (가이드 §8)

- `id, title, moral, interactionLevel, targetWords(수준별), actors, scenes, interactions`
- `actors.<id>`: `name`, `kind`(character/prop), `size`, `poses`(포즈 → design/ 파일명)
- `scenes[]`: `background`, `alt`(원고의 background 설명), `camera`(시작 구도), `cast`(guide 등장: 인물·포즈·좌표 0~1), `cues`(장면 안에서 한 번만 정의, c* = 연출, k* = 카메라), `sentences.<level>[]` = `{text, cues, audio}`
- 장면·cue·인터랙션 ID는 4수준이 공유. 각 cue에는 guide 원문(`source`)을 같이 남겨 둠.

## 리더 동작 규칙

- 무대 4:3, 레이어: 배경 → 뒤쪽 소품 → 인물 → 앞쪽 소품. 좌표는 배경 기준 0~1, 발 위치(아래 가운데) 기준.
- cue 길이: enter 0.9초, exit 0.9, move 1.2, pose 0.3, react 0.6, emphasise 0.5, idle 1.5, fx 1.5.
- 이미 그 상태인 cue(같은 위치로 move, 이미 등장한 인물 enter 등)는 작은 확대 반응(0.4초)으로 보여 줌.
- 카메라: 최대 1.5배, 장면 시작은 전체 구도. `zoom-out 1.3x → 1.0x`는 먼저 1.3배로 다가갔다가 1.0배로 물러남. 카메라가 움직이는 동안 인터랙션 입력은 막힘.
- 어떤 수준에서 인물의 enter cue가 문장에 연결되지 않았으면, 그 수준에서는 그 인물을 장면 시작부터 보여 줌 (guide 등장 목록에 있으므로).
- fx(효과음)는 오디오가 없으므로 guide에 적힌 이름을 작은 표시로 보여 줌. 소리를 만들지 않음.
- 문장 진행: 다음 버튼, 글 칸 탭, → 키. 단어 탭은 단어 하이라이트만 (진행 안 함). 뜻풀이는 원고에 없어서 표시하지 않음. 목표 단어는 굵게+밑줄.
- 그림 속 인물 탭: 이름 표시 + react.
- 인터랙션: guide에 있는 것만. 장면 끝에서 나옴. 모두 Skip 가능. 칭찬 위주(Well done! / Try again! + 힌트 / 두 번 틀리면 Nearly there! + 답 보여 주고 진행). 점수·순위·시간제한·실패 화면 없음.
- L3 `choose-path`(합류 `rejoinAt`), L4 `choose-ending`(결말 장면 → 교훈 → '다시 해 보기')도 리더가 지원함. 현재 가이드 19편은 모두 Interaction Level 2라서 아직 쓰이지 않음 (변환기는 이 두 유형이 가이드에 나오면 실패하도록 해 둠 → 그때 형식 보고 추가).
- 마지막 장면 뒤에 교훈 한 문장.
- 전체화면: 목록에서 책을 고르면 전체화면으로 열림. 상단 메뉴 오른쪽 끝 버튼 = 전체화면 ↔ 일반화면. 도서관 앱에서는 앱이 리더를 화면 전체 프레임으로 띄우고 '읽기'를 누르는 순간 전체화면을 켬 (`#…&from=app`, 뒤로 가기 = 앱으로). 전체화면을 지원하지 않는 브라우저(아이폰 사파리 등)에서는 창 전체를 채움.
- guide `등장`에 좌표가 없는데 연출이나 탭 인터랙션에 나오는 사물(예: A05 그물, A18 접시)은 좌표를 지어내지 않고 무대 왼쪽 아래 작은 그림 칸에 보여 줌.
- 탭 인터랙션의 반응 포즈가 대상이 아니라 문장에 나오는 다른 인물의 것이면(예: A03 'Tap the grain to see the grasshopper eat') 그 인물이 반응함. 탭 대상은 인터랙션 동안 맨 앞으로 올라옴.
- 접근성: 버튼 최소 48px, 글자 크기 A−/A+, Less motion(이동 즉시 전환, 카메라 고정, 깜빡임 없음; 기기의 '동작 줄이기' 설정이면 처음부터 켜짐), Sound 켜기/끄기, 모든 그림 alt text.
- 오디오(가이드 §6): 문장별 자리 `stories/<id>/audio/<storyid>_<level>_sNN.mp3` (NN = 그 수준에서 이야기 처음부터 센 문장 번호). `build.py`가 실제 있는 파일만 목록에 넣고, 리더는 있는 파일만 재생. 없으면 글만.
