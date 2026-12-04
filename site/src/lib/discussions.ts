/**
 * 글마다 쌓인 giscus 반응(리액션) 수·댓글 수.
 *
 * 댓글은 저장소 `bo-10000/mandooshelf`의 Discussions, `Announcements` 카테고리에
 * 글 주소(`mandooshelf/{category}/{slug}/`)를 제목으로 만들어진다.
 * giscus 공개 API 는 토큰 없이 읽을 수 있어서, Astro 가 사이트를 빌드할 때 글마다
 * 한 번씩 물어 정적 HTML 에 숫자를 박아 둔다. (브라우저에서는 CORS 로 막혀 있다)
 *
 * 그래서 숫자는 **배포 시점 기준**이다. 글을 새로 올리거나 사이트 코드가 바뀌어
 * 배포가 돌 때마다 최신 값으로 갱신된다.
 *
 * 빌드 중 네트워크가 막히면 `src/data/discussions.json` 에 커밋해 둔 값으로 대체한다.
 * (`GISCUS_COUNTS=off` 로 빌드하면 처음부터 그 파일만 쓴다)
 */
import { GISCUS } from './comments';
import cached from '../data/discussions.json';

export interface DiscussionCounts {
  /** 리액션(👍 ❤️ …) 합계 */
  reactions: number;
  /** 댓글 + 대댓글 합계 */
  comments: number;
}

const API_URL = 'https://giscus.app/api/discussions';
const REQUEST_TIMEOUT_MS = 8000;
/** giscus API 에 동시에 보내는 요청 수 */
const CONCURRENCY = 6;

const EMPTY: DiscussionCounts = { reactions: 0, comments: 0 };
const fallback = cached as Record<string, DiscussionCounts>;

/** 글 주소(pathname) → giscus 토론 제목. giscus 는 앞쪽 `/` 를 뗀 경로를 제목으로 쓴다. */
export function discussionTerm(pathname: string): string {
  return pathname.replace(/^\/+/, '');
}

async function fetchCounts(term: string): Promise<DiscussionCounts | null> {
  const url = new URL(API_URL);
  url.searchParams.set('repo', GISCUS.repo);
  url.searchParams.set('term', term);
  url.searchParams.set('category', GISCUS.category);

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: { accept: 'application/json' },
    });
    // 아직 아무도 열지 않은 글 — giscus 위젯이 처음 열릴 때 토론을 만든다.
    if (response.status === 404) return EMPTY;
    if (!response.ok) return null;

    const data = (await response.json()) as {
      discussion?: { reactionCount?: number; totalCommentCount?: number };
    };
    const discussion = data.discussion;
    if (!discussion) return null;

    return {
      reactions: Math.max(0, Number(discussion.reactionCount ?? 0) || 0),
      comments: Math.max(0, Number(discussion.totalCommentCount ?? 0) || 0),
    };
  } catch {
    return null;
  }
}

async function collect(terms: string[]): Promise<Map<string, DiscussionCounts>> {
  const result = new Map<string, DiscussionCounts>();
  const queue = terms;
  const offline = process.env.GISCUS_COUNTS === 'off';
  let failed = 0;

  const worker = async () => {
    for (let term = queue.shift(); term !== undefined; term = queue.shift()) {
      const fresh = offline ? null : await fetchCounts(term);
      if (!fresh) failed += 1;
      result.set(term, fresh ?? fallback[term] ?? EMPTY);
    }
  };

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker));

  if (failed > 0) {
    console.warn(
      `[discussions] ${failed}/${terms.length}개 글의 반응·댓글 수를 giscus 에서 읽지 못해 커밋된 값으로 채웠습니다.`,
    );
  }

  return result;
}

let pending: Promise<Map<string, DiscussionCounts>> | null = null;

/** 빌드 한 번에 한 번만 물어보고, 같은 결과를 모든 페이지가 나눠 쓴다. */
export function discussionCounts(terms: string[]): Promise<Map<string, DiscussionCounts>> {
  if (!pending) pending = collect([...new Set(terms)]);
  return pending;
}
