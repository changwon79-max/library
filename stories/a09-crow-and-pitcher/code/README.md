# 코드 (Code)

이 이야기의 코드 산출물이 들어가는 폴더.

- `data.json` — 스토리 데이터 (생산 가이드 8절 JSON 구조: 장면, 연출 cue, 수준별 문장, 인터랙션)
- 구현 메모 — 리더 연출·인터랙션 구현 시 이 이야기에만 해당되는 특이사항

공용 리더/플레이어 코드는 코드 단계에서 위치를 정함. 기존 데이터·오디오를 덮어쓰지 않음. 배포는 Won 승인 후.

## 구현 메모 (A09, 2026-12-10)

- 크기: crow 0.22, pitcher 0.30, water-level 0.14, pebble 0.10. 보는 방향: crow idle·thirsty·think·pick·drop·drink·hopeful=right.
- guide 등장에 pitcher·water-level 좌표가 없어서 구석 그림 칸에 보여 줌 (좌표를 지어내지 않음). 까마귀 위치는 guide 좌표가 땅과 맞아 그대로.
- guide 그대로 둔 부분: i2(탭)·i3(predict)이 모두 s2 뒤에 있어 순서대로 나옴. i2 대상 pitcher가 s2 등장에 없어서 구석 그림 칸으로 보여 줌.
