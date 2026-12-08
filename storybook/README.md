# 스토리북 플레이어 (초안 v0.1.0)

`stories/<id>/code/data.json`을 읽어 그림책을 재생합니다. 설치 없이 정적 서버에서 열면 됩니다.

- 열기: `storybook/` (책장) → 책 선택 → `storybook/#/<폴더명>`
- 수준: Starter / Easy / Middle 1 / Middle 2 (책장 또는 읽는 중 `Aa`)
- 장면: 배경 + 투명 캐릭터 레이어, cue(enter/exit/move/pose/emphasise/react/fx)와 카메라(pan/zoom/focus) 재생
- 질문: predict / quiz / tap — 점수·벌점 없음, 언제든 건너뛰기
- 소리: 브라우저 읽어주기(en-GB) — 헤더 `Read to me`. 녹음 오디오는 아직 없음
- Calm: 움직임 줄이기 (OS의 "동작 줄이기" 설정도 따름)
- 진행: 브라우저에 `amen-storybook-v1`로 저장 (이어 읽기, 읽은 책 표시)

## 데이터 만들기

```
python3 tools/build-storybook.py          # 디자인 이미지가 있는 모든 이야기를 변환 + storybook/books.json
python3 tools/build-storybook.py a01      # 폴더 이름이 a01로 시작하는 것만
```

가이드(`guide.md`)가 문법에 맞지 않으면 이야기별 오류로 알려 줍니다.

## 위치·크기 조정 (`stories/<폴더>/code/layout.json`)

가이드에 없는 사물, 또는 크기가 어색한 캐릭터를 맞출 때 사용합니다. 모두 선택 사항입니다.

```json
{
  "scale":  { "hare": 0.62, "s3:hare": 0.5 },
  "at":     { "s4:grain": [0.7, 0.8], "s3:dog": [0.5, 0.52] },
  "anchor": { "wind": "center" }
}
```

- `scale`: 원본 픽셀 × 값 (1280px 폭 기준). 기본: 캐릭터 0.55, 사물 0.35
- `at`: `[가로, 세로]` 0~1, 발끝 중앙 기준. 가이드의 위치보다 우선
- 키는 `행동자` 또는 `장면:행동자`

## 아직 남은 것

- 오프라인(서비스 워커) 캐시, 녹음 오디오 연결
- A09 물높이/조약돌, A03 곡식 등 사물 위치 다듬기
- A11 이후는 디자인 이미지가 생기면 같은 방법으로 변환
