---
name: voicebox-use
description: Voicebox를 활용해 음성 생성(TTS), 목소리 복제, 내레이션 제작, 음성 편집, 음성 전사(STT)를 수행할 때 사용한다. 사용자가 Voicebox를 명시하지 않아도 대본을 음성으로 변환하거나 자신의 목소리로 읽기, 릴스·쇼츠 더빙, 오디오북 제작, 말투·감정·속도 조절 등을 요청하면 사용한다. 기존 음성 프로필과 모델을 재사용하고, 필요한 경우 앱 실행, MCP 연결 복구 및 추가 모델 설치를 수행한다.
---

# 보이스박스

## 사용 안내

전체 흐름을 확인한 뒤 현재 단계의 상세 문서와 연결된 역할·참고 자료를 읽고 실행합니다.
번호는 단계를 찾기 위한 표시입니다. 번호 순서가 아니라 각 단계의 연결과 분기를 따릅니다.

- **사용할 때**: 음성 파일 제작, 내 목소리로 낭독, 릴스 더빙, 기존 음성의 속도·톤 수정, 녹음 복제나 전사를 요청할 때. Voicebox라는 이름은 생략해도 된다.
- **필요한 입력**: 사용자의 원래 요청과 제공한 대본·녹음·기존 파일 또는 로컬 프로필. 필요한 정보만 추가로 묻는다.
- **완료 조건**: 현재 클라이언트에서 MCP 연결을 확인하고 요청한 결과물의 내용과 형식을 검증해 전달했다. 프로필만 요청하면 저장 후 재조회로 확인한다.
- **중단·보류 조건**: 앱 미설치 시 설치용 흐름을 안내한다. 접근 거부, 사용자 취소, 연결 또는 검증 실패 시 원인을 알리고 원래 요청을 유지한 채 보류한다.
- [전체 사용 안내](policies/usage-guide.md)
- 시작 전에 [전역 규칙](policies/constraints.md)을 읽고 모든 단계에 적용합니다.
- [모델 선택 및 실행 정책](policies/execution-policy.md)

**시작 단계**: [1단계 · 요청 파악 담당](steps/001-person-%EC%9A%94%EC%B2%AD-%ED%8C%8C%EC%95%85-%EB%8B%B4%EB%8B%B9.md)

## 실행 흐름

### 1단계 · 요청 파악 담당

