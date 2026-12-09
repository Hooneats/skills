---
name: code-commit 
description: 구현된 코드를 구현 단위에 맞게 나눠 검토하고 커밋하는 워크플로우. "코드 커밋해줘", "코드 커밋해", "코드 커밋 계획 세워줘" 등의 요청 시 사용한다. 
---

# 커밋_플로우

## 사용 안내

전체 흐름을 확인한 뒤 현재 단계의 상세 문서와 연결된 역할·참고 자료를 읽고 실행합니다.
번호는 단계를 찾기 위한 표시입니다. 번호 순서가 아니라 각 단계의 연결과 분기를 따릅니다.

- **사용할 때**: 현재 변경을 작업 목적별로 나눠 검토하고 커밋할 때. 최종 코드의 전체 검토는 1회 수행하고 커밋별 가벼운 대조와 자동 검사를 반복한다.
- **필요한 입력**: 승인된 범위(A: 기존 스테이징만 / B: 목적별 분리 계획), 커밋 큐, 최종 변경 스냅샷, 현재 상태와 기존 검증 기록. 범위가 명확하면 같은 승인을 반복 요청하지 않는다.
- **완료 조건**: 승인된 모든 커밋에서 스테이징 대조·필수 검사·커밋 후 확인을 마치고 해시·검증 결과·남은 변경을 보고했다.
- **중단·보류 조건**: 범위가 모호하면 선택을 기다린다. 대상 없음, 범위 이탈, 차단 문제, 필수 검증 불가, 민감정보 우려, 훅 실패 또는 커밋 후 불일치이면 중단하고 보고한다. 코드 변경 없는 재검토를 반복하지 않는다.
- [전체 사용 안내](policies/usage-guide.md)
- 시작 전에 [전역 규칙](policies/constraints.md)을 읽고 모든 단계에 적용합니다.
- [모델 선택 및 실행 정책](policies/execution-policy.md)

**시작 단계**: [1단계 · 현재 상황 분석가](steps/001-person-%ED%98%84%EC%9E%AC-%EC%83%81%ED%99%A9-%EB%B6%84%EC%84%9D%EA%B0%80.md)

## 실행 흐름

### 1단계 · 현재 상황 분석가

