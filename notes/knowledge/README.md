# knowledge

팀 위키·지식베이스(Knowledge DB)·온톨로지와 GraphRAG 구축 사례를 모으는 폴더입니다.
흩어진 지식을 어떻게 모으고, 최신으로 유지하고, 검색·그래프로 꺼내 쓰는지가 주제입니다. (읽음 9 / 전체 21)

[← 전체 목록으로 돌아가기](../../README.md)

## 📖 읽는 순서 · 소분류

처음부터 다 읽을 필요는 없습니다. 지금 하려는 일에 맞는 갈래부터 보면 됩니다.
지식을 어떤 형태로 남기느냐로 세 갈래를 나눴습니다. ①은 LLM이 마크다운 위키를 써 두고 계속 고쳐 나가는 방식으로, `grep`만으로 시작해 자동 갱신·벡터 검색으로 넓어집니다. ②는 위키를 따로 만들지 않고 문서·코드·Slack 같은 원본을 그대로 찾아 쓰는 방식, ③은 개체와 관계를 구조로 엮어 "왜 그렇게 연결되는가"까지 다루는 방식입니다.

**① LLM Wiki (문서 편찬·유지형)** — 원문을 LLM이 읽어 위키로 쌓는다, `grep`에서 자동 갱신·벡터 검색으로

1. [Karpathy LLM Wiki](karpathy-llm-wiki%20(2026).md) — RAG 대신 LLM이 직접 쓰고 관리하는 위키, 이 갈래 전체의 원형
2. [NAVER D2 Third Brain](naver-d2-third-brain-team-wiki%20(2026).md) — GitHub Wiki를 `git pull`·`grep`으로 읽는 완성형, 스킬 4개와 사람 승인 절차
3. [배민 ① 지식저장소](woowahan-ai-knowledge-repo%20(2026).md) — 작업 기록(소스)과 지금 유효한 지식(번들)을 나눠, 배포가 끝나면 AI가 정본 수정 MR을 올린다
4. [LINE LLM Wiki SSOT](line-llm-wiki-knowledge-ssot%20(2026).md) — 코드를 근거로 도메인 문서를 스스로 최신화, PR이 올 때마다 갱신하고 `lint`로 어긋남을 잡는다
5. [컬리 LLM Wiki + RAG](kurly-llm-wiki-rag%20(2026).md) — 위키가 커지자 검색을 붙인 기록, 요약 임베딩 + `FTS5`로 두 번 갈아엎은 과정

**② 원본 직접 검색 · RAG (원본 유지·탐색형)** — 위키를 새로 편찬하지 않는다, 색인·권한·인용이 관건

6. [아임웹 Knowledge DB GOM](imweb-knowledge-db-gom%20(2026).md) — Slack·Jira·Notion·코드를 CLI 한 입구로 직접 조회, 13년치 기억을 작업 전에 먼저 본다
7. [실리콘투 도메인 지식 MCP](silicon2-domain-knowledge-mcp-gateway%20(2026).md) — 요약 위키 없이 원본 900건을 5,420청크로 색인, 권한은 검색 전에 막고 호출은 모두 감사
8. [Cerebras 지식베이스](cerebras-enterprise-knowledge-base%20(2026).md) — Slack·코드·문서를 한 테이블에, 네 가지 검색 신호와 MCP로 하루 1만 5천 질문
9. [Alaan Brain](%5BUNREAD%5D%20alaan-brain-rag-failure%20(2026).md) — 검색이 조용히 틀리면 에이전트는 자신 있게 없다고 답한다, 랭킹 버그를 쫓은 기록

**③ 온톨로지 · 지식그래프 (개체·관계 구조형)** — 개체·관계·행동을 모델로, 조회를 넘어 판단과 실행까지

