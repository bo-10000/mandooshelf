/**
 * 카테고리별 '읽는 순서 · 소분류' 가이드.
 *
 * 통합 검색(`/search/`)에서 그 카테고리를 골랐을 때만 필터 아래·목록 위에 접이식으로 붙는다.
 * 글이 늘어나도 "무엇부터 읽지"를 매번 다시 고민하지 않게, 소분류 몇 갈래와 그 안의 순서만 적어 둔다.
 * knowledge 는 2026-12-13 부터 지식을 어떤 형태로 남기느냐(Source)를 기준으로 갈래를 나눈다 —
 * LLM Wiki(문서 편찬·유지) · 원본 직접 검색·RAG(원본 유지·탐색) · 온톨로지·지식그래프(개체·관계).
 * 갈래에는 그 형태의 원형과 대표 구현, 뚜렷이 다른 지점이 있는 글만 넣고 나머지는 목록에만 둔다.
 * (`notes/knowledge/README.md` 의 읽는 순서와 같은 목록을 유지한다.)
 *
 * 글은 `category` + `slug` 로 찾는다. 슬러그는 파일명에서 `[UNREAD] ` 접두사를 떼고 만든 값이라
 * 읽음 처리로 파일명이 바뀌어도 링크가 그대로 남는다. (`lib/notes.ts` 의 `slugify` 참고)
 * 그래서 새 글을 넣거나 읽음 처리할 때 이 파일은 건드리지 않아도 된다.
 *
 * 다른 카테고리에 같은 가이드를 붙이려면 `CATEGORY_GUIDES` 에 항목 하나만 더 넣으면 된다.
 */

export interface CategoryGuideItem {
  /** 폴더 id — knowledge · recommendation · ai-agent … */
  category: string;
  /** URL 슬러그 (파일명에서 `[UNREAD] `와 괄호를 뺀 값, 예: `kurly-llm-wiki-rag-2026`) */
  slug: string;
  /** 목록에서 알아보기 쉽게 줄인 이름 — 링크 글자로 쓴다. */
  label: string;
  /** 이 자리에서 이 글을 왜 읽는지 한 줄 */
  point: string;
}

export interface CategoryGuideGroup {
  /** ① ② ③ */
  no: string;
  title: string;
  /** 갈래의 성격 한 줄 (괄호 안에 들어가던 설명) */
  note: string;
  items: CategoryGuideItem[];
}

export interface CategoryGuide {
  category: string;
  /** 카테고리 표기 — 토글 문구에 쓴다. (지식·온톨로지 읽는 순서 · 소분류 보기) */
  title: string;
  /** 펼쳤을 때 맨 위에 붙는 한 줄 */
  summary: string;
  groups: CategoryGuideGroup[];
  /** 이 카테고리 밖에 있는, 같이 보면 좋은 글 — 없으면 생략한다. */
  extras?: { title: string; items: CategoryGuideItem[] };
}

