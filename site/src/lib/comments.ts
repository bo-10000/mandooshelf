/**
 * giscus(댓글·리액션) 설정.
 *
 * 댓글은 GitHub Discussions에 쌓인다. 그래서 아래 세 가지가 먼저 준비돼야 화면에 나타난다.
 *  1. 저장소 `bo-10000/mandooshelf`의 Discussions 켜기
 *  2. giscus 앱(https://github.com/apps/giscus)을 이 저장소에 설치
 *  3. 댓글을 모을 Discussion 카테고리의 이름·ID 확인
 *
 * `category`/`categoryId`가 비어 있으면 `commentsReady`가 false가 되어 글 아래에
 * 아무것도 그리지 않는다. 3번이 끝나면 아래 두 값을 채우고 배포하면 된다.
 */
export const GISCUS = {
  repo: 'bo-10000/mandooshelf',
  /** GraphQL `repository(owner: "bo-10000", name: "mandooshelf") { id }` */
  repoId: 'R_kgDOV0ae6Q',
  /** 댓글을 모을 Discussion 카테고리 이름. 예: 'Announcements' */
  category: 'Announcements',
  /** 같은 카테고리의 ID. 예: 'DIC_kwDOV0ae6c4C...' */
  categoryId: 'DIC_kwDOV0ae6c4DMo9B',
  /** 글마다 고유한 URL 경로로 토론을 찾는다. */
  mapping: 'pathname',
  strict: '0',
  reactionsEnabled: '1',
  emitMetadata: '0',
  inputPosition: 'top',
  lang: 'ko',
} as const;

/** 저장소·카테고리 ID가 모두 채워졌을 때만 댓글을 그린다. */
export const commentsReady = Boolean(GISCUS.repoId && GISCUS.category && GISCUS.categoryId);
