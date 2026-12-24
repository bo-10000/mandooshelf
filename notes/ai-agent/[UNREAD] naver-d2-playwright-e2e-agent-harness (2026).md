---
title: "AI가 쓴 코드, 누가 검증하나?: AI 에이전트를 위한 Playwright E2E 테스트 하네스 구축하기"
published_at: "2026-06-15"
added_at: "2026-12-24"
source: "NAVER D2"
url: "https://d2.naver.com/helloworld/6811215"
tags: [ai-agent, coding-agents, developer-tooling, workflow]
status: unread
---

## 한 줄 요약

NAVER FINANCIAL 금융FE **정회원** 님이 NAVER Engineering Day 2026(5월)에서 발표한 32분 세션이다. AI 에이전트로 코드를 빨리 만들게 되자(머지된 PR 1.5배) 병목은 **만드는 일이 아니라 검증하는 일**로 옮겨 갔다. 팀은 **Playwright** 기반 E2E(브라우저를 실제로 띄워 사용자처럼 클릭해 보는) 테스트를 **에이전트가 직접 짜고 고치고 검증하는 하네스**로 만들었다. 핵심은 테스트 코드를 **"읽으면 사용자 명세, 돌리면 검증"인 한 벌의 문장**으로 보고, Playwright 공식 에이전트(Planner·Generator·Healer)에게 **AGENTS.md·e2e-testing.md·인증/초기화 유틸**로 맥락을 줘 **자가개선 루프**를 닫은 것이다. 지난 5개월 동안 37개 라우트·8개 spec, 평균 2분 46초 실행, 안정 브랜치 기준 **flaky 0**을 유지했다. 다만 발표는 "이 루프 하나면 끝"이 아니라, **무엇을 테스트할지·모킹·테스트 데이터 같은 여덟 가지는 아직 사람의 직관이 필요한 영역**이라고 못 박는다.

> 세션 영상의 슬라이드와 시연 화면을 직접 확인해 정리했습니다. 음성 설명을 받아 적은 것은 아니므로 슬라이드에 없이 말로만 지나간 내용은 빠져 있을 수 있습니다. 발표 중간의 화면은 사내 코드·화면이라 일부만 옮겼습니다.

## 1. 왜 E2E 테스트일까

- 2026년, "딸깍"의 시대다. 그런데 에이전트가 "Next.js 업그레이드 완료했습니다!"라고 해도, 실제로 해 보면 뒤로가기에서 기존 기능이 깨져 있다.
- 코딩은 빨라졌다. 같은 사람·같은 코드베이스에서 AI 도입 전 9개월 머지된 PR 227개가 도입 후 9개월 **348개(1.5배)** 가 됐다.
- Boris Cherny(Claude Code, Anthropic)의 말을 인용한다. **"Claude에게 자기 작업을 검증할 수단을 줘라. 이건 늘 결과를 2~3배 끌어내는 방법이었다."**
- 에이전트가 브라우저를 직접 조작하게 하는 도구(Playwright MCP, 브라우저 에이전트, 확장 프로그램)도 있다. 마크다운으로 관리하고 재사용할 수 있지만 **느리고, 비싸고, 비결정적**이다. 그래서 **결정론적 코드**가 필요했다.

### 단위 테스트로는 안 될까

- 팀은 이미 vitest·react-testing-library 기반 유닛 테스트(미들웨어, GetServerSideProps, 상품 핵심 로직, 리액트 컴포넌트)를 갖고 있었고 각 컴포넌트는 모두 정상이었다.
- 그런데 실제로 돌려 보면 데이터 형식이 어긋나고, 상태가 넘어오지 않고, 특정 환경에서 API 호출이 실패한다. **AI가 만든 작업물의 오류는 대부분 컴포넌트 경계의 결함**이다.
- Kent C. Dodds의 **Testing Trophy**: 아래(정적 검사, 유닛)는 싸고 빠르지만 확신이 작고, 위(E2E)로 갈수록 비용은 들지만 확신이 커진다.

![Kent C. Dodds의 Testing Trophy — Static, Unit, Integration, End to End로 갈수록 비용과 확신이 커진다](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/01-testing-trophy.webp)

### 실제 브라우저에서 사용자처럼 검증한다

