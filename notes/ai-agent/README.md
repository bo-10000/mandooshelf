# ai-agent

AI 에이전트·LLM 활용·팀 지식에 관한 글을 모으는 폴더입니다.
에이전트가 실제로 일을 맞히려면 무엇이 갖춰져야 하는지가 주제입니다. (읽음 3 / 전체 8)

[← 전체 목록으로 돌아가기](../../README.md)

## 읽음 (3)

- [다 슬롭이다, 내 코드만 빼고: 에이전트를 믿게 만드는 환경 (Lauren Tan) (2026)](all-code-is-slop-except-mine%20(2026).md) — 에이전트가 같은 실수를 하면 `AGENTS.md`에 경고를 더 쓰지 말고 린트·타입·디렉터리 구조처럼 무시할 수 없는 결정적 검사로 강제하라는 발표. Lauren Tan은 agent 환경에 6개월 투자해 한 달에 혼자 PR 3,000개·팀 11,000개를 프로덕션에 넣었고(리버트율 0.5% 수준), 리뷰는 코드 대신 feature map·스크린샷·형식 검증(TLA+·Lean) 같은 증거를 본다. 검증 스킬과 pstack 스킬 59개, 내 저장소에 적용할 4단계도 함께 정리했다.
- [AI에게 일머리 가르치기 ① 지식저장소: AI는 왜 자꾸 그럴듯하게 틀릴까? (2026)](woowahan-ai-knowledge-repo%20(2026).md) — 배달의민족 WMS플랫폼팀이 AI의 “그럴듯하지만 틀린 답”을 지식이 머릿속·슬랙·위키에 흩어진 탓으로 보고 GitLab에 세운 지식저장소 기록. 문서도 코드처럼 줄 단위 이력과 MR 검토를 남기려 위키 대신 GitLab을 골랐고, 소스(작업 기록 전부)와 번들(지금 유효한 지식만 정리한 정본)을 나눠 쌓는다. 배포가 끝나면 AI 에이전트가 정본 수정 MR을 올리고 사람이 승인하며, 문의 107건으로 채점했을 때 “해결+올바른 안내”가 51% → 79%로 올랐다(팀원 10명 커밋 2,124개·캔버스 153장·번들 문서 275장).
- [AI에게 일머리 가르치기 ② 에이전틱 코딩: AI는 왜 자꾸 개발자를 찾을까? (2026)](woowahan-agentic-coding%20(2026).md) — AI가 개발 도중 사람을 불러 세우던 개입 지점을 캔버스 검수(개발 전)와 코드 검수(개발 후)로 옮기고, 그 사이는 CI에서 원격으로 돌게 바꾼 기록. AI가 테스트 → 독립 리뷰 → 서버 띄워 확인까지 마친 뒤 Draft MR을 열면 사람은 두 MR만 검수한다. 리뷰 첫 답 23.1시간 → 8.4분, 마지막 승인 11.1시간 → 1.1시간, 캔버스 검수부터 머지까지 중앙값 37.2시간 → 8.2시간(표본 38건 대 11건).

## 안 읽음 (5)

- [[UNREAD] Codex로 3개월 걸릴 일을 이틀에: Sierra가 사내 AI 플랫폼 Pinecone에 RBAC를 넣은 방법 (2026)](%5BUNREAD%5D%20openai-sierra-codex%20(2026).md)
- [[UNREAD] 고친 화면을 에이전트가 직접 눌러 본다: 당근 Slipper로 모바일 앱 디버깅·테스트하기 (2026)](%5BUNREAD%5D%20daangn-slipper-agent-mobile-testing%20(2026).md)
- [[UNREAD] 에이전트엔 크롤링 대신 검색을: Cloudflare Search for Agents (2026)](%5BUNREAD%5D%20cloudflare-search-for-agents%20(2026).md)
- [[UNREAD] 판단 전에 사실을 찾지 않게: 사내 법무팀을 위한 연결된 지능 (OpenAI 웨비나) (2026)](%5BUNREAD%5D%20openai-connected-intelligence-in-house-legal%20(2026).md)
- [[UNREAD] 부족한 건 모델이 아니라 팀 문서였다: 팀 공유 지식층 Third Brain 구축기 (2026)](%5BUNREAD%5D%20naver-d2-third-brain-team-wiki%20(2026).md)
