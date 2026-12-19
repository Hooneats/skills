# 보이스박스-설치

## 사용 안내

전체 흐름을 확인한 뒤 현재 단계의 상세 문서와 연결된 역할·참고 자료를 읽고 실행합니다.
번호는 단계를 찾기 위한 표시입니다. 번호 순서가 아니라 각 단계의 연결과 분기를 따릅니다.

- **사용할 때**: macOS 또는 Windows에서 Voicebox 설치, 초기 설정 또는 전체 모델 선택 안내를 요청할 때. 기존 환경의 음성 작업은 일상용 흐름을 사용한다.
- **필요한 입력**: 로컬 컴퓨터 접근과 사용자 선택. 음성 복제일 때만 본인 녹음이 필요하다.
- **완료 조건**: 현재 AI 클라이언트에 Voicebox MCP가 등록되어 도구 호출에 성공했다. 선택한 모델의 설치를 확인했다. 복제는 녹음에서 확인한 말투 특징이 연결된 재사용 가능한 로컬 프로
- **중단·보류 조건**: 선택을 기다리는 동안 다음 작업을 시작하지 않는다. 취소, 권한 거부, 호환 후보 없음, 해결되지 않은 오류에는 진행 지점과 재개 방법을 알려 보류한다.
- [전체 사용 안내](policies/usage-guide.md)
- 시작 전에 [전역 규칙](policies/constraints.md)을 읽고 모든 단계에 적용합니다.
- [모델 선택 및 실행 정책](policies/execution-policy.md)

**시작 단계**: [1단계 · Voicebox 설치 담당](steps/001-person-Voicebox-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)

## 실행 흐름

### 1단계 · Voicebox 설치 담당

