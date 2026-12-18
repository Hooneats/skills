# Windows에서 확인할 위치

PowerShell에서 HKCU와 HKLM의 Software\Microsoft\Windows\CurrentVersion\Uninstall 및 32비트 등록 보기를 조회한다. DisplayName, Publisher, InstallLocation, 제품 코드와 서명으로 식별한다. Win32_Product를 이용한 전수 조회를 피한다.
설치 정보와 실행 파일 경로에서 출발해 Program Files, Program Files (x86), LOCALAPPDATA의 Programs, APPDATA와 LOCALAPPDATA의 앱 전용 폴더, 해당 WebView2 데이터, 별도 모델 위치를 확인한다. 환경 변수로 실제 경로를 구한다. 이름이 비슷한 폴더는 자동 선택하지 않는다.
Get-CimInstance Win32_Process로 실행 경로를 확인한다. 시작프로그램·예약 작업·서비스는 해당 설치 경로의 실행 파일과 일치할 때만 후보로 올린다. 컴퓨터 전체 설치는 다른 계정에 미치는 영향을 명시한다.
참고 https://learn.microsoft.com/en-us/windows/win32/msi/uninstall-registry-key

## 사용하는 단계

- [4단계 · Windows 설치 조사 담당](../steps/004-person-Windows-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)

[전체 워크플로](../SKILL.md)