10. [NAVER D2 온톨로지](naver-d2-ontology%20(2026).md) — 질문 하나에서 대상·속성·관계·조작 네 요소를 뽑아 세우는 입문, 화면 데모까지
11. [Palantir 온톨로지 시스템](%5BUNREAD%5D%20palantir-ontology-system%20(2026).md) — 객체·링크·액션에 데이터·로직·보안을 겹친 원형, 왜 온톨로지가 "결정의 그릇"인가
12. [Lowell Knowledge Graph](%5BUNREAD%5D%20llm-augmented-knowledge-graph-construction%20(2026).md) — LLM으로 그래프를 채우는 원칙, LLM은 후보를 내고 코드가 심판한다
13. [Uber 설정 지식그래프](%5BUNREAD%5D%20uber-config-knowledge-graph-mcp%20(2025).md) — 개체·관계로 도메인 간 설정을 커밋 전에 검증하고, 같은 그래프를 MCP로 연다
14. [NAVER D2 운영 지식그래프](%5BUNREAD%5D%20naver-d2-ops-knowledge-graph%20(2026).md) — 운영 문의에서 원인·조치를 뽑아 그래프로, 증상이 아니라 원인이 같은 사례를 찾는다

읽는 순서에서 뺀 글은 아래 목록에 그대로 있습니다. 프리윌린(자동 갱신), 토스(개념 소개), 임프런 GraphRAG(구축 실습), Netflix·Airbnb(대규모 그래프 배경)는 위 갈래의 다른 글과 겹치거나 배경 설명이라 순서에서는 빼고, 더 깊이 볼 때 찾아보면 됩니다.

## 읽음 (9)

