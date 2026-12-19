# 보이스박스-제거

## 사용 안내

전체 흐름을 확인한 뒤 현재 단계의 상세 문서와 연결된 역할·참고 자료를 읽고 실행합니다.
번호는 단계를 찾기 위한 표시입니다. 번호 순서가 아니라 각 단계의 연결과 분기를 따릅니다.

- **사용할 때**: macOS 또는 Windows에서 Voicebox를 제거하거나 재설치 전에 설정과 모델 캐시를 정리할 때. 앱이 이미 없어도 남은 항목을 확인한다.
- **필요한 입력**: 현재 컴퓨터와 사용자 요청. 있으면 설치용·일상용 작업 기록, 지정한 데이터 경로와 MCP 클라이언트를 참고한다.
- **완료 조건**: 승인된 제거 대상의 부재를 다시 확인하고 보존한 녹음과 결과물의 무결성을 검증했다. 삭제·기존 부재·보존·미확인 항목 및 재부팅 필요 여부를 구분해 보고했다.
- **중단·보류 조건**: 지원하지 않는 환경, 조회만 요청, 취소, 확인되지 않은 경로, 작업 중인 파일, 보존 실패 또는 권한 부족 시 관련 변경을 보류한다. 미확인 항목이 남으면 전체 초기화 성공으로 
- [전체 사용 안내](policies/usage-guide.md)
- 시작 전에 [전역 규칙](policies/constraints.md)을 읽고 모든 단계에 적용합니다.
- [모델 선택 및 실행 정책](policies/execution-policy.md)

**시작 단계**: [1단계 · 제거 범위 확인 담당](steps/001-person-%EC%A0%9C%EA%B1%B0-%EB%B2%94%EC%9C%84-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)

## 실행 흐름

### 1단계 · 제거 범위 확인 담당

