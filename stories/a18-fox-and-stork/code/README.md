# 코드 (Code)

이 이야기의 코드 산출물이 들어가는 폴더.

- `data.json` — 스토리 데이터 (생산 가이드 8절 JSON 구조: 장면, 연출 cue, 수준별 문장, 인터랙션)
- 구현 메모 — 리더 연출·인터랙션 구현 시 이 이야기에만 해당되는 특이사항

공용 리더/플레이어 코드는 코드 단계에서 위치를 정함. 기존 데이터·오디오를 덮어쓰지 않음. 배포는 Won 승인 후.

## 구현 메모 (A18, 2026-12-10)

- 크기: fox 0.28, stork 0.34 (plate·jar·soup·fish는 guide 등장 좌표가 없어 구석 그림 칸). 보는 방향: fox walk·push-nose=right / stork idle·look-curious·sad·eat·polite=right. 황새는 여우 쪽(왼쪽)을 봄.
- guide 좌표(y 0.6)에서는 방 안 장면에서 공중에 떠 있었음 → 바닥(y 0.8)으로 맞춤. s4 길 위에서 서로 다가감.
- guide 그대로 둔 부분: i2(탭)·i3(predict)이 모두 s5 뒤에 있어 순서대로 나옴.