상세: [1단계 · 요청 파악 담당](steps/001-person-%EC%9A%94%EC%B2%AD-%ED%8C%8C%EC%95%85-%EB%8B%B4%EB%8B%B9.md)
담당: [요청 파악 담당](roles/001-%EC%9A%94%EC%B2%AD-%ED%8C%8C%EC%95%85-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 2단계 · 조건 분기

상세: [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: Voicebox 설치가 확인됐나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [3단계 · MCP 등록 확인 담당](steps/003-person-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- No → [4단계 · 지시](steps/004-memo-%EC%A7%80%EC%8B%9C.md)

### 3단계 · MCP 등록 확인 담당

상세: [3단계 · MCP 등록 확인 담당](steps/003-person-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
담당: [MCP 등록 확인 담당](roles/003-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [5단계 · 조건 분기](steps/005-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 4단계 · 지시

상세: [4단계 · 지시](steps/004-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [6단계 · 강제 종료](steps/006-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 5단계 · 조건 분기

상세: [5단계 · 조건 분기](steps/005-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 현재 클라이언트에 올바른 로컬 Voicebox MCP 설정이 활성화돼 있나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [7단계 · MCP 연결 검증 담당](steps/007-person-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- No → [8단계 · MCP 등록·복구 담당](steps/008-person-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)

### 6단계 · 강제 종료

상세: [6단계 · 강제 종료](steps/006-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 7단계 · MCP 연결 검증 담당

상세: [7단계 · MCP 연결 검증 담당](steps/007-person-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
담당: [MCP 연결 검증 담당](roles/005-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [9단계 · 조건 분기](steps/009-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 8단계 · MCP 등록·복구 담당

상세: [8단계 · MCP 등록·복구 담당](steps/008-person-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)
담당: [MCP 등록·복구 담당](roles/004-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [7단계 · MCP 연결 검증 담당](steps/007-person-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)

### 9단계 · 조건 분기

상세: [9단계 · 조건 분기](steps/009-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 현재 클라이언트에서 Voicebox MCP 도구가 정상 응답했나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [10단계 · 작업 선택 담당](steps/010-person-%EC%9E%91%EC%97%85-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
- No → [11단계 · 지시](steps/011-memo-%EC%A7%80%EC%8B%9C.md)

### 10단계 · 작업 선택 담당

상세: [10단계 · 작업 선택 담당](steps/010-person-%EC%9E%91%EC%97%85-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
담당: [작업 선택 담당](roles/002-%EC%9E%91%EC%97%85-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 11단계 · 지시

상세: [11단계 · 지시](steps/011-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [13단계 · 강제 종료](steps/013-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 12단계 · 조건 분기

상세: [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 작업에 필요한 모델이 없나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [14단계 · 필요 모델 보완 담당](steps/014-person-%ED%95%84%EC%9A%94-%EB%AA%A8%EB%8D%B8-%EB%B3%B4%EC%99%84-%EB%8B%B4%EB%8B%B9.md)
- No → [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 13단계 · 강제 종료

상세: [13단계 · 강제 종료](steps/013-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 14단계 · 필요 모델 보완 담당

상세: [14단계 · 필요 모델 보완 담당](steps/014-person-%ED%95%84%EC%9A%94-%EB%AA%A8%EB%8D%B8-%EB%B3%B4%EC%99%84-%EB%8B%B4%EB%8B%B9.md)
담당: [필요 모델 보완 담당](roles/006-%ED%95%84%EC%9A%94-%EB%AA%A8%EB%8D%B8-%EB%B3%B4%EC%99%84-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 15단계 · 조건 분기

상세: [15단계 · 조건 분기](steps/015-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 새 목소리 복제나 새 프로필 생성이 필요한가요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [16단계 · 새 음성 준비 담당](steps/016-person-%EC%83%88-%EC%9D%8C%EC%84%B1-%EC%A4%80%EB%B9%84-%EB%8B%B4%EB%8B%B9.md)
- No → [17단계 · 음성 작업 담당](steps/017-person-%EC%9D%8C%EC%84%B1-%EC%9E%91%EC%97%85-%EB%8B%B4%EB%8B%B9.md)

### 16단계 · 새 음성 준비 담당

상세: [16단계 · 새 음성 준비 담당](steps/016-person-%EC%83%88-%EC%9D%8C%EC%84%B1-%EC%A4%80%EB%B9%84-%EB%8B%B4%EB%8B%B9.md)
담당: [새 음성 준비 담당](roles/007-%EC%83%88-%EC%9D%8C%EC%84%B1-%EC%A4%80%EB%B9%84-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [17단계 · 음성 작업 담당](steps/017-person-%EC%9D%8C%EC%84%B1-%EC%9E%91%EC%97%85-%EB%8B%B4%EB%8B%B9.md)

### 17단계 · 음성 작업 담당

상세: [17단계 · 음성 작업 담당](steps/017-person-%EC%9D%8C%EC%84%B1-%EC%9E%91%EC%97%85-%EB%8B%B4%EB%8B%B9.md)
담당: [음성 작업 담당](roles/008-%EC%9D%8C%EC%84%B1-%EC%9E%91%EC%97%85-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [18단계 · 결과 확인 담당](steps/018-person-%EA%B2%B0%EA%B3%BC-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)

### 18단계 · 결과 확인 담당

상세: [18단계 · 결과 확인 담당](steps/018-person-%EA%B2%B0%EA%B3%BC-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
담당: [결과 확인 담당](roles/009-%EA%B2%B0%EA%B3%BC-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- 다음 → [19단계 · 조건 분기](steps/019-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 19단계 · 조건 분기

상세: [19단계 · 조건 분기](steps/019-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 요청한 결과가 검증됐나요? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [20단계 · 지시](steps/020-memo-%EC%A7%80%EC%8B%9C.md)
- No → [21단계 · 지시](steps/021-memo-%EC%A7%80%EC%8B%9C.md)

### 20단계 · 지시

상세: [20단계 · 지시](steps/020-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [22단계 · 강제 종료](steps/022-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 21단계 · 지시

상세: [21단계 · 지시](steps/021-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [23단계 · 강제 종료](steps/023-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 22단계 · 강제 종료

상세: [22단계 · 강제 종료](steps/022-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 23단계 · 강제 종료

상세: [23단계 · 강제 종료](steps/023-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

## 역할

- [요청 파악 담당](roles/001-%EC%9A%94%EC%B2%AD-%ED%8C%8C%EC%95%85-%EB%8B%B4%EB%8B%B9.md)
- [작업 선택 담당](roles/002-%EC%9E%91%EC%97%85-%EC%84%A0%ED%83%9D-%EB%8B%B4%EB%8B%B9.md)
- [MCP 등록 확인 담당](roles/003-MCP-%EB%93%B1%EB%A1%9D-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)
- [MCP 등록·복구 담당](roles/004-MCP-%EB%93%B1%EB%A1%9D-%EB%B3%B5%EA%B5%AC-%EB%8B%B4%EB%8B%B9.md)
- [MCP 연결 검증 담당](roles/005-MCP-%EC%97%B0%EA%B2%B0-%EA%B2%80%EC%A6%9D-%EB%8B%B4%EB%8B%B9.md)
- [필요 모델 보완 담당](roles/006-%ED%95%84%EC%9A%94-%EB%AA%A8%EB%8D%B8-%EB%B3%B4%EC%99%84-%EB%8B%B4%EB%8B%B9.md)
- [새 음성 준비 담당](roles/007-%EC%83%88-%EC%9D%8C%EC%84%B1-%EC%A4%80%EB%B9%84-%EB%8B%B4%EB%8B%B9.md)
- [음성 작업 담당](roles/008-%EC%9D%8C%EC%84%B1-%EC%9E%91%EC%97%85-%EB%8B%B4%EB%8B%B9.md)
- [결과 확인 담당](roles/009-%EA%B2%B0%EA%B3%BC-%ED%99%95%EC%9D%B8-%EB%8B%B4%EB%8B%B9.md)

## 참고 자료

- [요청별 처리 기준](references/001-%EC%9A%94%EC%B2%AD%EB%B3%84-%EC%B2%98%EB%A6%AC-%EA%B8%B0%EC%A4%80.md)
- [기존 등록과 충돌 구분](references/002-%EA%B8%B0%EC%A1%B4-%EB%93%B1%EB%A1%9D%EA%B3%BC-%EC%B6%A9%EB%8F%8C-%EA%B5%AC%EB%B6%84.md)
- [클라이언트에 로컬 서버 등록](references/003-%ED%81%B4%EB%9D%BC%EC%9D%B4%EC%96%B8%ED%8A%B8%EC%97%90-%EB%A1%9C%EC%BB%AC-%EC%84%9C%EB%B2%84-%EB%93%B1%EB%A1%9D.md)
- [정상 연결과 재시도](references/004-%EC%A0%95%EC%83%81-%EC%97%B0%EA%B2%B0%EA%B3%BC-%EC%9E%AC%EC%8B%9C%EB%8F%84.md)
- [새 녹음이 필요할 때만](references/005-%EC%83%88-%EB%85%B9%EC%9D%8C%EC%9D%B4-%ED%95%84%EC%9A%94%ED%95%A0-%EB%95%8C%EB%A7%8C.md)
- [실행과 품질 기준](references/006-%EC%8B%A4%ED%96%89%EA%B3%BC-%ED%92%88%EC%A7%88-%EA%B8%B0%EC%A4%80.md)
