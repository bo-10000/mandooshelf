# ai-agent

AI 에이전트·LLM 활용에 관한 글을 모으는 폴더입니다.
에이전트가 실제로 일을 맞히려면 무엇이 갖춰져야 하는지가 주제입니다. (읽음 3 / 전체 18)

[← 전체 목록으로 돌아가기](../../README.md)

## 읽음 (3)

- [에이전트엔 크롤링 대신 검색을: Cloudflare Search for Agents (2026)](cloudflare-search-for-agents%20(2026).md) — Cloudflare에 연결한 도메인(존) 토글 하나로 AI Search 인덱스를 만들고, 모든 페이지 `<head>`에 `agent:*` meta 4줄을 자동 주입해 에이전트가 `/.well-known/search`로 필요한 본문을 마크다운으로 받게 하는 기능. 크롤링 → 텍스트 조각 → 1,024차원 벡터 + 키워드 하이브리드 검색으로 원문 조각과 `score`만 돌려주고 답변은 만들지 않으며, RFC 10008 `QUERY` 메서드도 받는다. Free 한도(semantic·full-text 각 1,000회, 하루 500페이지)를 넘으면 자동 과금 없이 `429`로 막히고, 출시 직후 도입은 약 0.1%로 극초기다.
- [다 슬롭이다, 내 코드만 빼고: 에이전트를 믿게 만드는 환경 (Lauren Tan) (2026)](all-code-is-slop-except-mine%20(2026).md) — 에이전트가 같은 실수를 하면 `AGENTS.md`에 경고를 더 쓰지 말고 린트·타입·디렉터리 구조처럼 무시할 수 없는 결정적 검사로 강제하라는 발표. Lauren Tan은 agent 환경에 6개월 투자해 한 달에 혼자 PR 3,000개·팀 11,000개를 프로덕션에 넣었고(리버트율 0.5% 수준), 리뷰는 코드 대신 feature map·스크린샷·형식 검증(TLA+·Lean) 같은 증거를 본다. 검증 스킬과 pstack 스킬 59개, 내 저장소에 적용할 4단계도 함께 정리했다.
- [AI에게 일머리 가르치기 ② 에이전틱 코딩: AI는 왜 자꾸 개발자를 찾을까? (2026)](woowahan-agentic-coding%20(2026).md) — AI가 개발 도중 사람을 불러 세우던 개입 지점을 캔버스 검수(개발 전)와 코드 검수(개발 후)로 옮기고, 그 사이는 CI에서 원격으로 돌게 바꾼 기록. AI가 테스트 → 독립 리뷰 → 서버 띄워 확인까지 마친 뒤 Draft MR을 열면 사람은 두 MR만 검수한다. 리뷰 첫 답 23.1시간 → 8.4분, 마지막 승인 11.1시간 → 1.1시간, 캔버스 검수부터 머지까지 중앙값 37.2시간 → 8.2시간(표본 38건 대 11건).

## 안 읽음 (15)

- [[UNREAD] AGENTS.md: 코딩 에이전트를 위한 프로젝트 지침 표준 (2025)](%5BUNREAD%5D%20agents-md-open-standard%20(2025).md)
- [[UNREAD] Agent Skills (SKILL.md): 에이전트에게 실무 전문성을 패키지로 넘기는 구조 (2025)](%5BUNREAD%5D%20anthropic-agent-skills%20(2025).md)
- [[UNREAD] npx skills와 skills.sh: 에이전트 컨텍스트를 위한 패키지 매니저 (2026)](%5BUNREAD%5D%20vercel-npx-skills-ecosystem%20(2026).md)

- [[UNREAD] 프롬프트가 아니라 환경이다: 클로드 코드 베스트 프랙티스 다시 쓰기 (Lydia Hallie) (2026)](%5BUNREAD%5D%20rethinking-claude-code-best-practices%20(2026).md)
- [[UNREAD] 에이전트, 개념부터 같이 정리해봐요 - 워크플로와 하네스, 도구 (2026)](%5BUNREAD%5D%20naver-d2-agent-workflow-harness-tools%20(2026).md)
- [[UNREAD] 토스페이먼츠는 왜, 어떻게 AI 에이전트용 개발자 문서를 만들었나 (MCP·llms.txt·Quick Reference) (2025)](%5BUNREAD%5D%20tosspayments-mcp-agent-docs%20(2025).md)
- [[UNREAD] 고친 화면을 에이전트가 직접 눌러 본다: 당근 Slipper로 모바일 앱 디버깅·테스트하기 (2026)](%5BUNREAD%5D%20daangn-slipper-agent-mobile-testing%20(2026).md)
- [[UNREAD] 6만 명이 쓰는 AI 세컨드 브레인: PARA 워크스페이스와 마크다운 스킬 (Meta) (2026)](%5BUNREAD%5D%20meta-ai-second-brain%20(2026).md)
- [[UNREAD] 프롬프트에서 해법까지: 우버 직원들이 AI로 만든 3만 개 앱을 떠받치는 플랫폼 (2026)](%5BUNREAD%5D%20uber-vibe-agent-app-platform%20(2026).md)
- [[UNREAD] 날 부르지 마세요, 제가 먼저 봤어요: 우아한형제들 주문접수채널팀의 에러 분석 AI 에이전트 '돈콜미' (2026)](%5BUNREAD%5D%20woowahan-doncallme-error-agent%20(2026).md)
- [[UNREAD] 스스로 깨어나는 에이전트: CUGA가 듣고, 행동하고, 보고하는 방식 (2026)](%5BUNREAD%5D%20cuga-agents-that-wake-up%20(2026).md)
- [[UNREAD] 데이터 과학자처럼 분석하는 사내 에이전트: Pinterest의 Dash (2026)](%5BUNREAD%5D%20pinterest-data-science-agent-dash%20(2026).md)
- [[UNREAD] 군집은 언제 대화가 도움이 될까: 같은 예산 사다리로 본 멀티에이전트 통신 (2026)](%5BUNREAD%5D%20huggingface-agent-swarms-part-2%20(2026).md)
- [[UNREAD] AI가 쓴 코드, 누가 검증하나?: AI 에이전트를 위한 Playwright E2E 테스트 하네스 구축하기 (2026)](%5BUNREAD%5D%20naver-d2-playwright-e2e-agent-harness%20(2026).md)
- [[UNREAD] AI가 만든 결과를 그대로 믿고 계신가요?: 돌연변이 테스팅·훅·에이전트 팀으로 자기 보고를 반증하기 (2026)](%5BUNREAD%5D%20naver-d2-verify-ai-results%20(2026).md)