export const CATEGORY_GUIDES: Record<string, CategoryGuide> = {
  knowledge: {
    category: 'knowledge',
    title: '지식·온톨로지',
    summary:
      '지식을 어떤 형태로 남기느냐로 나눈 세 갈래입니다. ①은 LLM이 마크다운 위키를 써 두고 계속 고쳐 나가는 방식으로, grep만으로 시작해 자동 갱신·벡터 검색으로 넓어집니다. ②는 위키를 따로 만들지 않고 문서·코드·Slack 같은 원본을 그대로 찾아 쓰는 방식, ③은 개체와 관계를 구조로 엮어 "왜 그렇게 연결되는가"까지 다루는 방식입니다.',
    groups: [
      {
        no: '①',
        title: 'LLM Wiki (문서 편찬·유지형)',
        note: '원문을 LLM이 읽어 위키로 쌓는다 — grep에서 자동 갱신·벡터 검색으로',
        items: [
          {
            category: 'knowledge',
            slug: 'karpathy-llm-wiki-2026',
            label: 'Karpathy LLM Wiki',
            point: 'RAG 대신 LLM이 직접 쓰고 관리하는 위키 — 이 갈래 전체의 원형',
          },
          {
            category: 'knowledge',
            slug: 'naver-d2-third-brain-team-wiki-2026',
            label: 'NAVER D2 Third Brain',
            point: 'GitHub Wiki를 `git pull`·`grep`으로 읽는 완성형 — 스킬 4개와 사람 승인 절차',
          },
          {
            category: 'knowledge',
            slug: 'woowahan-ai-knowledge-repo-2026',
            label: '배민 ① 지식저장소',
            point: '작업 기록(소스)과 지금 유효한 지식(번들)을 나눠, 배포가 끝나면 AI가 정본 수정 MR을 올린다',
          },
          {
            category: 'knowledge',
            slug: 'line-llm-wiki-knowledge-ssot-2026',
            label: 'LINE LLM Wiki SSOT',
            point: '코드를 근거로 도메인 문서를 스스로 최신화 — PR이 올 때마다 갱신하고 `lint`로 어긋남을 잡는다',
          },
          {
            category: 'knowledge',
            slug: 'kurly-llm-wiki-rag-2026',
            label: '컬리 LLM Wiki + RAG',
            point: '위키가 커지자 검색을 붙인 기록 — 요약 임베딩 + `FTS5`로 두 번 갈아엎은 과정',
          },
        ],
      },
      {
        no: '②',
        title: '원본 직접 검색 · RAG (원본 유지·탐색형)',
        note: '위키를 새로 편찬하지 않는다 — 색인·권한·인용이 관건',
        items: [
          {
            category: 'knowledge',
            slug: 'imweb-knowledge-db-gom-2026',
            label: '아임웹 Knowledge DB GOM',
            point: 'Slack·Jira·Notion·코드를 CLI 한 입구로 직접 조회 — 13년치 기억을 작업 전에 먼저 본다',
          },
          {
            category: 'knowledge',
            slug: 'silicon2-domain-knowledge-mcp-gateway-2026',
            label: '실리콘투 도메인 지식 MCP',
            point: '요약 위키 없이 원본 900건을 5,420청크로 색인 — 권한은 검색 전에 막고 호출은 모두 감사',
          },
          {
            category: 'knowledge',
            slug: 'cerebras-enterprise-knowledge-base-2026',
            label: 'Cerebras 지식베이스',
            point: 'Slack·코드·문서를 한 테이블에 — 네 가지 검색 신호와 MCP로 하루 1만 5천 질문',
          },
          {
            category: 'knowledge',
            slug: 'alaan-brain-rag-failure-2026',
            label: 'Alaan Brain',
            point: '검색이 조용히 틀리면 에이전트는 자신 있게 없다고 답한다 — 랭킹 버그를 쫓은 기록',
          },
        ],
      },
      {
        no: '③',
        title: '온톨로지 · 지식그래프 (개체·관계 구조형)',
        note: '개체·관계·행동을 모델로 — 조회를 넘어 판단과 실행까지',
        items: [
          {
            category: 'knowledge',
            slug: 'naver-d2-ontology-2026',
            label: 'NAVER D2 온톨로지',
            point: '질문 하나에서 대상·속성·관계·조작 네 요소를 뽑아 세우는 입문 — 화면 데모까지',
          },
          {
            category: 'knowledge',
            slug: 'palantir-ontology-system-2026',
            label: 'Palantir 온톨로지 시스템',
            point: '객체·링크·액션에 데이터·로직·보안을 겹친 원형 — 왜 온톨로지가 "결정의 그릇"인가',
          },
          {
            category: 'knowledge',
            slug: 'llm-augmented-knowledge-graph-construction-2026',
            label: 'Lowell Knowledge Graph',
            point: 'LLM으로 그래프를 채우는 원칙 — LLM은 후보를 내고 코드가 심판한다',
          },
          {
            category: 'knowledge',
            slug: 'uber-config-knowledge-graph-mcp-2025',
            label: 'Uber 설정 지식그래프',
            point: '개체·관계로 도메인 간 설정을 커밋 전에 검증하고, 같은 그래프를 MCP로 연다',
          },
          {
            category: 'knowledge',
            slug: 'naver-d2-ops-knowledge-graph-2026',
            label: 'NAVER D2 운영 지식그래프',
            point: '운영 문의에서 원인·조치를 뽑아 그래프로 — 증상이 아니라 원인이 같은 사례를 찾는다',
          },
        ],
      },
    ],
  },
};
