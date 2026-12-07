/**
 * 카테고리별 '읽는 순서 · 소분류' 가이드.
 *
 * 통합 검색(`/search/`)에서 그 카테고리를 골랐을 때만 필터 아래·목록 위에 접이식으로 붙는다.
 * 글이 늘어나도 "무엇부터 읽지"를 매번 다시 고민하지 않게, 소분류 몇 갈래와 그 안의 순서만 적어 둔다.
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
  /** 이 카테고리 밖에 있는, 같이 보면 좋은 글 */
  extras: { title: string; items: CategoryGuideItem[] };
}

export const CATEGORY_GUIDES: Record<string, CategoryGuide> = {
  knowledge: {
    category: 'knowledge',
    title: '지식·온톨로지',
    summary:
      '위로 갈수록 가볍게 시작하고, 아래로 갈수록 관계와 추론으로 들어갑니다. ①은 위키와 git만으로 오늘 시작할 수 있는 이야기, ②는 그 위키가 커져서 검색이 필요해질 때, ③은 "왜 그렇게 연결되는가"까지 묻기 시작할 때 보면 됩니다.',
    groups: [
      {
        no: '①',
        title: '팀 위키 · grep / 인덱스 기반',
        note: 'Vector DB 없이 시작하는 실전형',
        items: [
          {
            category: 'knowledge',
            slug: 'karpathy-llm-wiki-2026',
            label: 'Karpathy LLM Wiki',
            point: 'RAG 대신 LLM이 직접 쓰고 유지하는 위키 — 이 갈래 전체의 원형이 된 패턴',
          },
          {
            category: 'knowledge',
            slug: 'woowahan-ai-knowledge-repo-2026',
            label: '배민 ① 지식저장소',
            point: 'AI가 왜 그럴듯하게 틀리는지, 문제를 지식 저장소로 정의한 출발점',
          },
          {
            category: 'knowledge',
            slug: 'naver-d2-third-brain-team-wiki-2026',
            label: 'NAVER D2 Third Brain',
            point: '220장 팀 위키·스킬 4개·`worktree` 운영 — grep 기반의 완성형',
          },
          {
            category: 'knowledge',
            slug: 'line-llm-wiki-knowledge-ssot-2026',
            label: 'LINE LLM Wiki SSOT',
            point: '코드를 근거로 문서를 스스로 최신화하는 SSOT 구조',
          },
        ],
      },
      {
        no: '②',
        title: '위키 + Vector DB · RAG 확장형',
        note: '동의어·대규모 사내 지식 대응',
        items: [
          {
            category: 'knowledge',
            slug: 'kurly-llm-wiki-rag-2026',
            label: '컬리 LLM Wiki + RAG 혼합기',
            point: '`sqlite-vec` + `FTS5` 혼합으로 두 번 갈아엎은 과정',
          },
          {
            category: 'knowledge',
            slug: 'freewheelin-ai-knowledge-wiki-2026',
            label: '프리윌린 AI 위키',
            point: '갱신 94% 자동화 + QMD 벡터 인덱싱',
          },
          {
            category: 'knowledge',
            slug: 'imweb-knowledge-db-gom-2026',
            label: '아임웹 Knowledge DB GOM',
            point: '13년 치 회사 기억을 모은 사내 지식 DB — 작업 전 맥락 조회까지',
          },
          {
            category: 'knowledge',
            slug: 'silicon2-domain-knowledge-mcp-gateway-2026',
            label: '실리콘투 도메인 지식 MCP 게이트웨이',
            point: '`BGE-M3` + `pgvector` + `FTS5` 하이브리드가 사내 표준이 된 과정',
          },
          {
            category: 'knowledge',
            slug: 'toss-frontend-ai-docs-2024',
            label: '토스 박씨·실록봇',
            point: '문서를 찾지 않게 만든 사내 검색·봇 — 쓰는 일과 묻는 일의 순환',
          },
        ],
      },
      {
        no: '③',
        title: '온톨로지 · 지식그래프(GraphRAG)',
        note: '관계망·추론 단계',
        items: [
          {
            category: 'knowledge',
            slug: 'naver-d2-ontology-2026',
            label: 'NAVER D2 온톨로지',
            point: '온톨로지 구축에서 활용까지 — 개념을 먼저 잡는 글',
          },
          {
            category: 'knowledge',
            slug: 'naver-d2-ops-knowledge-graph-2026',
            label: 'NAVER D2 운영 지식그래프',
            point: '운영자 시간을 아끼는 그래프 기반 에이전트 (RCA·Q&A)',
          },
          {
            category: 'knowledge',
            slug: 'llm-augmented-knowledge-graph-construction-2026',
            label: 'Lowell Knowledge Graph',
            point: 'LLM으로 지식그래프 구축하기 — LLM Proposes, Code Decides',
          },
          {
            category: 'knowledge',
            slug: 'graphrag-llm-knowledge-graph-build-2026',
            label: '임프런 GraphRAG Part 6',
            point: '그래프 RAG 파이프라인 구현 — 엔티티·관계 추출부터 검증까지',
          },
        ],
      },
    ],
    extras: {
      title: '참고',
      items: [
        {
          category: 'recommendation',
          slug: 'toss-securities-graph-rag-2026',
          label: '토스증권 그래프 RAG',
          point: '추천·검색에서의 GraphRAG 적용 사례 — 금융 온톨로지 위 서브그래프 탐색',
        },
      ],
    },
  },
};