- [Cerebras 사내 지식베이스 구축기: 하루 1만 5천 질문을 받는 Slack·코드 검색 (2026)](cerebras-enterprise-knowledge-base%20(2026).md) — Cerebras가 "모든 정보를 한 플랫폼에 모으자"는 단일 진실 공급원의 꿈을 접고 정보가 이미 있는 곳에서 그대로 긁어오는 사내 지식베이스를 만든 기록. Slack 스레드·코드·문서·커스텀 DB가 전부 같은 모양의 행 하나가 되어 Postgres 한 테이블(pgvector 3,072차원)에 들어가고, 그 위에서 키워드(전문 검색)·벡터·역문서 빈도(IDF)·시간 감쇠 네 신호가 각자 순위 목록을 만든 뒤 RRF(`weight / (60 + rank)`, 기본 가중치 1.0)로 합치고, 파일당 기여를 제한해 상위 20개를 고른 다음 소형 리랭커로 0~10점을 매겨 10개만 남기고 앞뒤 섹션을 다시 붙여 증거 묶음으로 돌려준다. Slack은 Socket Mode로 받아 답글이 달리면 스레드 전체를 행 하나로 다시 쓰고, LLM 증류로 한 줄 질문·요약·해결책·시스템 참조를 뽑아 그 정규화 문서를 임베딩하며, 요약에 안 담기는 메시지는 '버스트'(같은 작성자의 연속 메시지)로 따로 임베딩하면서 IDF 4.0 이상·200자 이상·리액션 있음이라는 문턱을 둔다. 코드는 CocoIndex로 언어 경계를 굵은 것에서 잘은 것으로 시도해 여러 정밀도로 자르고 바뀐 조각만 다시 임베딩하며, 온보딩은 경로 허용·차단 목록을 담은 설정 파일로 옮겼다(저장소 일부는 40GB 초과). 질의는 경량 LLM의 계획 → 도구 병렬 실행(fan-out) → 공통 증거 스키마 정규화 → 합성 순으로 돌고, 접점은 일반 직원용 웹 UI(사내 통합 질답 포털, UI 전담 에이전트가 같은 루프를 돎)와 개발자용 MCP(기본 리트리버를 `search_slack`·`search_code`·`who_knows` 같은 도구로 직접 노출, 오케스트레이션은 Claude Code 쪽)로 나뉜다. 코퍼스가 커지자 프로젝트(데이터 소스의 이름 붙은 묶음)로 범위를 좁혀 중복 저장 없이 공유하고 기본 프로젝트를 프로필에 저장하며, 출시 3개월 만에 하루 1만 5천 건 질문을 받는 도구가 됐다. 다만 정확도 수치·실패 사례·운영 비용은 글에 없다.
- [실리콘투의 사내 지식 MCP 게이트웨이 구축기: 권한을 검색 전에 막는 지식 토대 (2026)](silicon2-domain-knowledge-mcp-gateway%20(2026).md) — 실리콘투가 CMS·WMS·OMS 코드·저장 프로시저·문서 900건에 흩어진 업무 규칙을 MCP 단일 입구(S2 Domain Knowledge Gateway)로 모은 기록. 요약 위키를 새로 편찬하지 않고 원본 문서를 5,420개 청크(문서당 평균 6조각)로 쪼개 키워드(FTS5 BM25)와 벡터(BGE-M3 1024차원)를 나란히 색인한 뒤 RRF(순위만 합산)와 크로스인코더 리랭킹으로 검색해 recall@10 0.70→0.98, MRR 0.42→0.81을 얻었다. 권한은 결과가 나온 뒤가 아니라 검색 전에 막는데, AWS 오픈소스 인가 언어 Cedar 정책 한 벌(default-deny)을 진실원으로 두고 ① 도구 게이트 ② 문서 단위 필터(역할별로 볼 수 없는 문서를 순위 매기기 전 제외) ③ 본문 필드 마스킹(`db:spdef`·`db:schema`가 없으면 SP·테이블·소유자 접두를 `[REDACTED]`로)의 세 지점에서 차단하며, business 역할에 노출될 수 있던 식별자 3,076개 전수 마스킹·잔존 누수 0을 실측했다(문서별 역할 태깅 기준은 원문 미공개). 게이트웨이는 검색·출처 인용만 맡고 답 합성은 소비자 쪽 Bedrock Claude가 하며, 실시간 데이터는 읽기 전용 SELECT/WITH로 따로 조회한다. 지식을 복제하지 않고 Layer 1에 런타임으로 묻는 3계층 구조 위에 Slack 챗봇이 이미 붙어 있고, 다음 단계는 Cognito로 사람 계정에도 같은 Cedar 정책을 적용하는 것이다.
- [13년치 회사 기억을 먹은 AI: 아임웹의 Knowledge DB 곰타운(GOM) 구축기 (2026)](imweb-knowledge-db-gom%20(2026).md) — 아임웹 인프라팀이 13년 업력의 Slack·Jira·Notion·Datadog·코드베이스를 하나의 Knowledge DB(GOM)로 모은 기록. Slack 봇 '쿼리곰'에서 시작해 `gom` CLI로 모든 AI 에이전트가 작업 전에 과거 맥락을 자동 조회하는 Tool Priority Chain이 핵심이고, 도메인 정책을 강제하는 guardrail 50개 이상과 교정 메모 80개 이상이 함께 돈다. 장애 분석 2시간→8분, 보안 취약점 이력 확인 반나절→5분, 입사 1주일 만에 다음 입사자를 온보딩하는 선순환까지 나왔으며, 마지막엔 '과거에 이렇게 했으니'를 정답이 아닌 참고로 두고 사람이 판단한다는 회고로 맺는다.
- [온톨로지, 구축에서 활용까지: 질문이 답을 설계한다 (2026)](naver-d2-ontology%20(2026).md) — 네이버클라우드 FDE 이영륨 님이 가상의 물류회사 시나리오로 25분 동안 보여 준 온톨로지 구축·활용기. 물류회사가 매일 받는 질문 두 개("S-15262 화물은 지금 어디 있고, 예외가 있었나?", "예외 난 소포, 다시 배송 보낼 수 있나?")에서 출발해 대상·속성·관계·조작 네 요소를 뽑고, 같은 사실을 RDB(외래 키·JOIN, 컬럼과 코드에 적혀 사람이 읽음) · RDF/OWL(트리플이 데이터 안에 있어 추론기가 읽음, 조작은 트리플 추가·삭제) · 팔란티어 파운드리(Object Type·Property·Link Type·Action Type이 모델 안에 있어 사람과 에이전트가 함께 읽음)에 각각 적으면 어떻게 달라지는지 대비한다. 발표가 고른 것은 파운드리 방식이고, 데모 화면은 그 OSDK·탐색기·앱 빌더 방식을 본떠 직접 구현한 시연용 웹 UI(`Neon · Ontology Lab`)다 — 그래프 탐색, 승인 대기까지 붙은 재배송 실행, WMS/TMS 관제 대시보드가 모두 여기서 나온다. 조작(Action)에 사람 승인·조건 검사·감사 기록이 모델의 정식 구성요소로 들어가 지식 조회에서 실제 업무 실행까지 이어지고, 에이전트는 SQL 대신 미리 정의한 함수(`whereIsIt`·`slaCompliance`·`redeliver`)를 호출하는데 기본 질문용 7개에서 새 질문마다 하나씩 붙어 24개가 됐다는 대목이 실무적으로 가장 쓸모 있다. 데이터는 한 레이어로 모으고 판단은 그 위에서 하되, "남는 것은 질문, 바뀌는 것은 구현"이라는 문장으로 닫는다.
- [AI에게 도메인을 가르치다 두 번 갈아엎은 이야기: LLM Wiki와 RAG 혼합기 (2026)](kurly-llm-wiki-rag%20(2026).md) — 컬리 딜리버리프로덕트 팀이 회사 도메인을 아는 AI를 만들려고 지식베이스 구조를 세 번 바꾸고 두 번 갈아엎은 기록. Karpathy의 LLM Wiki 패턴으로 마크다운 지식을 쌓아 시작해, 키워드 색인 파일 → 본문 임베딩(`sqlite-vec` + `multilingual-e5-small`) → 요약 임베딩 + 본문 FTS5(키워드) 혼합으로 옮겼고, 갈아엎을 때마다 토큰 효율·컨텍스트 누락·잘못된 참조 세 축으로 비교했다. 2단계에서 문서 85%가 512토큰에서 잘리는데도 검색이 된 이유가 '요약 헤딩을 임베딩하고 있었기 때문'이라는 발견이 3단계(한 문서 한 주제 + 요약은 임베딩·약어는 FTS5)의 근거가 됐다. 결국 정교해진 것보다 무엇을 모델에 맡기고 무엇을 사람·도구에 분담할지 경계를 옮긴 작업이었다는 회고로 끝난다.
- [LLM Wiki: A pattern for building personal knowledge bases using LLMs (2026)](karpathy-llm-wiki%20(2026).md) — 질문이 올 때마다 원문에서 조각을 다시 찾고 끝나면 아무것도 남지 않는 RAG와 달리, 사용자와 원문 사이에 LLM이 직접 쓰고 고치는 마크다운 위키를 두어 지식이 복리로 쌓이게 하는 Karpathy의 아이디어 문서. 원문(raw)·위키(wiki)·스키마(schema) 3층으로 나눠 원문은 사람이 고르기만 하고 LLM은 읽기만 하며, 위키의 작성·상호 참조·모순 표시·유지보수는 전부 LLM이 맡는다. Claude Code의 `CLAUDE.md`·Codex의 `AGENTS.md` 같은 스키마 파일이 LLM을 규율 있는 위키 관리자로 만드는 핵심이고, 사람에게는 자료 선택·방향·질문만 남는다.
- [LLM Wiki: 코드를 근거로 스스로 최신화되는 도메인 지식 SSOT 만들기 (2026)](line-llm-wiki-knowledge-ssot%20(2026).md) — LINE Plus 글로벌 이커머스 플랫폼 팀이 MSA에 흩어진 도메인 지식을 코드 기준의 SSOT로 모은 기록. 코드에서 뽑은 스펙과 그 판단 배경을 변경 이력째 보존하는 raw, LLM이 raw를 읽어 현시점에 유효한 도메인 문서로 재구성한 knowledge 두 층 위에 baseline 스펙·PR 변경 스펙 스킬, raw를 knowledge로 옮기는 ingest, 어긋난 곳을 되돌리는 lint를 얹고 PR 병합을 트리거로 GitHub Actions에서 돌려, 사람에게는 모호한 지점 확정과 스펙 변경 PR 리뷰만 남긴 구조를 정리했다.
- [부족한 건 모델이 아니라 팀 문서였다: 팀 공유 지식층 Third Brain 구축기 (2026)](naver-d2-third-brain-team-wiki%20(2026).md) — 알람 대응 에이전트가 팀이 아는 답(삭제된 데이터에 대한 정상 요청, 담당자 변경)을 못 맞힌 원인은 모델 성능이 아니라 팀 지식이 코드·로그·문서 어디에도 없고 사람 머릿속·이슈·메신저·개인 메모 네 곳에 흩어져 있어서라는 진단에서 출발한 NAVER 테크 플랫폼(Observability) 팀의 구축기. Confluence+임베딩보다 문서 220장 규모에서는 git과 grep이 맞다며 마크다운을 강제하는 GitHub Wiki로 옮기고, 라우팅 인덱스·쓰기 컨벤션·지식 페이지(한 문서 한 유형, Diátaxis) 3단 위에 스킬 4개(진입·초기 연결·조회·수정)를 얹어 초안 → 사람 승인 → `push`(Human-in-the-Loop)로 운영했으며, 반년 동안 커밋 800건 가까이가 쌓이는 동안 사람이 새로 지킬 절차는 늘지 않았다. 스킬 유무로 성공률 60% → 100%, 없을 때는 걸리는 시간이 3배였다는 테스트셋 결과도 함께 정리했다.
- [AI에게 일머리 가르치기 ① 지식저장소: AI는 왜 자꾸 그럴듯하게 틀릴까? (2026)](woowahan-ai-knowledge-repo%20(2026).md) — 배달의민족 WMS플랫폼팀이 AI의 “그럴듯하지만 틀린 답”을 지식이 머릿속·슬랙·위키에 흩어진 탓으로 보고 GitLab에 세운 지식저장소 기록. 문서도 코드처럼 줄 단위 이력과 MR 검토를 남기려 위키 대신 GitLab을 골랐고, 소스(작업 기록 전부)와 번들(지금 유효한 지식만 정리한 정본)을 나눠 쌓는다. 배포가 끝나면 AI 에이전트가 정본 수정 MR을 올리고 사람이 승인하며, 문의 107건으로 채점했을 때 “해결+올바른 안내”가 51% → 79%로 올랐다(팀원 10명 커밋 2,124개·캔버스 153장·번들 문서 275장).

