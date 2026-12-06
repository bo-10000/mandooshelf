# ai-agent

AI 에이전트·LLM 활용·팀 지식에 관한 글을 모으는 폴더입니다.
에이전트가 실제로 일을 맞히려면 무엇이 갖춰져야 하는지가 주제입니다. (읽음 5 / 전체 19)

[← 전체 목록으로 돌아가기](../../README.md)

## 읽음 (5)

- [부족한 건 모델이 아니라 팀 문서였다: 팀 공유 지식층 Third Brain 구축기 (2026)](naver-d2-third-brain-team-wiki%20(2026).md) — 알람 대응 에이전트가 팀이 아는 답(삭제된 데이터에 대한 정상 요청, 담당자 변경)을 못 맞힌 원인은 모델 성능이 아니라 팀 지식이 코드·로그·문서 어디에도 없고 사람 머릿속·이슈·메신저·개인 메모 네 곳에 흩어져 있어서라는 진단에서 출발한 NAVER 테크 플랫폼(Observability) 팀의 구축기. Confluence+임베딩보다 문서 220장 규모에서는 git과 grep이 맞다며 마크다운을 강제하는 GitHub Wiki로 옮기고, 라우팅 인덱스·쓰기 컨벤션·지식 페이지(한 문서 한 유형, Diátaxis) 3단 위에 스킬 4개(진입·초기 연결·조회·수정)를 얹어 초안 → 사람 승인 → `push`(Human-in-the-Loop)로 운영했으며, 반년 동안 커밋 800건 가까이가 쌓이는 동안 사람이 새로 지킬 절차는 늘지 않았다. 스킬 유무로 성공률 60% → 100%, 없을 때는 걸리는 시간이 3배였다는 테스트셋 결과도 함께 정리했다.
- [에이전트엔 크롤링 대신 검색을: Cloudflare Search for Agents (2026)](cloudflare-search-for-agents%20(2026).md) — Cloudflare에 연결한 도메인(존) 토글 하나로 AI Search 인덱스를 만들고, 모든 페이지 `<head>`에 `agent:*` meta 4줄을 자동 주입해 에이전트가 `/.well-known/search`로 필요한 본문을 마크다운으로 받게 하는 기능. 크롤링 → 텍스트 조각 → 1,024차원 벡터 + 키워드 하이브리드 검색으로 원문 조각과 `score`만 돌려주고 답변은 만들지 않으며, RFC 10008 `QUERY` 메서드도 받는다. Free 한도(semantic·full-text 각 1,000회, 하루 500페이지)를 넘으면 자동 과금 없이 `429`로 막히고, 출시 직후 도입은 약 0.1%로 극초기다.
- [다 슬롭이다, 내 코드만 빼고: 에이전트를 믿게 만드는 환경 (Lauren Tan) (2026)](all-code-is-slop-except-mine%20(2026).md) — 에이전트가 같은 실수를 하면 `AGENTS.md`에 경고를 더 쓰지 말고 린트·타입·디렉터리 구조처럼 무시할 수 없는 결정적 검사로 강제하라는 발표. Lauren Tan은 agent 환경에 6개월 투자해 한 달에 혼자 PR 3,000개·팀 11,000개를 프로덕션에 넣었고(리버트율 0.5% 수준), 리뷰는 코드 대신 feature map·스크린샷·형식 검증(TLA+·Lean) 같은 증거를 본다. 검증 스킬과 pstack 스킬 59개, 내 저장소에 적용할 4단계도 함께 정리했다.
- [AI에게 일머리 가르치기 ① 지식저장소: AI는 왜 자꾸 그럴듯하게 틀릴까? (2026)](woowahan-ai-knowledge-repo%20(2026).md) — 배달의민족 WMS플랫폼팀이 AI의 “그럴듯하지만 틀린 답”을 지식이 머릿속·슬랙·위키에 흩어진 탓으로 보고 GitLab에 세운 지식저장소 기록. 문서도 코드처럼 줄 단위 이력과 MR 검토를 남기려 위키 대신 GitLab을 골랐고, 소스(작업 기록 전부)와 번들(지금 유효한 지식만 정리한 정본)을 나눠 쌓는다. 배포가 끝나면 AI 에이전트가 정본 수정 MR을 올리고 사람이 승인하며, 문의 107건으로 채점했을 때 “해결+올바른 안내”가 51% → 79%로 올랐다(팀원 10명 커밋 2,124개·캔버스 153장·번들 문서 275장).
- [AI에게 일머리 가르치기 ② 에이전틱 코딩: AI는 왜 자꾸 개발자를 찾을까? (2026)](woowahan-agentic-coding%20(2026).md) — AI가 개발 도중 사람을 불러 세우던 개입 지점을 캔버스 검수(개발 전)와 코드 검수(개발 후)로 옮기고, 그 사이는 CI에서 원격으로 돌게 바꾼 기록. AI가 테스트 → 독립 리뷰 → 서버 띄워 확인까지 마친 뒤 Draft MR을 열면 사람은 두 MR만 검수한다. 리뷰 첫 답 23.1시간 → 8.4분, 마지막 승인 11.1시간 → 1.1시간, 캔버스 검수부터 머지까지 중앙값 37.2시간 → 8.2시간(표본 38건 대 11건).