상세: [1단계 · 현재 상황 분석가](steps/001-person-%ED%98%84%EC%9E%AC-%EC%83%81%ED%99%A9-%EB%B6%84%EC%84%9D%EA%B0%80.md)
담당: [현재 상황 분석가](roles/004-%ED%98%84%EC%9E%AC-%EC%83%81%ED%99%A9-%EB%B6%84%EC%84%9D%EA%B0%80.md)
- 다음 → [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 2단계 · 조건 분기

상세: [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 커밋 범위에 대한 사용자 선택이 필요한가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [3단계 · 사용자 확인](steps/003-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
- No → [4단계 · 커밋 워크플로우 시행자](steps/004-person-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)

### 3단계 · 사용자 확인

상세: [3단계 · 사용자 확인](steps/003-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [4단계 · 커밋 워크플로우 시행자](steps/004-person-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)

### 4단계 · 커밋 워크플로우 시행자

상세: [4단계 · 커밋 워크플로우 시행자](steps/004-person-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)
담당: [커밋 워크플로우 시행자](roles/005-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)
- 다음 → [5단계 · 최종 코드 검토자](steps/005-person-%EC%B5%9C%EC%A2%85-%EC%BD%94%EB%93%9C-%EA%B2%80%ED%86%A0%EC%9E%90.md)

### 5단계 · 최종 코드 검토자

상세: [5단계 · 최종 코드 검토자](steps/005-person-%EC%B5%9C%EC%A2%85-%EC%BD%94%EB%93%9C-%EA%B2%80%ED%86%A0%EC%9E%90.md)
담당: [최종 코드 검토자](roles/001-%EC%B5%9C%EC%A2%85-%EC%BD%94%EB%93%9C-%EA%B2%80%ED%86%A0%EC%9E%90.md)
- 다음 → [6단계 · 조건 분기](steps/006-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 6단계 · 조건 분기

상세: [6단계 · 조건 분기](steps/006-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 전체·추가 검토에 차단 문제 또는 필수 검증 불가가 있는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [7단계 · 지시](steps/007-memo-%EC%A7%80%EC%8B%9C.md)
- No → [8단계 · 커밋 워크플로우 시행자](steps/008-person-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)

### 7단계 · 지시

상세: [7단계 · 지시](steps/007-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [9단계 · 강제 종료](steps/009-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 8단계 · 커밋 워크플로우 시행자

상세: [8단계 · 커밋 워크플로우 시행자](steps/008-person-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)
담당: [커밋 워크플로우 시행자](roles/005-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)
- 다음 → [10단계 · 스테이징 변경 검토자](steps/010-person-%EC%8A%A4%ED%85%8C%EC%9D%B4%EC%A7%95-%EB%B3%80%EA%B2%BD-%EA%B2%80%ED%86%A0%EC%9E%90.md)

### 9단계 · 강제 종료

상세: [9단계 · 강제 종료](steps/009-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

### 10단계 · 스테이징 변경 검토자

상세: [10단계 · 스테이징 변경 검토자](steps/010-person-%EC%8A%A4%ED%85%8C%EC%9D%B4%EC%A7%95-%EB%B3%80%EA%B2%BD-%EA%B2%80%ED%86%A0%EC%9E%90.md)
담당: [스테이징 변경 검토자](roles/006-%EC%8A%A4%ED%85%8C%EC%9D%B4%EC%A7%95-%EB%B3%80%EA%B2%BD-%EA%B2%80%ED%86%A0%EC%9E%90.md)
- 다음 → [11단계 · 조건 분기](steps/011-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 11단계 · 조건 분기

상세: [11단계 · 조건 분기](steps/011-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 승인된 스테이징 범위와 의존성이 일치하는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
- No → [7단계 · 지시](steps/007-memo-%EC%A7%80%EC%8B%9C.md)

### 12단계 · 조건 분기

상세: [12단계 · 조건 분기](steps/012-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 현재 내용에 유효한 코드 검토 기록이 없는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [5단계 · 최종 코드 검토자](steps/005-person-%EC%B5%9C%EC%A2%85-%EC%BD%94%EB%93%9C-%EA%B2%80%ED%86%A0%EC%9E%90.md)
- No → [13단계 · 커밋 직전 자동 검사](steps/013-hook-%EC%BB%A4%EB%B0%8B-%EC%A7%81%EC%A0%84-%EC%9E%90%EB%8F%99-%EA%B2%80%EC%82%AC.md)

### 13단계 · 커밋 직전 자동 검사

상세: [13단계 · 커밋 직전 자동 검사](steps/013-hook-%EC%BB%A4%EB%B0%8B-%EC%A7%81%EC%A0%84-%EC%9E%90%EB%8F%99-%EA%B2%80%EC%82%AC.md)
- 다음 → [14단계 · 조건 분기](steps/014-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 14단계 · 조건 분기

상세: [14단계 · 조건 분기](steps/014-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 스테이징 대조와 필수 자동 검사가 모두 통과했는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [15단계 · 변경 내용 정리 및 커밋 작업자](steps/015-person-%EB%B3%80%EA%B2%BD-%EB%82%B4%EC%9A%A9-%EC%A0%95%EB%A6%AC-%EB%B0%8F-%EC%BB%A4%EB%B0%8B-%EC%9E%91%EC%97%85%EC%9E%90.md)
- No → [7단계 · 지시](steps/007-memo-%EC%A7%80%EC%8B%9C.md)

### 15단계 · 변경 내용 정리 및 커밋 작업자

상세: [15단계 · 변경 내용 정리 및 커밋 작업자](steps/015-person-%EB%B3%80%EA%B2%BD-%EB%82%B4%EC%9A%A9-%EC%A0%95%EB%A6%AC-%EB%B0%8F-%EC%BB%A4%EB%B0%8B-%EC%9E%91%EC%97%85%EC%9E%90.md)
담당: [변경 내용 정리 및 커밋 작업자](roles/003-%EB%B3%80%EA%B2%BD-%EB%82%B4%EC%9A%A9-%EC%A0%95%EB%A6%AC-%EB%B0%8F-%EC%BB%A4%EB%B0%8B-%EC%9E%91%EC%97%85%EC%9E%90.md)
- 다음 → [16단계 · 커밋 후 확인자](steps/016-person-%EC%BB%A4%EB%B0%8B-%ED%9B%84-%ED%99%95%EC%9D%B8%EC%9E%90.md)

### 16단계 · 커밋 후 확인자

상세: [16단계 · 커밋 후 확인자](steps/016-person-%EC%BB%A4%EB%B0%8B-%ED%9B%84-%ED%99%95%EC%9D%B8%EC%9E%90.md)
담당: [커밋 후 확인자](roles/002-%EC%BB%A4%EB%B0%8B-%ED%9B%84-%ED%99%95%EC%9D%B8%EC%9E%90.md)
- 다음 → [17단계 · 조건 분기](steps/017-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 17단계 · 조건 분기

상세: [17단계 · 조건 분기](steps/017-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 커밋 생성과 패치·부모·남은 변경 확인이 일치하는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [18단계 · 조건 분기](steps/018-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
- No → [7단계 · 지시](steps/007-memo-%EC%A7%80%EC%8B%9C.md)

### 18단계 · 조건 분기

상세: [18단계 · 조건 분기](steps/018-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 승인된 큐에 남은 커밋이 있는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [8단계 · 커밋 워크플로우 시행자](steps/008-person-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)
- No → [19단계 · 지시](steps/019-memo-%EC%A7%80%EC%8B%9C.md)

### 19단계 · 지시

상세: [19단계 · 지시](steps/019-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [9단계 · 강제 종료](steps/009-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

## 역할

- [최종 코드 검토자](roles/001-%EC%B5%9C%EC%A2%85-%EC%BD%94%EB%93%9C-%EA%B2%80%ED%86%A0%EC%9E%90.md)
- [커밋 후 확인자](roles/002-%EC%BB%A4%EB%B0%8B-%ED%9B%84-%ED%99%95%EC%9D%B8%EC%9E%90.md)
- [변경 내용 정리 및 커밋 작업자](roles/003-%EB%B3%80%EA%B2%BD-%EB%82%B4%EC%9A%A9-%EC%A0%95%EB%A6%AC-%EB%B0%8F-%EC%BB%A4%EB%B0%8B-%EC%9E%91%EC%97%85%EC%9E%90.md)
- [현재 상황 분석가](roles/004-%ED%98%84%EC%9E%AC-%EC%83%81%ED%99%A9-%EB%B6%84%EC%84%9D%EA%B0%80.md)
- [커밋 워크플로우 시행자](roles/005-%EC%BB%A4%EB%B0%8B-%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0-%EC%8B%9C%ED%96%89%EC%9E%90.md)
- [스테이징 변경 검토자](roles/006-%EC%8A%A4%ED%85%8C%EC%9D%B4%EC%A7%95-%EB%B3%80%EA%B2%BD-%EA%B2%80%ED%86%A0%EC%9E%90.md)

## 참고 자료

- [커밋 방법](references/001-%EC%BB%A4%EB%B0%8B-%EB%B0%A9%EB%B2%95.md)
- [문제 정리](references/002-%EB%AC%B8%EC%A0%9C-%EC%A0%95%EB%A6%AC.md)
- [커밋 메시지 작성 가이드](references/003-%EC%BB%A4%EB%B0%8B-%EB%A9%94%EC%8B%9C%EC%A7%80-%EC%9E%91%EC%84%B1-%EA%B0%80%EC%9D%B4%EB%93%9C.md)
- [최종 코드 검토와 결과 재사용](references/004-%EC%B5%9C%EC%A2%85-%EC%BD%94%EB%93%9C-%EA%B2%80%ED%86%A0%EC%99%80-%EA%B2%B0%EA%B3%BC-%EC%9E%AC%EC%82%AC%EC%9A%A9.md)
- [현재 상태 확인하는 깃 명령어](references/005-%ED%98%84%EC%9E%AC-%EC%83%81%ED%83%9C-%ED%99%95%EC%9D%B8%ED%95%98%EB%8A%94-%EA%B9%83-%EB%AA%85%EB%A0%B9%EC%96%B4.md)
- [커밋 범위와 분리 계획](references/006-%EC%BB%A4%EB%B0%8B-%EB%B2%94%EC%9C%84%EC%99%80-%EB%B6%84%EB%A6%AC-%EA%B3%84%ED%9A%8D.md)
- [선택사항에 따른 작업 가이드](references/007-%EC%84%A0%ED%83%9D%EC%82%AC%ED%95%AD%EC%97%90-%EB%94%B0%EB%A5%B8-%EC%9E%91%EC%97%85-%EA%B0%80%EC%9D%B4%EB%93%9C.md)
- [커밋별 가벼운 스테이징 대조](references/008-%EC%BB%A4%EB%B0%8B%EB%B3%84-%EA%B0%80%EB%B2%BC%EC%9A%B4-%EC%8A%A4%ED%85%8C%EC%9D%B4%EC%A7%95-%EB%8C%80%EC%A1%B0.md)
- [자동 검사 훅 실행 계약](references/009-%EC%9E%90%EB%8F%99-%EA%B2%80%EC%82%AC-%ED%9B%85-%EC%8B%A4%ED%96%89-%EA%B3%84%EC%95%BD.md)
- [커밋 후 확인과 반복 종료](references/010-%EC%BB%A4%EB%B0%8B-%ED%9B%84-%ED%99%95%EC%9D%B8%EA%B3%BC-%EB%B0%98%EB%B3%B5-%EC%A2%85%EB%A3%8C.md)
