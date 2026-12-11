---
name: intent-multiple-choice 
description: 객관식으로 사용자의 요구사항을 명확히하는 워크플로우. 다소 명확한 요구사항에서 세부적인 디테일을 잡을 때 사용한다. 
---

# 객관식 요구사항 인터뷰

## 사용 안내

전체 흐름을 확인한 뒤 현재 단계의 상세 문서와 연결된 역할·참고 자료를 읽고 실행합니다.
번호는 단계를 찾기 위한 표시입니다. 번호 순서가 아니라 각 단계의 연결과 분기를 따릅니다.

- **사용할 때**: 요구사항에서 빠진 정보, 미결 결정, 모호한 표현과 숨은 가정을 질문으로 풀고 의도 문서를 작성할 때
- **필요한 입력**: 사용자가 설명한 요구사항과 인터뷰 중 확인한 답변
- **완료 조건**: 인터뷰 수렴 조건을 충족하고 docs/work/{YYMMDD}-{NNN}-{feature명}/intent.md를 작성했다.
- **중단·보류 조건**: 답이 필요한 쟁점이 남으면 우선순위가 높은 질문 하나를 하고 응답을 기다린다.
- [전체 사용 안내](policies/usage-guide.md)
- 시작 전에 [전역 규칙](policies/constraints.md)을 읽고 모든 단계에 적용합니다.
- [모델 선택 및 실행 정책](policies/execution-policy.md)

**시작 단계**: [1단계 · 의도파악전문가](steps/001-person-%EC%9D%98%EB%8F%84%ED%8C%8C%EC%95%85%EC%A0%84%EB%AC%B8%EA%B0%80.md)

## 실행 흐름

### 1단계 · 의도파악전문가

상세: [1단계 · 의도파악전문가](steps/001-person-%EC%9D%98%EB%8F%84%ED%8C%8C%EC%95%85%EC%A0%84%EB%AC%B8%EA%B0%80.md)
담당: [의도파악전문가](roles/001-%EC%9D%98%EB%8F%84%ED%8C%8C%EC%95%85%EC%A0%84%EB%AC%B8%EA%B0%80.md)
- 다음 → [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 2단계 · 조건 분기

상세: [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)
판단: 질문이 더 있는가? (전체 조건은 상세 문서를 따릅니다.)
- Yes → [3단계 · 사용자 확인](steps/003-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
- No → [4단계 · 지시](steps/004-memo-%EC%A7%80%EC%8B%9C.md)

### 3단계 · 사용자 확인

상세: [3단계 · 사용자 확인](steps/003-hitl-%EC%82%AC%EC%9A%A9%EC%9E%90-%ED%99%95%EC%9D%B8.md)
사용자의 응답을 기다립니다.
- 다음 → [2단계 · 조건 분기](steps/002-yesno-%EC%A1%B0%EA%B1%B4-%EB%B6%84%EA%B8%B0.md)

### 4단계 · 지시

상세: [4단계 · 지시](steps/004-memo-%EC%A7%80%EC%8B%9C.md)
- 다음 → [5단계 · 강제 종료](steps/005-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)

### 5단계 · 강제 종료

상세: [5단계 · 강제 종료](steps/005-terminate-%EA%B0%95%EC%A0%9C-%EC%A2%85%EB%A3%8C.md)
즉시 종료합니다. 추가 구현·활동·응답을 수행하지 않습니다.

## 역할

- [의도파악전문가](roles/001-%EC%9D%98%EB%8F%84%ED%8C%8C%EC%95%85%EC%A0%84%EB%AC%B8%EA%B0%80.md)

## 참고 자료

- [INTENT파악기준](references/001-INTENT%ED%8C%8C%EC%95%85%EA%B8%B0%EC%A4%80.md)