## 안 읽음 (14)

- [[UNREAD] 토스페이먼츠는 왜, 어떻게 AI 에이전트용 개발자 문서를 만들었나 (MCP·llms.txt·Quick Reference) (2025)](%5BUNREAD%5D%20tosspayments-mcp-agent-docs%20(2025).md)
- [[UNREAD] 고친 화면을 에이전트가 직접 눌러 본다: 당근 Slipper로 모바일 앱 디버깅·테스트하기 (2026)](%5BUNREAD%5D%20daangn-slipper-agent-mobile-testing%20(2026).md)
- [[UNREAD] 판단 전에 사실을 찾지 않게: 사내 법무팀을 위한 연결된 지능 (OpenAI 웨비나) (2026)](%5BUNREAD%5D%20openai-connected-intelligence-in-house-legal%20(2026).md)
- [[UNREAD] AI에게 도메인을 가르치다 두 번 갈아엎은 이야기: LLM Wiki와 RAG 혼합기 (2026)](%5BUNREAD%5D%20kurly-llm-wiki-rag%20(2026).md)
- [[UNREAD] LLM Wiki: 코드를 근거로 스스로 최신화되는 도메인 지식 SSOT 만들기 (2026)](%5BUNREAD%5D%20line-llm-wiki-knowledge-ssot%20(2026).md)
- [[UNREAD] 지식 접근 비용을 0에 가깝게: 사람이 쓰는 위키를 포기한 사내 지식봇 구축기 (2026)](%5BUNREAD%5D%20freewheelin-ai-knowledge-wiki%20(2026).md)
- [[UNREAD] 13년치 회사 기억을 먹은 AI: 아임웹의 Knowledge DB 곰타운(GOM) 구축기 (2026)](%5BUNREAD%5D%20imweb-knowledge-db-gom%20(2026).md)
- [[UNREAD] 실리콘투의 사내 지식 MCP 게이트웨이 구축기: 권한을 검색 전에 막는 지식 토대 (2026)](%5BUNREAD%5D%20silicon2-domain-knowledge-mcp-gateway%20(2026).md)
- [[UNREAD] 6만 명이 쓰는 AI 세컨드 브레인: PARA 워크스페이스와 마크다운 스킬 (Meta) (2026)](%5BUNREAD%5D%20meta-ai-second-brain%20(2026).md)
- [[UNREAD] 토스 프론트엔드 개발자들이 더 이상 문서를 찾지 않는 이유 (2024)](%5BUNREAD%5D%20toss-frontend-ai-docs%20(2024).md)
- [[UNREAD] 온톨로지, 구축에서 활용까지: 질문이 답을 설계한다 (2026)](%5BUNREAD%5D%20naver-d2-ontology%20(2026).md)
- [[UNREAD] 운영자의 시간을 아끼는 AI 에이전트 1부: RCA·Q&A 운영 지식그래프 (2026)](%5BUNREAD%5D%20naver-d2-ops-knowledge-graph%20(2026).md)
- [[UNREAD] LLM-Augmented Knowledge Graph Construction (2026)](%5BUNREAD%5D%20llm-augmented-knowledge-graph-construction%20(2026).md)
- [[UNREAD] Essential GraphRAG Part 6: LLM으로 지식 그래프 구축 (2026)](%5BUNREAD%5D%20graphrag-llm-knowledge-graph-build%20(2026).md)
