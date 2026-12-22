# 배우기 웹 구성 요소

[작동 예시](../assets/example.html)를 브라우저에서 열어 보거나 필요한 부분만 복사한다. [lesson.css](../assets/lesson.css)를 연결하고 동작이 필요하면 [lesson.js](../assets/lesson.js)를 defer로 한 번 불러온다. 단일 파일은 두 파일의 내용을 style과 script에 포함한다. 모든 요소는 `.edu-page` 내부에 두고 기존 호스트의 이벤트와 중복 연결하지 않는다. 별도 라이브러리나 외부 요청은 필요 없다.

## 선택과 입력

- 값 입력은 `.edu-field` 안에 연결된 label, input 또는 textarea, `.edu-help` 순으로 둔다. 날짜·검색·파일 선택처럼 운영체제와 연결되는 기능은 유지한다. 입력 오류가 있을 때만 `aria-invalid="true"`와 구체적인 `.edu-error`를 함께 표시한다. 도움말과 오류를 aria-describedby로 연결하고 제출 실패 시 첫 오류로 초점을 보낸다.
- 수량은 `.edu-unit` 안에 input과 단위 span을 두고 단위를 레이블에도 명시한다. 금액은 원본 숫자로 계산하고 결과에서 Intl.NumberFormat으로 자릿수를 구분한다. 콤마를 number 필드에 넣지 않는다. 입력 중 자릿수 표시가 필요하면 별도의 보조 출력에 표시한다.
- checkbox·radio는 label.edu-choice로 감싸고, 핵심 선택지에는 label.edu-choice-card를 쓴다. 묶음에는 fieldset과 legend를 사용한다. radio는 같은 name으로 연결한다. 단일 선택 상자는 [선택 상자 지침](web.md)을 따른다.
- 범위는 input type="range"에 min·max·step·value와 고유 id를 지정한다. output의 for와 data-edu-value에 같은 id를 넣으면 값과 채움이 연동된다. 단위는 출력 바깥에 둔다. 코드로 값을 바꾸면 버블링되는 input 이벤트를 전달한다. 진행률은 레이블이 연결된 progress를 사용한다.

## 행동과 상태

| 역할 | 요소와 적용 방법 |
|---|---|
| 실행·이동 | 동작은 button, 이동은 실제 href를 가진 a.edu-btn을 쓴다. 양식 안의 일반 버튼은 type="button"으로 지정한다. |
| 위계 | 주요 행동에 .edu-primary, 가벼운 강조에 .edu-soft, 보조 행동은 기본 버튼, 설명 링크형 동작에 .edu-link를 적용한다. 묶음은 .edu-actions로 줄바꿈한다. |
| 아이콘 | .edu-icon에는 18px 선형 SVG와 aria-label을 둔다. 장식용 아이콘은 aria-hidden으로 처리한다. 복사와 다운로드 아이콘은 자동으로 붙으므로 중복하지 않는다. |
| 비활성·처리 중 | 동작을 막을 때는 실제 disabled를 사용한다. aria-disabled만으로 클릭이 차단되지 않는다. 중복 제출 방지와 처리 결과를 함께 알린다. |
| 입력 전·결과 | .edu-empty에 필요한 행동을 안내한다. .edu-result 안의 output에 숫자와 단위를 함께 쓰고 산출 조건을 가까이 둔다. 값 변경 후 종전 결과가 남지 않게 한다. |
| 펼침 | details의 첫 자식에 summary를 둔다. 기본 화살표가 대체되므로 기호를 넣지 않는다. 핵심 조건은 접어 숨기지 않는다. |
| 대화상자 | button의 data-edu-open에 dialog의 id를 넣고 dialog 안에 data-edu-close가 있는 닫기 버튼을 둔다. aria-labelledby로 제목을 연결한다. Esc와 초점 복귀를 점검한다. |
| 짧은 알림 | 복사 성공·실패는 .edu-toast와 role="status"로 처리한다. 오류 해결에 필수인 정보는 사라지는 알림 대신 해당 입력 옆에 남긴다. |

## 읽기와 실습

- 표는 caption 또는 연결된 제목, th의 scope로 구조를 밝힌다. 수치의 열 제목과 셀에 .edu-num을 적용한다. 넓은 표는 .edu-table 안에 넣고 영역 이름과 tabindex="0"을 주어 키보드로도 가로 이동하게 한다.
- 안내는 .edu-note를 사용한다. 팁·주의·오류·완료에는 data-kind를 tip, warning, error, success 중에서 고르고 첫 strong에 의미를 적는다. 색상만으로 구분하지 않는다.
- 복사 예시는 .edu-example 안에 .edu-example-head와 고유 id가 있는 pre를 나란한 자식으로 둔다. 일반 요청문은 pre.edu-prompt, 실제 코드는 pre 안에 code를 쓴다. 머리글 버튼의 data-edu-copy에 대상 id만 넣는다. 복사가 차단되면 직접 선택할 수 있어야 한다.
- 외부 링크는 목적지가 드러나게 작성하고 파일 다운로드에는 a.edu-btn과 download를 사용한다. 그림은 img.edu-image와 필요한 경우 figcaption을 쓴다. 확대가 필요한 정밀 그림은 원본 링크나 dialog로 연다.
- 정지 그림과 GIF는 같은 크기로 준비한다. 다음 예시의 경로와 대체 설명을 실제 파일에 맞게 바꾼다. JS가 꺼져 있으면 정지 그림만 보이고, 동작 줄이기가 켜져 있으면 사용자가 직접 재생할 수 있다.

~~~html
<div class="edu-media">
  <img src="still.png" data-still="still.png" data-gif="process.gif"
       alt="같은 시간 동안 빠른 점이 앞선 점을 따라잡고 추월하는 과정">
  <button type="button" data-edu-play hidden aria-label="GIF 재생"></button>
</div>
~~~

실제 추가한 요소만 키보드·터치·초점·비활성·오류·완료 상태에서 점검한다. 375px와 1440px 화면에서 문장 길이, 입력 단위, 버튼 줄바꿈, 표 넘침, 진행 상태와 도움말을 확인한다. 기존 교재 수정 시 [화면 검증](web.md)의 보존 조건을 지킨다.