## 안 읽음 (12)

- [[UNREAD] 운영자의 시간을 아끼는 AI 에이전트 1부: RCA·Q&A 운영 지식그래프 (2026)](%5BUNREAD%5D%20naver-d2-ops-knowledge-graph%20(2026).md)
- [[UNREAD] 운영자의 시간을 아끼는 AI 에이전트 2부: MCP부터 care-ai 에이전트 설계까지 (2026)](%5BUNREAD%5D%20naver-d2-ops-agent-2-care-ai%20(2026).md)
- [[UNREAD] 뇌를 닮은 세컨드 브레인: 토큰 낭비 없는 RAG (Haema) (2026)](%5BUNREAD%5D%20naver-d2-haema-token-efficient-rag%20(2026).md)
- [[UNREAD] LLM-Augmented Knowledge Graph Construction (2026)](%5BUNREAD%5D%20llm-augmented-knowledge-graph-construction%20(2026).md)
- [[UNREAD] 지식 접근 비용을 0에 가깝게: 사람이 쓰는 위키를 포기한 사내 지식봇 구축기 (2026)](%5BUNREAD%5D%20freewheelin-ai-knowledge-wiki%20(2026).md)
- [[UNREAD] Essential GraphRAG Part 6: LLM으로 지식 그래프 구축 (2026)](%5BUNREAD%5D%20graphrag-llm-knowledge-graph-build%20(2026).md)
- [[UNREAD] 토스 프론트엔드 개발자들이 더 이상 문서를 찾지 않는 이유 (2024)](%5BUNREAD%5D%20toss-frontend-ai-docs%20(2024).md)
- [[UNREAD] Palantir 온톨로지 시스템: 데이터·로직·액션·보안을 한 겹으로 묶는 결정의 그릇 (2026)](%5BUNREAD%5D%20palantir-ontology-system%20(2026).md)
- [[UNREAD] 엔터테인먼트 지능을 여는 지식그래프: Netflix의 RDF 기반 엔터테인먼트 온톨로지 (2025)](%5BUNREAD%5D%20netflix-entertainment-knowledge-graph%20(2025).md)
- [[UNREAD] Uber의 설정 지식그래프: GraphRAG와 MCP로 도메인 간 설정 검증하기 (2025)](%5BUNREAD%5D%20uber-config-knowledge-graph-mcp%20(2025).md)
- [[UNREAD] Airbnb 아이덴티티 그래프 확장기: 사내 지식그래프 인프라로 옮기며 얻은 것 (2026)](%5BUNREAD%5D%20airbnb-unified-knowledge-graph%20(2026).md)
- [[UNREAD] Alaan의 Brain은 왜 거짓말을 했나: 검색 랭킹 버그와 신뢰의 문제 (2026)](%5BUNREAD%5D%20alaan-brain-rag-failure%20(2026).md)
