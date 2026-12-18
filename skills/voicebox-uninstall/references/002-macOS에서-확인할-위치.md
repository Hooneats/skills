# macOS에서 확인할 위치

응용 프로그램 폴더 /Applications와 ~/Applications, 설치 기록과 Spotlight의 번들 ID 검색 결과를 확인한다. Voicebox.app의 Contents/Info.plist에서 CFBundleIdentifier와 실행 파일을 확인한다. 기존 배포판의 ID는 sh.voicebox.app이다. 이름이 같은 다른 앱과 설치 디스크 이미지는 제외한다.
현재 사용자 ~/Library 아래 Application Support, Preferences, Caches, WebKit, HTTPStorages, Saved Application State, Logs의 해당 번들 항목을 개별 확인한다. 예시 경로는 ~/Library/Application Support/sh.voicebox.app 이다. 설정에 지정된 별도 데이터·모델 경로도 확인한다.
실행 중인 voicebox-server와 voicebox-mcp는 실제 실행 경로를 번들과 대조한다. LaunchAgents와 로그인 항목은 동일 실행 파일을 직접 가리키는 항목만 후보로 올린다. 패키지 관리자로 설치됐다면 해당 설치 기록을 확인한다.

## 사용하는 단계

- [3단계 · macOS 설치 조사 담당](../steps/003-person-macOS-%EC%84%A4%EC%B9%98-%EC%A1%B0%EC%82%AC-%EB%8B%B4%EB%8B%B9.md)

[전체 워크플로](../SKILL.md)