- Vitest는 "함수가 도나"를 본다. 예를 들어 한도조회 버튼을 눌렀을 때 **핸들러가 호출됐나, 인자가 맞나, 상태가 갱신됐나**를 확인한다.
- Playwright는 "사용자가 쓸 수 있나"를 본다. `/loan` 페이지로 가서, 그 버튼을 봤고, 클릭했고, 다음 화면으로 넘어갔는지를 실제 Chromium으로 확인한다.

![Playwright — /loan 페이지에서 한도조회 버튼을 누르면 한도조회 결과가 보이는지를 사용자 레벨에서 검증](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/02-playwright-user-level.webp)

- 이렇게 쓴 테스트 코드는 **돌리면 검증, 읽으면 명세**다(Spec-as-Code). "사용자가 /loan 페이지에서 한도조회 버튼을 누르면 한도조회 결과가 보인다"가 코드로 적혀 있고, 코드가 바뀌면 명세도 같이 바뀐다. 이 성질이 뒤에 나오는 자가개선 루프의 핵심이 된다.

![테스트 코드가 사용자 명세 그 자체 — 돌리면 검증, 읽으면 명세인 같은 코드의 두 얼굴](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/03-spec-as-code.webp)
- Playwright는 실패할 때 풍부한 리포트를 남긴다. 사람은 HTML 리포트의 trace viewer로 실행 단계·DOM·네트워크·콘솔을 따라갈 수 있고, 같은 내용이 **구조화된 JSON(results.json)** 으로도 남아 에이전트가 실패 원인을 짚고 수정안을 낼 수 있다.

![풍부한 리포트를 사람은 HTML로, 에이전트는 구조화된 JSON으로 같은 데이터를 본다](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/04-report-to-agent.webp)

## 2. 무엇을 테스트할까 — Critical User Flows

- 대상은 6년차 Next.js 엔터프라이즈 코드베이스(약 17만 줄 TypeScript/TSX, 220+ 페이지, 바빴던 달 234 PR)다. 전부 테스트하는 건 비현실적이라 **가장 중요한 사용자 워크플로우**부터 골랐다.
- 대출 홈 → 약관 동의 → 휴대폰 인증 → 본인 확인 → 결과 조회 → 상품 목록 → 상품 상세 … 흐름을 따라간다.
- 지난 5개월 동안 구축한 결과: **37개 라우트**, **flaky 0**(안정 브랜치 기준 29회 성공), 평균 실행 시간 **2분 46초**(8 spec / 4 worker 병렬).

![(2026년 5월 현재) 대출 신청 흐름 — 37 라우트, 0 Flaky, 2m 46s 평균 실행 시간](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/05-critical-user-flows.webp)

## 3. 테스트 코드, 어떻게 짜나 — Codegen과 정리

- Playwright 공식 도구 **Codegen**으로 브라우저에서 클릭하면 코드가 생성된다. 명령은 `npx playwright codegen --save-har=tmp/codegen-session.har -o tmp/codegen-output.spec.ts <주소>`.
- 생성된 코드는 한 덩어리의 평면 호출(51줄), HAR 라우팅, 상태 초기화 없음 등 그대로 쓰기 어렵다. **에이전트가 기존 e2e 컨벤션을 학습해** `test.step`으로 나누고, 인증 픽스처와 상태 초기화를 붙이고, type-check·lint·실제 실행으로 검증한 뒤 tmp를 정리한다.

![Codegen 직후의 평면 코드(51줄)를 에이전트가 컨벤션에 맞는 step·픽스처 구조로 정리한 전후](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/06-codegen-cleanup.webp)

- "AI가 짤 수는 없을까?" — Playwright가 공개한 **공식 에이전트 3개**(`npx playwright init-agents --loop=claude`)가 있다.
  - **Planner** — 코드를 탐색하고 테스트 계획서를 쓴다
  - **Generator** — 계획서를 기반으로 테스트 코드를 쓰고 라이브로 검증한다
  - **Healer** — 실패한 테스트를 진단하고 수정한다

![Playwright 공식 에이전트 3개 — Planner, Generator, Healer. 독립적으로도 순차적으로도 루프 안에서도 돈다](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/07-three-agents.webp)

- 그런데 이 셋만 설치하면 알아서 되지 않았다. 에이전트는 인증 setup 절차를 건너뛰고, 익숙한 API 오류(`detailCode "90"`)를 찾지 못해 헤매고, 테스트 계정 사용법을 몰라 매번 사람을 불렀다. **코드베이스의 테스트 전략·도메인 지식·프로젝트 구조에 대한 맥락이 없어서**다.

