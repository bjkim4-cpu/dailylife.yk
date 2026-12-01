# 여행결 (TravelGyeol)

국내 여행 일정 계획·관리 웹앱입니다.

## 실행
- 배포 주소: https://bjkim4-cpu.github.io/dailylife.yk/travel-gyeol/
- 모바일 Chrome에서 열고 브라우저 메뉴의 **홈 화면에 추가**를 선택하면 앱처럼 사용할 수 있습니다.
- 일정은 현재 브라우저의 로컬 저장소에 저장됩니다. 기기/브라우저 간 자동 동기화는 제공하지 않으므로 중요한 일정은 JSON 내보내기로 백업하세요.

## 배포
GitHub Actions workflow `.github/workflows/deploy-travel-gyeol.yml`이 main 브랜치의 travel-gyeol 변경을 감지해 Pages에 배포합니다. 저장소 Settings → Pages에서 Build and deployment의 Source를 GitHub Actions로 지정해야 합니다.