상세: [1단계 · Voicebox 설치 담당](steps/001-person-Voicebox-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)
담당: [Voicebox 설치 담당](roles/001-Voicebox-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [2단계 · MCP 등록 확인 담당](steps/002-person-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)

### 2단계 · MCP 등록 확인 담당

상세: [2단계 · MCP 등록 확인 담당](steps/002-person-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
담당: [MCP 등록 확인 담당](roles/012-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [3단계 · 조건 분기](steps/003-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 3단계 · 조건 분기

상세: [3단계 · 조건 분기](steps/003-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 현재 클라이언트에 올바른 로컬 Voicebox MCP 설정이 활성화돼 있나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [4단계 · MCP 연결 검증 담당](steps/004-person-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- No → [5단계 · MCP 등록·복구 담당](steps/005-person-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)

### 4단계 · MCP 연결 검증 담당

상세: [4단계 · MCP 연결 검증 담당](steps/004-person-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
담당: [MCP 연결 검증 담당](roles/014-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [6단계 · 조건 분기](steps/006-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 5단계 · MCP 등록·복구 담당

상세: [5단계 · MCP 등록·복구 담당](steps/005-person-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [MCP 등록·복구 담당](roles/013-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [4단계 · MCP 연결 검증 담당](steps/004-person-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)

### 6단계 · 조건 분기

상세: [6단계 · 조건 분기](steps/006-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 현재 클라이언트에서 Voicebox MCP 도구가 정상 응답했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [7단계 · 컴퓨터 사양 확인 담당](steps/007-person-%EC%BB%B4%ED%93%A8%ED%84%B0-%EC%82%AC%EC%96%91-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- No → [8단계 · 지시](steps/008-memo-%EC%A7%80%EC%8B%9C.md)

### 7단계 · 컴퓨터 사양 확인 담당

상세: [7단계 · 컴퓨터 사양 확인 담당](steps/007-person-%EC%BB%B4%ED%93%A8%ED%84%B0-%EC%82%AC%EC%96%91-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
담당: [컴퓨터 사양 확인 담당](roles/002-%EC%BB%B4%ED%93%A8%ED%84%B0-%EC%82%AC%EC%96%91-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [9단계 · 모델 목록 조사 담당](steps/009-person-%EB%AA%A8%EB%8D%B8-%EB%AA%A9%EB%A1%9D-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)

### 8단계 · 지시

상세: [8단계 · 지시](steps/008-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [10단계 · 강제 종료](steps/010-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 9단계 · 모델 목록 조사 담당

상세: [9단계 · 모델 목록 조사 담당](steps/009-person-%EB%AA%A8%EB%8D%B8-%EB%AA%A9%EB%A1%9D-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [모델 목록 조사 담당](roles/003-%EB%AA%A8%EB%8D%B8-%EB%AA%A9%EB%A1%9D-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [11단계 · 사용자 확인](steps/011-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)

### 10단계 · 강제 종료

상세: [10단계 · 강제 종료](steps/010-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 11단계 · 사용자 확인

상세: [11단계 · 사용자 확인](steps/011-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 12단계 · 조건 분기

상세: [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 3. 기타를 선택했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [13단계 · 사용자 확인](steps/013-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
- No → [14단계 · 모델 추천 담당](steps/014-person-%EB%AA%A8%EB%8D%B8-%EC%B6%94%EC%B2%9C-%EB%8B%B4%EB%8B%B9.md)

### 13단계 · 사용자 확인

상세: [13단계 · 사용자 확인](steps/013-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [14단계 · 모델 추천 담당](steps/014-person-%EB%AA%A8%EB%8D%B8-%EC%B6%94%EC%B2%9C-%EB%8B%B4%EB%8B%B9.md)

### 14단계 · 모델 추천 담당

상세: [14단계 · 모델 추천 담당](steps/014-person-%EB%AA%A8%EB%8D%B8-%EC%B6%94%EC%B2%9C-%EB%8B%B4%EB%8B%B9.md)
담당: [모델 추천 담당](roles/004-%EB%AA%A8%EB%8D%B8-%EC%B6%94%EC%B2%9C-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 15단계 · 조건 분기

상세: [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 목적과 사양에 맞는 후보가 있나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [16단계 · 사용자 확인](steps/016-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
- No → [17단계 · 지시](steps/017-memo-%EC%A7%80%EC%8B%9C.md)

### 16단계 · 사용자 확인

상세: [16단계 · 사용자 확인](steps/016-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [18단계 · 선택 모델 설치 담당](steps/018-person-%EC%84%A0%ED%83%9D-%EB%AA%A8%EB%8D%B8-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)

### 17단계 · 지시

상세: [17단계 · 지시](steps/017-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [19단계 · 강제 종료](steps/019-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 18단계 · 선택 모델 설치 담당

상세: [18단계 · 선택 모델 설치 담당](steps/018-person-%EC%84%A0%ED%83%9D-%EB%AA%A8%EB%8D%B8-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)
담당: [선택 모델 설치 담당](roles/005-%EC%84%A0%ED%83%9D-%EB%AA%A8%EB%8D%B8-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [20단계 · 조건 분기](steps/020-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 19단계 · 강제 종료

상세: [19단계 · 강제 종료](steps/019-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 20단계 · 조건 분기

상세: [20단계 · 조건 분기](steps/020-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 선택한 모델의 설치와 사용 가능 상태가 확인됐나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [21단계 · 조건 분기](steps/021-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
- No → [22단계 · 지시](steps/022-memo-%EC%A7%80%EC%8B%9C.md)

### 21단계 · 조건 분기

상세: [21단계 · 조건 분기](steps/021-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 선택한 목적이 음성 복제 또는 음성 생성인가요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [23단계 · 조건 분기](steps/023-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
- No → [24단계 · 지시](steps/024-memo-%EC%A7%80%EC%8B%9C.md)

### 22단계 · 지시

상세: [22단계 · 지시](steps/022-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [25단계 · 강제 종료](steps/025-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 23단계 · 조건 분기

상세: [23단계 · 조건 분기](steps/023-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 1. 음성 복제인가요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [26단계 · 녹음 화면 담당](steps/026-person-%EB%85%B9%EC%9D%8C-%ED%99%94%EB%A9%B4-%EB%8B%B4%EB%8B%B9.md)
- No → [27단계 · 기본 성우 선택 담당](steps/027-person-%EA%B8%B0%EB%B3%B8-%EC%84%B1%EC%9A%B0-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)

### 24단계 · 지시

상세: [24단계 · 지시](steps/024-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [28단계 · 강제 종료](steps/028-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 25단계 · 강제 종료

상세: [25단계 · 강제 종료](steps/025-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 26단계 · 녹음 화면 담당

상세: [26단계 · 녹음 화면 담당](steps/026-person-%EB%85%B9%EC%9D%8C-%ED%99%94%EB%A9%B4-%EB%8B%B4%EB%8B%B9.md)
담당: [녹음 화면 담당](roles/007-%EB%85%B9%EC%9D%8C-%ED%99%94%EB%A9%B4-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [29단계 · 사용자 확인](steps/029-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)

### 27단계 · 기본 성우 선택 담당

상세: [27단계 · 기본 성우 선택 담당](steps/027-person-%EA%B8%B0%EB%B3%B8-%EC%84%B1%EC%9A%B0-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
담당: [기본 성우 선택 담당](roles/006-%EA%B8%B0%EB%B3%B8-%EC%84%B1%EC%9A%B0-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [30단계 · 릴스 음성 제작 담당](steps/030-person-%EB%A6%B4%EC%8A%A4-%EC%9D%8C%EC%84%B1-%EC%A0%9C%EC%9E%91-%EB%8B%B4%EB%8B%B9.md)

### 28단계 · 강제 종료

상세: [28단계 · 강제 종료](steps/028-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 29단계 · 사용자 확인

상세: [29단계 · 사용자 확인](steps/029-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [31단계 · 참조 음성 검토 담당](steps/031-person-%EC%B0%B8%EC%A1%B0-%EC%9D%8C%EC%84%B1-%EA%B2%80%ED%86%A0-%EB%8B%B4%EB%8B%B9.md)

### 30단계 · 릴스 음성 제작 담당

상세: [30단계 · 릴스 음성 제작 담당](steps/030-person-%EB%A6%B4%EC%8A%A4-%EC%9D%8C%EC%84%B1-%EC%A0%9C%EC%9E%91-%EB%8B%B4%EB%8B%B9.md)
담당: [릴스 음성 제작 담당](roles/010-%EB%A6%B4%EC%8A%A4-%EC%9D%8C%EC%84%B1-%EC%A0%9C%EC%9E%91-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [32단계 · 음성 검수 담당](steps/032-person-%EC%9D%8C%EC%84%B1-%EA%B2%80%EC%88%98-%EB%8B%B4%EB%8B%B9.md)

### 31단계 · 참조 음성 검토 담당

상세: [31단계 · 참조 음성 검토 담당](steps/031-person-%EC%B0%B8%EC%A1%B0-%EC%9D%8C%EC%84%B1-%EA%B2%80%ED%86%A0-%EB%8B%B4%EB%8B%B9.md)
담당: [참조 음성 검토 담당](roles/008-%EC%B0%B8%EC%A1%B0-%EC%9D%8C%EC%84%B1-%EA%B2%80%ED%86%A0-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [33단계 · 조건 분기](steps/033-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 32단계 · 음성 검수 담당

상세: [32단계 · 음성 검수 담당](steps/032-person-%EC%9D%8C%EC%84%B1-%EA%B2%80%EC%88%98-%EB%8B%B4%EB%8B%B9.md)
담당: [음성 검수 담당](roles/011-%EC%9D%8C%EC%84%B1-%EA%B2%80%EC%88%98-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [34단계 · 조건 분기](steps/034-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 33단계 · 조건 분기

상세: [33단계 · 조건 분기](steps/033-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 사용할 수 있는 본인 음성 구간이 있나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [35단계 · 사용자 음성 특징 분석 담당](steps/035-person-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%9D%8C%EC%84%B1-%ED%8A%B9%EC%A7%95-%EB%B6%84%EC%84%9D-%EB%8B%B4%EB%8B%B9.md)
- No → [36단계 · 지시](steps/036-memo-%EC%A7%80%EC%8B%9C.md)

### 34단계 · 조건 분기

상세: [34단계 · 조건 분기](steps/034-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 대본과 음성 출처가 맞고 음절이 뭉개지거나 빠지지 않으며, 말끝과 말투가 자연스럽고 복제 시 본인 음색을 유지했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [37단계 · 지시](steps/037-memo-%EC%A7%80%EC%8B%9C.md)
- No → [38단계 · 조건 분기](steps/038-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 35단계 · 사용자 음성 특징 분석 담당

상세: [35단계 · 사용자 음성 특징 분석 담당](steps/035-person-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%9D%8C%EC%84%B1-%ED%8A%B9%EC%A7%95-%EB%B6%84%EC%84%9D-%EB%8B%B4%EB%8B%B9.md)
담당: [사용자 음성 특징 분석 담당](roles/015-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%9D%8C%EC%84%B1-%ED%8A%B9%EC%A7%95-%EB%B6%84%EC%84%9D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [39단계 · 로컬 프로필 담당](steps/039-person-%EB%A1%9C%EC%BB%AC-%ED%94%84%EB%A1%9C%ED%95%84-%EB%8B%B4%EB%8B%B9.md)

### 36단계 · 지시

상세: [36단계 · 지시](steps/036-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [40단계 · 강제 종료](steps/040-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 37단계 · 지시

상세: [37단계 · 지시](steps/037-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [41단계 · 강제 종료](steps/041-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 38단계 · 조건 분기

상세: [38단계 · 조건 분기](steps/038-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 직접 청취했고 구체적인 개선 방법이 남아 있나요? 같은 실패가 반복되거나 개선이 없으면 No (전체 조건은 상세 문서를 따릅니다.)
- No → [42단계 · 지시](steps/042-memo-%EC%A7%80%EC%8B%9C.md)
- Yes → [43단계 · 지시](steps/043-memo-%EC%A7%80%EC%8B%9C.md)

### 39단계 · 로컬 프로필 담당

상세: [39단계 · 로컬 프로필 담당](steps/039-person-%EB%A1%9C%EC%BB%AC-%ED%94%84%EB%A1%9C%ED%95%84-%EB%8B%B4%EB%8B%B9.md)
담당: [로컬 프로필 담당](roles/009-%EB%A1%9C%EC%BB%AC-%ED%94%84%EB%A1%9C%ED%95%84-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [30단계 · 릴스 음성 제작 담당](steps/030-person-%EB%A6%B4%EC%8A%A4-%EC%9D%8C%EC%84%B1-%EC%A0%9C%EC%9E%91-%EB%8B%B4%EB%8B%B9.md)

### 40단계 · 강제 종료

상세: [40단계 · 강제 종료](steps/040-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 41단계 · 강제 종료

상세: [41단계 · 강제 종료](steps/041-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 42단계 · 지시

상세: [42단계 · 지시](steps/042-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [44단계 · 강제 종료](steps/044-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 43단계 · 지시

상세: [43단계 · 지시](steps/043-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [30단계 · 릴스 음성 제작 담당](steps/030-person-%EB%A6%B4%EC%8A%A4-%EC%9D%8C%EC%84%B1-%EC%A0%9C%EC%9E%91-%EB%8B%B4%EB%8B%B9.md)

### 44단계 · 강제 종료

상세: [44단계 · 강제 종료](steps/044-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

## 역할

- [Voicebox 설치 담당](roles/001-Voicebox-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)
- [컴퓨터 사양 확인 담당](roles/002-%EC%BB%B4%ED%93%A8%ED%84%B0-%EC%82%AC%EC%96%91-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- [모델 목록 조사 담당](roles/003-%EB%AA%A8%EB%8D%B8-%EB%AA%A9%EB%A1%9D-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)
- [모델 추천 담당](roles/004-%EB%AA%A8%EB%8D%B8-%EC%B6%94%EC%B2%9C-%EB%8B%B4%EB%8B%B9.md)
- [선택 모델 설치 담당](roles/005-%EC%84%A0%ED%83%9D-%EB%AA%A8%EB%8D%B8-%EC%84%A4%EC%B9%98-%EB%8B%B4%EB%8B%B9.md)
- [기본 성우 선택 담당](roles/006-%EA%B8%B0%EB%B3%B8-%EC%84%B1%EC%9A%B0-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
- [녹음 화면 담당](roles/007-%EB%85%B9%EC%9D%8C-%ED%99%94%EB%A9%B4-%EB%8B%B4%EB%8B%B9.md)
- [참조 음성 검토 담당](roles/008-%EC%B0%B8%EC%A1%B0-%EC%9D%8C%EC%84%B1-%EA%B2%80%ED%86%A0-%EB%8B%B4%EB%8B%B9.md)
- [로컬 프로필 담당](roles/009-%EB%A1%9C%EC%BB%AC-%ED%94%84%EB%A1%9C%ED%95%84-%EB%8B%B4%EB%8B%B9.md)
- [릴스 음성 제작 담당](roles/010-%EB%A6%B4%EC%8A%A4-%EC%9D%8C%EC%84%B1-%EC%A0%9C%EC%9E%91-%EB%8B%B4%EB%8B%B9.md)
- [음성 검수 담당](roles/011-%EC%9D%8C%EC%84%B1-%EA%B2%80%EC%88%98-%EB%8B%B4%EB%8B%B9.md)
- [MCP 등록 확인 담당](roles/012-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- [MCP 등록·복구 담당](roles/013-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)
- [MCP 연결 검증 담당](roles/014-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- [사용자 음성 특징 분석 담당](roles/015-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%9D%8C%EC%84%B1-%ED%8A%B9%EC%A7%95-%EB%B6%84%EC%84%9D-%EB%8B%B4%EB%8B%B9.md)

## 참고 자료

- [운영체제별 설치와 연결](references/001-%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C%EB%B3%84-%EC%84%A4%EC%B9%98%EC%99%80-%EC%97%B0%EA%B2%B0.md)
- [직접 측정할 값](references/002-%EC%A7%81%EC%A0%91-%EC%B8%A1%EC%A0%95%ED%95%A0-%EA%B0%92.md)
- [실시간 모델 표](references/003-%EC%8B%A4%EC%8B%9C%EA%B0%84-%EB%AA%A8%EB%8D%B8-%ED%91%9C.md)
- [목적별 후보 기준](references/004-%EB%AA%A9%EC%A0%81%EB%B3%84-%ED%9B%84%EB%B3%B4-%EA%B8%B0%EC%A4%80.md)
- [설치 완료 판정](references/005-%EC%84%A4%EC%B9%98-%EC%99%84%EB%A3%8C-%ED%8C%90%EC%A0%95.md)
- [녹음 창과 500자 제시문](references/006-%EB%85%B9%EC%9D%8C-%EC%B0%BD%EA%B3%BC-500%EC%9E%90-%EC%A0%9C%EC%8B%9C%EB%AC%B8.md)
- [복제 절차](references/007-%EB%B3%B5%EC%A0%9C-%EC%A0%88%EC%B0%A8.md)
- [고정 대본과 말투](references/008-%EA%B3%A0%EC%A0%95-%EB%8C%80%EB%B3%B8%EA%B3%BC-%EB%A7%90%ED%88%AC.md)
- [기존 등록과 충돌 구분](references/009-%EA%B8%B0%EC%A1%B4-%EB%93%B1%EB%A1%9D%EA%B3%BC-%EC%B6%A9%EB%8F%8C-%EA%B5%AC%EB%B6%84.md)
- [클라이언트에 로컬 서버 등록](references/010-%ED%81%B4%EB%9D%BC%EC%9D%B4%EC%96%B8%ED%8A%B8%EC%97%90-%EB%A1%9C%EC%BB%AC-%EC%84%9C%EB%B2%84-%EB%93%B1%EB%A1%9D.md)
- [정상 연결과 재시도](references/011-%EC%A0%95%EC%83%81-%EC%97%B0%EA%B2%B0%EA%B3%BC-%EC%9E%AC%EC%8B%9C%EB%8F%84.md)
- [음성 특징 분석 기준](references/012-%EC%9D%8C%EC%84%B1-%ED%8A%B9%EC%A7%95-%EB%B6%84%EC%84%9D-%EA%B8%B0%EC%A4%80.md)
- [사용자 음성 공통 저장 규격 v1](references/013-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%9D%8C%EC%84%B1-%EA%B3%B5%ED%86%B5-%EC%A0%80%EC%9E%A5-%EA%B7%9C%EA%B2%A9-v1.md)
- [발음 명료도 검수와 재합성](references/014-%EB%B0%9C%EC%9D%8C-%EB%AA%85%EB%A3%8C%EB%8F%84-%EA%B2%80%EC%88%98%EC%99%80-%EC%9E%AC%ED%95%A9%EC%84%B1.md)
