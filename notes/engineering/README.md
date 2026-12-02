# engineering

서비스의 기반을 만드는 엔지니어링 이야기를 모으는 폴더입니다.
로그·데이터 수집, 개발 도구, 플랫폼처럼 “제품 기능은 아니지만 모든 기능이 기대는 토대”를 다룬 글이 중심입니다. (읽음 2 / 전체 4)

[← 전체 목록으로 돌아가기](../../README.md)

## 읽음 (2)

- [웹 로그를 앱 로그 옆에: 당근 KarrotAnalytics Web SDK 개발기 (2026)](daangn-karrotanalytics-web-sdk%20(2026).md) — 앱·서버 로그를 모으던 사내 KarrotAnalytics에 웹 로그를 붙이면서 정책 네 가지(로그인하지 않은 방문자는 브라우저 단위로 식별, 봇 걸러내기, 30분 무행동이면 방문 종료, 모든 이벤트에 공통 정보)를 코드로 옮긴 SDK 개발기. 2주치 웹 이벤트의 13.6%가 봇이 남긴 것이었고 브라우저 식별자의 64%가 봇으로 분류됐다.
- [당근의 사용자 행동 로그 관리 플랫폼: 이벤트센터 개발기 (2026)](daangn-event-center%20(2026).md) — 이벤트 스키마를 Spark StructType JSON 코드와 PR 리뷰로만 다루던 방식을 전사 공통 3단 계층(서비스 → 스크린 → 이벤트)과 UI 어드민으로 옮긴 개발기. 정의 한 번으로 BigQuery View 생성과 iOS·Android·웹뷰 타입 코드 생성(CLI)까지 이어져 필드 오타가 컴파일 단계에서 걸리고, 로깅을 심은 개발자가 본인 ID로 이벤트를 바로 QA할 수 있다.

## 안 읽음 (2)

- [[UNREAD] 공유 풀, 개인 한도: 핀터레스트가 AI 도구 예산을 나누는 방법 (2026)](%5BUNREAD%5D%20pinterest-ai-tool-budgeting%20(2026).md)
- [[UNREAD] 켜져만 있던 린트가 다시 일하게 되기까지: ESLint에서 oxlint로 (2026)](%5BUNREAD%5D%20woowahan-eslint-to-oxlint%20(2026).md)
