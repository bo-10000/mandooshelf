# engineering

서비스의 기반을 만드는 엔지니어링 이야기를 모으는 폴더입니다.
로그·데이터 수집, 개발 도구, 플랫폼처럼 “제품 기능은 아니지만 모든 기능이 기대는 토대”를 다룬 글이 중심입니다. (읽음 4 / 전체 6)

[← 전체 목록으로 돌아가기](../../README.md)

## 읽음 (4)

- [웹 로그를 앱 로그 옆에: 당근 KarrotAnalytics Web SDK 개발기 (2026)](daangn-karrotanalytics-web-sdk%20(2026).md) — 앱·서버 로그를 모으던 사내 KarrotAnalytics에 웹 로그를 붙이면서 정책 네 가지(로그인하지 않은 방문자는 브라우저 단위로 식별, 봇 걸러내기, 30분 무행동이면 방문 종료, 모든 이벤트에 공통 정보)를 코드로 옮긴 SDK 개발기. 2주치 웹 이벤트의 13.6%가 봇이 남긴 것이었고 브라우저 식별자의 64%가 봇으로 분류됐다.
- [당근의 사용자 행동 로그 관리 플랫폼: 이벤트센터 개발기 (2026)](daangn-event-center%20(2026).md) — 이벤트 스키마를 Spark StructType JSON 코드와 PR 리뷰로만 다루던 방식을 전사 공통 3단 계층(서비스 → 스크린 → 이벤트)과 UI 어드민으로 옮긴 개발기. 정의 한 번으로 BigQuery View 생성과 iOS·Android·웹뷰 타입 코드 생성(CLI)까지 이어져 필드 오타가 컴파일 단계에서 걸리고, 로깅을 심은 개발자가 본인 ID로 이벤트를 바로 QA할 수 있다.
- [공유 풀, 개인 한도: 핀터레스트가 AI 도구 예산을 나누는 방법 (2026)](pinterest-ai-tool-budgeting%20(2026).md) — AI 코딩 도구 예산 관리를 요청 수 쿼터(v0) → 엔지니어 1인당 월 예산(v1) → 팀 공유 풀 + 28일 롤링 윈도우 + 개인 가드레일(v2)로 세 번 갈아엎은 기록. 돈은 변동이 상쇄되는 팀에 두고 한도는 위험이 있는 개인에만 두자 개인 예산 증액 요청이 85% 줄었고, 매니저가 하루에도 여러 번 예산을 재배정하던 일이 사라졌다.
- [환경변수에 스키마를: Varlock이 Cloudflare에 합류한다 (2026)](cloudflare-varlock-secrets%20(2026).md) — `.env.example`이 코드와 어긋나고 평문 시크릿이 노트북·채팅·대시보드에 흩어지던 문제를, 값이 아니라 선언을 커밋하는 `.env.schema` 한 장으로 바꾸는 MIT 오픈소스 도구 Varlock이 Cloudflare에 합류한다는 발표. 타입·`@required`·`@sensitive`·검증 규칙·문서 링크를 데코레이터로 적고 실제 값은 1Password 같은 금고 참조(`op(...)`)로 실행할 때만 꺼내 오므로, 코딩 에이전트는 어떤 설정이 필요한지는 전부 알지만 값은 보지 못한다. 오픈소스·벤더 중립과 로드맵은 그대로 두고 호스티드 제품 개발력은 Cloudflare Secrets Store로 옮기며 `.env.schema`·`@env-spec`을 오픈 표준으로 키우겠다는 계획.

## 안 읽음 (2)

- [[UNREAD] 켜져만 있던 린트가 다시 일하게 되기까지: ESLint에서 oxlint로 (2026)](%5BUNREAD%5D%20woowahan-eslint-to-oxlint%20(2026).md)
- [[UNREAD] if(kakao)26 기술 발표를 숏츠로 만들며 배운 AI 편집과 검토의 경계 (2026)](%5BUNREAD%5D%20kakao-ifkakao26-shorts-automation%20(2026).md)