상세: [1단계 · 제거 범위 확인 담당](steps/001-person-%EC%A0%9C%EA%B1%B0-%EB%B2%94%EC%9C%84-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
담당: [제거 범위 확인 담당](roles/001-%EC%A0%9C%EA%B1%B0-%EB%B2%94%EC%9C%84-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 2단계 · 조건 분기

상세: [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 지원 대상 중 macOS인가요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [3단계 · macOS 설치 조사 담당](steps/003-person-macOS-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- No → [4단계 · Windows 설치 조사 담당](steps/004-person-Windows-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)

### 3단계 · macOS 설치 조사 담당

상세: [3단계 · macOS 설치 조사 담당](steps/003-person-macOS-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [macOS 설치 조사 담당](roles/002-macOS-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [5단계 · 모델과 연결 조사 담당](steps/005-person-%EB%AA%A8%EB%8D%B8%EA%B3%BC-%EC%97%B0%EA%B2%B0-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)

### 4단계 · Windows 설치 조사 담당

상세: [4단계 · Windows 설치 조사 담당](steps/004-person-Windows-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [Windows 설치 조사 담당](roles/003-Windows-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [5단계 · 모델과 연결 조사 담당](steps/005-person-%EB%AA%A8%EB%8D%B8%EA%B3%BC-%EC%97%B0%EA%B2%B0-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)

### 5단계 · 모델과 연결 조사 담당

상세: [5단계 · 모델과 연결 조사 담당](steps/005-person-%EB%AA%A8%EB%8D%B8%EA%B3%BC-%EC%97%B0%EA%B2%B0-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [모델과 연결 조사 담당](roles/004-%EB%AA%A8%EB%8D%B8%EA%B3%BC-%EC%97%B0%EA%B2%B0-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [6단계 · 제거 계획 담당](steps/006-person-%EC%A0%9C%EA%B1%B0-%EA%B3%84%ED%9A%8D-%EB%8B%B4%EB%8B%B9.md)

### 6단계 · 제거 계획 담당

상세: [6단계 · 제거 계획 담당](steps/006-person-%EC%A0%9C%EA%B1%B0-%EA%B3%84%ED%9A%8D-%EB%8B%B4%EB%8B%B9.md)
담당: [제거 계획 담당](roles/005-%EC%A0%9C%EA%B1%B0-%EA%B3%84%ED%9A%8D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [7단계 · 조건 분기](steps/007-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 7단계 · 조건 분기

상세: [7단계 · 조건 분기](steps/007-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 확인된 제거 후보가 있고 사용자가 실제 제거를 요청했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [8단계 · 사용자 확인](steps/008-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
- No → [9단계 · 지시](steps/009-memo-%EC%A7%80%EC%8B%9C.md)

### 8단계 · 사용자 확인

상세: [8단계 · 사용자 확인](steps/008-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [10단계 · 사용자 확인](steps/010-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)

### 9단계 · 지시

상세: [9단계 · 지시](steps/009-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [11단계 · 강제 종료](steps/011-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 10단계 · 사용자 확인

상세: [10단계 · 사용자 확인](steps/010-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 11단계 · 강제 종료

상세: [11단계 · 강제 종료](steps/011-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 12단계 · 조건 분기

상세: [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 선택 항목과 영향을 확인하고 제거에 동의했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [13단계 · 작업 종료와 자료 보존 담당](steps/013-person-%EC%9E%91%EC%97%85-%EC%A2%85%EB%A3%8C%EC%99%80-%EC%9E%90%EB%A3%8C-%EB%B3%B4%EC%A1%B4-%EB%8B%B4%EB%8B%B9.md)
- No → [14단계 · 지시](steps/014-memo-%EC%A7%80%EC%8B%9C.md)

### 13단계 · 작업 종료와 자료 보존 담당

상세: [13단계 · 작업 종료와 자료 보존 담당](steps/013-person-%EC%9E%91%EC%97%85-%EC%A2%85%EB%A3%8C%EC%99%80-%EC%9E%90%EB%A3%8C-%EB%B3%B4%EC%A1%B4-%EB%8B%B4%EB%8B%B9.md)
담당: [작업 종료와 자료 보존 담당](roles/006-%EC%9E%91%EC%97%85-%EC%A2%85%EB%A3%8C%EC%99%80-%EC%9E%90%EB%A3%8C-%EB%B3%B4%EC%A1%B4-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 14단계 · 지시

상세: [14단계 · 지시](steps/014-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [16단계 · 강제 종료](steps/016-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 15단계 · 조건 분기

상세: [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 관련 작업이 멈추고 보존 자료와 승인 대상을 모두 확인했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [17단계 · 앱과 MCP 제거 담당](steps/017-person-%EC%95%B1%EA%B3%BC-MCP-%EC%A0%9C%EA%B1%B0-%EB%8B%B4%EB%8B%B9.md)
- No → [18단계 · 지시](steps/018-memo-%EC%A7%80%EC%8B%9C.md)

### 16단계 · 강제 종료

상세: [16단계 · 강제 종료](steps/016-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 17단계 · 앱과 MCP 제거 담당

상세: [17단계 · 앱과 MCP 제거 담당](steps/017-person-%EC%95%B1%EA%B3%BC-MCP-%EC%A0%9C%EA%B1%B0-%EB%8B%B4%EB%8B%B9.md)
담당: [앱과 MCP 제거 담당](roles/007-%EC%95%B1%EA%B3%BC-MCP-%EC%A0%9C%EA%B1%B0-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [19단계 · 조건 분기](steps/019-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 18단계 · 지시

상세: [18단계 · 지시](steps/018-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [20단계 · 강제 종료](steps/020-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 19단계 · 조건 분기

상세: [19단계 · 조건 분기](steps/019-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 앱·MCP 제거에 실패나 재부팅 대기가 없나요? 미선택·이미 없는 항목은 통과합니다. (전체 조건은 상세 문서를 따릅니다.)
- Yes → [21단계 · 설정과 캐시 정리 담당](steps/021-person-%EC%84%A4%EC%A0%95%EA%B3%BC-%EC%BA%90%EC%8B%9C-%EC%A0%95%EB%A6%AC-%EB%8B%B4%EB%8B%B9.md)
- No → [22단계 · 지시](steps/022-memo-%EC%A7%80%EC%8B%9C.md)

### 20단계 · 강제 종료

상세: [20단계 · 강제 종료](steps/020-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 21단계 · 설정과 캐시 정리 담당

상세: [21단계 · 설정과 캐시 정리 담당](steps/021-person-%EC%84%A4%EC%A0%95%EA%B3%BC-%EC%BA%90%EC%8B%9C-%EC%A0%95%EB%A6%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [설정과 캐시 정리 담당](roles/008-%EC%84%A4%EC%A0%95%EA%B3%BC-%EC%BA%90%EC%8B%9C-%EC%A0%95%EB%A6%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [23단계 · 제거 결과 검증 담당](steps/023-person-%EC%A0%9C%EA%B1%B0-%EA%B2%B0%EA%B3%BC-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)

### 22단계 · 지시

상세: [22단계 · 지시](steps/022-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [24단계 · 강제 종료](steps/024-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 23단계 · 제거 결과 검증 담당

상세: [23단계 · 제거 결과 검증 담당](steps/023-person-%EC%A0%9C%EA%B1%B0-%EA%B2%B0%EA%B3%BC-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
담당: [제거 결과 검증 담당](roles/009-%EC%A0%9C%EA%B1%B0-%EA%B2%B0%EA%B3%BC-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [25단계 · 조건 분기](steps/025-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 24단계 · 강제 종료

상세: [24단계 · 강제 종료](steps/024-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 25단계 · 조건 분기

상세: [25단계 · 조건 분기](steps/025-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 승인 대상의 제거와 자료 보존을 검증했고 재부팅 대기도 없나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [26단계 · 지시](steps/026-memo-%EC%A7%80%EC%8B%9C.md)
- No → [27단계 · 지시](steps/027-memo-%EC%A7%80%EC%8B%9C.md)

### 26단계 · 지시

상세: [26단계 · 지시](steps/026-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [28단계 · 강제 종료](steps/028-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 27단계 · 지시

상세: [27단계 · 지시](steps/027-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [29단계 · 강제 종료](steps/029-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 28단계 · 강제 종료

상세: [28단계 · 강제 종료](steps/028-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 29단계 · 강제 종료

상세: [29단계 · 강제 종료](steps/029-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

## 역할

- [제거 범위 확인 담당](roles/001-%EC%A0%9C%EA%B1%B0-%EB%B2%94%EC%9C%84-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- [macOS 설치 조사 담당](roles/002-macOS-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- [Windows 설치 조사 담당](roles/003-Windows-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- [모델과 연결 조사 담당](roles/004-%EB%AA%A8%EB%8D%B8%EA%B3%BC-%EC%97%B0%EA%B2%B0-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- [제거 계획 담당](roles/005-%EC%A0%9C%EA%B1%B0-%EA%B3%84%ED%9A%8D-%EB%8B%B4%EB%8B%B9.md)
- [작업 종료와 자료 보존 담당](roles/006-%EC%9E%91%EC%97%85-%EC%A2%85%EB%A3%8C%EC%99%80-%EC%9E%90%EB%A3%8C-%EB%B3%B4%EC%A1%B4-%EB%8B%B4%EB%8B%B9.md)
- [앱과 MCP 제거 담당](roles/007-%EC%95%B1%EA%B3%BC-MCP-%EC%A0%9C%EA%B1%B0-%EB%8B%B4%EB%8B%B9.md)
- [설정과 캐시 정리 담당](roles/008-%EC%84%A4%EC%A0%95%EA%B3%BC-%EC%BA%90%EC%8B%9C-%EC%A0%95%EB%A6%AC-%EB%8B%B4%EB%8B%B9.md)
- [제거 결과 검증 담당](roles/009-%EC%A0%9C%EA%B1%B0-%EA%B2%B0%EA%B3%BC-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)

## 참고 자료

- [설치 이력과 조사 범위](references/001-%EC%84%A4%EC%B9%98-%EC%9D%B4%EB%A0%A5%EA%B3%BC-%EC%A1%B0%EC%82%AC-%EB%B2%94%EC%9C%84.md)
- [macOS에서 확인할 위치](references/002-macOS%EC%97%90%EC%84%9C-%ED%99%95%EC%9D%B8%ED%95%A0-%EC%9C%84%EC%B9%98.md)
- [Windows에서 확인할 위치](references/003-Windows%EC%97%90%EC%84%9C-%ED%99%95%EC%9D%B8%ED%95%A0-%EC%9C%84%EC%B9%98.md)
- [모델·MCP 식별 기준](references/004-%EB%AA%A8%EB%8D%B8-MCP-%EC%8B%9D%EB%B3%84-%EA%B8%B0%EC%A4%80.md)
- [선택지와 영향](references/005-%EC%84%A0%ED%83%9D%EC%A7%80%EC%99%80-%EC%98%81%ED%96%A5.md)
- [삭제 전 필수 확인](references/006-%EC%82%AD%EC%A0%9C-%EC%A0%84-%ED%95%84%EC%88%98-%ED%99%95%EC%9D%B8.md)
- [실행 파일과 등록 해제](references/007-%EC%8B%A4%ED%96%89-%ED%8C%8C%EC%9D%BC%EA%B3%BC-%EB%93%B1%EB%A1%9D-%ED%95%B4%EC%A0%9C.md)
- [데이터 정리 기준](references/008-%EB%8D%B0%EC%9D%B4%ED%84%B0-%EC%A0%95%EB%A6%AC-%EA%B8%B0%EC%A4%80.md)
- [보고와 재실행](references/009-%EB%B3%B4%EA%B3%A0%EC%99%80-%EC%9E%AC%EC%8B%A4%ED%96%89.md)
- [사용자 음성 공통 저장 규격 v1](references/010-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%9D%8C%EC%84%B1-%EA%B3%B5%ED%86%B5-%EC%A0%80%EC%9E%A5-%EA%B7%9C%EA%B2%A9-v1.md)