### 신입 개발자를 온보딩하듯, 맥락과 환경을 준다

- **AGENTS.md** — 서비스가 무엇이고 어떤 흐름으로 이뤄지는지, 에이전트가 가장 먼저 읽는 코드베이스 진입 안내서(핵심 플로우·상품별 분기, 인증/접근 제어 구조, 도메인 용어 사전)
- **e2e-testing.md** — 테스트 작성·실행 가이드. 실행, 환경(baseURL), 시나리오별 테스트 계정, 인증 캐시와 만료 처리까지 흩어져 있던 룰을 한 곳에
- **테스트 유틸 & 헬퍼** — 반복되는 동작은 함수로. 인증(`getAuthState`), 초기화(`resetUserStatus`), prefill(`prefillToPage`)

![테스트 코드 딸-깍 작성을 위한 준비물 — AGENTS.md, e2e-testing.md, 테스트 유틸 & 헬퍼](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/08-harness-prep.webp)

- 환경이 준비되면 Planner가 코드를 탐색해 계획서를 쓰고, Generator가 계획서를 보고 테스트 코드를 쓴다. 시연에서는 `/n/mortgage` 지역검색 회귀를 잡는 계획서(사전 조건·단계·critical assertions)에서 e2e spec이 만들어졌다.

### 테스트 간 중복을 줄이는 두 가지

- **Prefill API** — 테스트마다 반복되는 사전 단계(약관 동의 → 휴대폰 인증)를 UI로 다시 밟지 않고, **각 테스트가 검증할 갈래의 시작점에서 출발**하도록 API 한 번으로 상태를 세팅한다. Playwright 공식 문서의 "테스트는 서로 고립되어야 한다"는 원칙을 지키려는 선택이다.

![Prefill API — 약관 동의·휴대폰 인증 같은 공통 사전 단계를 API 한 번으로 대신해 테스트를 갈래의 시작점에서 출발시킨다](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/09-prefill-api.webp)

- **외부 의존 차단(Mocking)** — 네이버 인증서, 홈택스 전자증명서, 모바일 앱 연동 같은 외부 의존은 그대로 두면 느려지고 남의 변동에 우리 테스트가 흔들린다. "여러분이 통제할 수 있는 것만 테스트하세요"라는 Playwright 문서의 원칙대로 **브라우저는 `page.route`로, 서버(SSR/BFF)는 E2E 환경변수로** 고정 응답을 준다.

![외부 의존 차단 — 브라우저는 page.route로, 서버는 E2E 환경변수로 고정 응답 분기](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/10-mocking.webp)

- 간헐적 실패를 예방하려고 **PR을 머지하기 전, 작성 단계에서** 잡는다. 하드 대기(`waitForTimeout`) 금지 → `expect` auto-wait, 클래스·인덱스 대신 역할·이름 같은 시맨틱 셀렉터.

## 4. 실패하면 Healer가 고친다

- 실패하면 Healer 에이전트가 고친다. 자동 생성되는 `test-results/` 아티팩트(error-context.md, 실패 시점 스크린샷, trace.zip, video)를 보고, Playwright MCP/CLI와 `playwright-trace` 스킬로 진단한 뒤, 동등한 요소로 셀렉터를 바꾸는 식으로 패치하고, 통과할 때까지 다시 실행한다.

![실패 → 진단 → 패치 → 성공. Healer가 보는 test-results 아티팩트와 쓰는 도구](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/11-healer-artifacts.webp)

- PR을 올리면 CI가 검증한다. 에이전트가 작업물을 푸시 → Pull Request(머지 전 게이트) → GitHub Actions에서 e2e 실행 → PR 코멘트와 trace.zip 아티팩트 → 실패하면 **같은 Healer**가 자기 PR의 trace를 진단한다. Actions의 테스트 결과와 아티팩트를 받아 디버깅·수정까지 한 번에 하는 커스텀 `e2e-debug` 스킬도 붙였다.

![PR을 올리면 CI가 검증한다 — 에이전트 → Pull Request → CI e2e → PR 코멘트·trace → Healer → 다시 작업으로 도는 사이클](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/12-ci-loop.webp)

## 5. 자가개선 루프 닫기

- 작업을 검증할 수단이 있고, 기능에 대한 가이드가 있고, 에이전트가 피드백을 받으며 자기 작업을 스스로 개선한다 — **자가개선 루프(Self-Improvement Loop)**. "자가개선 루프를 만들 수 있느냐가 **에이전트에게 어디까지 일을 맡길 수 있는지**를 가르는 기준"이다.
- Birgitta Böckeler의 글을 빌려 두 부품을 설명한다.
  - **가이드(feedforward)** — 행동 전에 주는 명세·규칙·컨벤션(AGENTS.md, 스킬, MCP, 룰, LSP)
  - **센서(feedback)** — 행동 후 결과를 자동으로 검증해 교정 신호를 돌려주는 것(테스트, 린터, 타입 체커, AI 코드 리뷰)

![자가개선 루프의 두 부품 — 행동 전 가이드(feedforward)와 행동 후 센서(feedback)](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/13-self-improvement-loop.webp)

- 여기서 **Playwright가 결정론적 Evaluator** 자리에 들어간다. Anthropic의 Evaluator-Optimizer 패턴에서 LLM 평가기를 **싸고·결정론적이고·빠른** Playwright로 바꾸는 것이다. 테스트 코드는 가이드이자 센서다 — 실행하면 센서, 읽으면 가이드.

![Playwright를 결정론적 Evaluator로 — Evaluator-Optimizer 루프의 판정 자리에 Playwright가 들어간다](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/14-evaluator-optimizer.webp)

- 완성된 워크플로우. **LOCAL**(에이전트가 운전하는 자가개선 루프: Playwright codegen, Planner·Generator·Healer, Playwright MCP/CLI)에서 작업하고 → PUSH → **REMOTE**(PR 게이트: GitHub Actions, Playwright Test, AI 코드 리뷰) → PASS면 Ready to Merge, FAIL이면 아티팩트를 받아 다시 LOCAL로.

![에이전트 워크플로우 — LOCAL 작업·검증 ↔ REMOTE CI 검증, PASS면 Ready to Merge](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/15-agent-workflow.webp)

## 6. 한 번 만들면 영원히 잘 돌까

- 아니다. 남는 여덟 가지 질문이 있다. **무엇을 테스트할 것인가 / 테스트 커버리지는 어디까지 / 어떤 데이터·도구를 에이전트에게 줄까 / 도메인 지식을 어떻게 인코딩 / 테스트의 모킹은 어떻게 / 테스트 데이터 격리는 / CI 게이트 전략은 / 배포 프로세스는.**
- 이 영역은 **AI가 처음부터 잘할 수 없는 영역이고, 아직 사람의 직관이 필요**하다. Andrej Karpathy의 말을 인용한다. **"사고는 위임할 수 있어도, 이해는 위임할 수 없습니다."** 맥락을 모르는 에이전트에게 문제가 생겼을 때 우리가 감당할 수 있는지 묻는다.

## 7. 그래서 우리가 하는 일

1. **자가개선 루프 설계** — Planner는 화면을 둘러보고 계획서, Generator는 계획서를 보고 Playwright 코드, Healer는 실패 trace를 보고 자동 수정, CI는 PR마다 검증하고 trace 업로드
2. **에이전트에게 도구와 맥락 제공** — AGENTS.md에 도메인 지식과 컨벤션, e2e 가이드에 작성 패턴과 안티패턴, MCP·스킬로 호출할 외부 도구
3. **모델이 바뀌면 하네스도 진화** — 자동화되는 보강(모델이 똑똑해진 만큼), 새로운 위험(더 어려운 일을 맡김), 사람의 새 자리(더 높은 도메인 결정)

![그래서 우리가 하는 일 — 자가개선 루프 설계, 도구와 맥락 제공, 모델이 바뀌면 하네스도 진화](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/16-what-we-do.webp)

- 한 번 짜고 끝이 아니라 **함께 자라는 시스템을 설계하는 일**, 그것이 하네스 엔지니어링이다.
- 세 줄 요약: **테스트 코드는 실행할 수 있는 센서인 동시에 에이전트에게 주는 명세 문서**이고, 그렇게 테스트 코드를 구축해 두면 **에이전트는 스스로 코드를 작성하고 개선하는 자가개선 루프**를 돌게 되며, 에이전트가 그 루프를 잘 돌도록 **그 환경을 구축하는 하네스 엔지니어링이 우리의 역할**이다.

![오늘 발표 세 줄 요약 — 센서이자 명세 문서인 테스트 코드, 자가개선 루프, 하네스 엔지니어링](/mandooshelf/images/naver-d2-playwright-e2e-agent-harness/17-summary.webp)
