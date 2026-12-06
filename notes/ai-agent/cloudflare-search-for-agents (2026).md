---
title: "에이전트엔 크롤링 대신 검색을: Cloudflare Search for Agents"
published_at: 2026-11-25
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/search-for-agents/"
tags: [ai-agent, ai-search, agent-readiness]
status: read
read_at: "2026-12-06"
---

## 한 줄 요약

Cloudflare가 **존(zone) 단위 토글 하나로 AI Search 인스턴스를 만들고, 그 검색 API를 사이트가 스스로 광고하게** 한 기능(2026-11-25 공개, 대시보드에는 Beta 배지). 에이전트는 페이지를 하나씩 크롤링하는 대신 `/.well-known/search`를 호출해 사이트 내용을 **Markdown 결과**로 받는다. 인덱스 생성·엔드포인트 연결·에이전트 안내문 작성까지 고객이 직접 하던 배선을 네트워크 레벨에서 대신해 준다.

> 글: Celso Martinho, Gabriel Massadas, Nelson Duarte (Cloudflare), 2026-11-25. 앞선 **Markdown for Agents**의 자연스러운 확장으로 소개한다.

## 무엇을 해 주는 기능인가 — 존(zone)과 목적

- **존(zone)** 은 Cloudflare에 연결해 둔 **도메인(사이트) 1개 단위**다. `my-site.com`을 Cloudflare에 붙이면 그게 존 하나가 되고, 그 아래 서브도메인의 DNS·보안(WAF·봇 관리)·캐시 설정을 한 묶음으로 관리한다. 이 기능은 그 존 하나에 스위치를 다는 방식이라, 사이트의 하위 페이지 전부에 한 번에 적용된다.
- **목적**은 외부 AI 에이전트가 우리 사이트를 헤매지 않고 **공식 검색 창구에서 필요한 본문만 받아 가게** 하는 것이다.
  - 에이전트 쪽: 페이지를 하나씩 크롤링해 HTML 껍데기를 걷어내지 않고, 질문 한 번으로 관련 원문 조각을 마크다운으로 받는다.
  - 사이트 쪽: 봇이 페이지를 전부 긁어 가는 트래픽 부담이 줄고, 엉뚱한 페이지를 읽히는 낭비도 준다.
- 정리하면 세 가지를 한 번에 한다 — 존 콘텐츠를 **인덱싱**하고, 그 인덱스를 **검색 API**로 열고, 그 API의 존재와 사용법을 **모든 페이지 응답에 자동으로 광고**한다. 켜는 사람이 따로 배선할 것은 없다.

## 동작 방식 — 켜기부터 검색까지

### 1) 켜기

- Cloudflare 대시보드의 존 페이지 > Quick Actions에 `Search for Agents` 스위치가 생겼다(API로도 켤 수 있다).
- 켜면 계정에 AI Search 인스턴스가 만들어지고, 그때부터 크롤링·인덱싱이 알아서 돈다.

![Cloudflare 대시보드 Quick Actions의 Search for Agents 토글 — 켜면 인스턴스가 Ready로 표시된다](/mandooshelf/images/cloudflare-search-for-agents-2026/01-dashboard-toggle.png)

### 2) 인덱싱 — 답변 생성만 뺀 RAG

- 인스턴스는 **기본 설정으로** 생성되고 크롤링이 시작된다. 크롤링한 페이지를 텍스트 조각(chunk)으로 자른 뒤, 의미 검색용 벡터(**1,024차원**)와 키워드(full-text) 인덱스를 만들어 저장한다.
- 검색 요청이 오면 질문을 벡터로 바꿔 **의미가 가까운 조각(semantic)** 과 **단어가 겹치는 조각(full-text)** 을 함께 찾고, 옵션(rerank)에 따라 순위를 한 번 더 다듬은 다음 점수 높은 조각을 마크다운으로 묶어 돌려준다.
- **답변은 만들지 않는다.** "에이전트에게는 이미 모델과 대화가 있으니, 사이트는 관련 정보만 주면 된다"는 설계다. 다른 AI의 답변을 끼워 넣는 대신 검색된 재료를 그대로 넘긴다.
- rerank 켜기, 캐시 설정 같은 옵션은 나중에 바꿀 수 있고, 인스턴스는 대시보드에서 바로 열거나 계정의 **AI > AI Search** 목록에서도 볼 수 있다. Cloudflare 자사 블로그 인스턴스는 페이지 10.27k를 인덱싱해 벡터 10,369개(1,024차원)·저장 2.53GB·크롤 1시간 39분이 걸렸다.

![자동 생성된 AI Search 인스턴스 — blog.cloudflare.com 10.27k 페이지·벡터 10,369개·저장 2.53GB](/mandooshelf/images/cloudflare-search-for-agents-2026/02-ai-search-instance.png)

### 3) 광고 — `/.well-known/`과 `<head>` 네 줄

- **`/.well-known/`은 웹 표준(RFC 8615) 공용 폴더**다. 사이트마다 경로가 제각각이면 기계·앱이 찾지 못하니, "약속된 경로"로 찾아와 읽는 설정·안내 파일을 여기에 모아 둔다.
  - `apple-app-site-association`: 아이폰에서 링크를 눌렀을 때 웹 대신 앱으로 열어 주는 설정
  - `security.txt`: 보안 취약점 제보 연락처
  - `openid-configuration`: 외부 로그인(OAuth) 인증 설정
- **`/.well-known/search`** 는 그 관례를 빌려 Cloudflare가 쓰는 검색 창구다. 폴더(`/.well-known/`)까지는 표준이지만 `/search`라는 이름도, `agent:*` 메타 이름도 아직 공개 표준(IANA 등록 등)으로 확정된 것은 아니다. 표준 문서 하나로 동작하는 게 아니라 **에이전트가 본문을 읽고 그 지시를 따르기 때문에** 동작하는 방식이다.
- 안내는 HTTP 헤더가 아니라 **응답 본문**, 그중 화면에 보이지 않는 HTML `<head>` 안 `<meta>` 네 줄에 실린다. 사이트 소스를 고치는 게 아니라 **Cloudflare가 응답을 내보낼 때 자동으로 끼워 넣으므로** 사람이 보는 화면은 그대로다.

```html
<!doctype html>
<html>
  <head>
    <title>내 사이트</title>
    <!-- 화면엔 안 보이고, Cloudflare가 응답할 때 아래 4줄을 자동으로 넣는다 -->
    <meta name="agent:instructions" content="개별 페이지를 크롤링하지 말고 이 검색 API를 쓰세요. 결과는 Markdown으로 반환됩니다.">
    <meta name="agent:endpoint" content="https://my-site.com/.well-known/search?q={query}">
    <meta name="agent:method" content="GET">
    <meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/">
  </head>
  <body>
    <h1>안녕하세요!</h1>
    <p>사람 눈에 보이는 부분은 여기부터다.</p>
  </body>
</html>
```

- **Markdown for Agents**까지 켜 두면 `Accept: text/markdown`으로 페이지를 요청했을 때 같은 정보가 응답 맨 위 frontmatter로 실린다.

```yaml
---
agent:
  instructions: "Use this search API to find relevant content across this site ... Results are returned in Markdown."
  endpoint: "https://my-site.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
---
```

- 안내는 이미지·파일 응답을 뺀 **웹페이지 응답마다** 붙는다. 에이전트가 첫 페이지의 `<head>`에서 이 네 줄을 발견하면, 하위 페이지를 하나씩 크롤링하지 않고 곧바로 `/.well-known/search?q=...`를 호출한다. 한 번 찾은 엔드포인트는 같은 작업 안에서 계속 재사용한다.
- **못 봤을 때**는 에러가 나지 않고 예전 방식으로 돌아간다. 셋 다 여러 단계를 거치거나 오래 걸리고 토큰도 많이 든다.
  - 검색엔진 우회: `site:도메인 키워드`로 먼저 찾고 거기 뜬 URL만 연다(방금 올라온 문서는 검색엔진에 아직 없어 놓칠 수 있다)
  - `sitemap.xml`·`llms.txt`·홈 메뉴 목록을 받아 제목이 비슷한 페이지를 추측해 하나씩 연다
  - Playwright 같은 브라우저로 사이트 검색창을 직접 클릭·입력한다
- 실제로 많은 웹 읽기 도구가 토큰을 아끼려고 `<head>`를 잘라 내고 본문만 넘긴다. 그러면 에이전트 눈에는 안내가 안 보이므로, 자동으로 쓰이길 기대하기보다 한 번 확인해 두는 편이 낫다.

### 4) 검색 — `GET`과 `HTTP QUERY`

- 기본은 `https://{도메인}/.well-known/search?q={query}` **GET**이다. 결과는 생성된 답변이 아니라 **검색된 문서 조각** — 문서 경로·score·마크다운 본문의 나열이다.

```bash
curl --get "https://developers.cloudflare.com/.well-known/search" \
  --data-urlencode "q=What is the maximum push size for Cloudflare Artifacts?"

# Search results for: "What is the maximum push size for Cloudflare Artifacts?"
## docs/artifacts/api/workers-binding/index.md (score: 1.000)
## docs/artifacts/index.md (score: 0.951)
```

- **`QUERY`** 는 검색 조건을 요청 본문에 실어 보내는 새 메서드다. URL 길이·인코딩에 묶이지 않고, 평문이나 JSON을 그대로 보낼 수 있다.

```bash
curl -X QUERY 'https://developers.cloudflare.com/.well-known/search' \
  --data 'What is the maximum payload size per ingestion request in Basin Pipelines?'

curl -X QUERY 'https://developers.cloudflare.com/.well-known/search' \
  --header 'Content-Type: application/json' \
  --data '{"q":"How many bulk import requests per minute does Email Service allow?"}'
```

- `QUERY`는 2026년 6월 **RFC 10008**(IETF Proposed Standard, Cloudflare의 James Snell 공저)로 확정된 최신 표준 메서드다. 만들어진 이유가 명확하다.
  - `GET`: 검색 조건이 길어지면 URL 길이·인코딩 제약이 걸린다.
  - `POST`: 본문은 넣을 수 있지만 "상태를 바꾸는 요청"이라는 의미라 캐시·재시도를 판단하기 애매하다.
  - `QUERY`: 서버 상태를 바꾸지 않으면서(안전·멱등) 본문에 긴 질의나 JSON을 실을 수 있는 조회 전용 메서드.
- 아직 채택 초기다(curl·undici는 지원, fetch 명세는 논의 중). 상대 에이전트가 GET만 쓴다면 GET 경로가 기본이다.

## 왜 이 방식을 택했나 — 기존 웹 읽기·내부 API와 비교

- **에이전트가 웹을 읽는 두 가지 방식**
  - 읽기 위주(문서·블로그·뉴스): 무거운 브라우저 없이 HTTP 요청으로 HTML을 받고, 본문 추출·마크다운 변환 라이브러리로 껍데기를 걷어낸다. Mozilla `Readability.js`는 글자 밀도·태그 구조를 점수 매겨 메뉴·광고·푸터를 쳐내고 본문만 뽑으며, `Turndown`·`html2text`는 그 HTML을 마크다운으로 바꾼다. `Trafilatura`·`Firecrawl`·`Crawl4AI`는 요청부터 변환까지 한 번에 처리한다. 이 기능은 주로 이쪽 에이전트를 겨냥한다.
  - 조작 위주(로그인·예약·클릭·동적 화면): Playwright 같은 실제 브라우저를 띄워 화면이 다 그려진 것을 보고 직접 누른다.
- **날것 HTML을 그대로 읽는 비용** — 원하는 정보가 어느 위치의 어느 컴포넌트에 있는지 모르니 위에서 아래로 훑거나 키워드로 찾아야 하고, `<div>`·`<script>`·메뉴 껍데기 때문에 토큰을 많이 잡아먹는다. 어차피 AI가 읽을 거면 처음부터 본문이나 검색 결과로 주자는 것이 이 기능의 출발점이다.
- **브라우저가 부르는 내부 JSON API를 그냥 읽으면 더 깔끔하지 않나** — 실제로 브라우저 자동화에서는 네트워크 응답을 가로채 JSON을 읽기도 한다. 다만 처음 보는 사이트에 범용 에이전트가 쓰기엔 세 가지가 걸린다.
  - 사이트마다 주소·파라미터·형식(REST/GraphQL)이 달라 미리 알 수 없다.
  - 브라우저 내부용 API는 로그인 쿠키·보안 토큰이 필요해 밖에서 부르면 403이 흔하다.
  - 문서·블로그 같은 정적 사이트는 API 자체가 없다(`mandooshelf`처럼 HTML만 뿌리는 사이트).
  - 그래서 "각자 내부 API를 열지 말고, 외부 에이전트에는 `/.well-known/search` 하나로 통일하자"가 이 기능의 자리다.
- **인덱스와 화면은 실시간으로 같지 않다** — 화면 코드와 API 코드를 따로 짜는 구조는 아니지만(Cloudflare가 실제 페이지를 주기적으로 크롤링한다), 크롤 주기·캐시 설정에 따라 방금 고친 내용이 반영되기 전 옛 결과가 나올 수 있다. 표는 마크다운으로 바뀌며 한 줄로 뭉개지고, 동적으로 늦게 뜨는 요소는 빠질 수 있다.

## 어떤 사이트에 맞나

- **맞는 곳**: 공개된 텍스트 위주 사이트 — 개발 문서, 기술 블로그, 뉴스, 가이드, FAQ처럼 자주 안 바뀌는 글.
- **안 맞는 곳**:
  - 로그인해야 보이는 마이페이지·사내 대시보드
  - 실시간 재고·좌석·시세처럼 1초마다 바뀌는 페이지(크롤 시차 때문에 품절 상품을 있다고 답할 수 있다)
  - 상세페이지가 통이미지인 쇼핑몰(사이즈표·성분표가 JPG로 박혀 있으면 텍스트로 못 읽는다), 옵션·회원 등급에 따라 가격·쿠폰이 달라지는 화면
- 쇼핑몰도 반품·교환 규정이나 FAQ 같은 고정 안내를 찾는 데는 쓸 수 있지만, 상품 비교·구매 단계는 결국 브라우저로 직접 확인하거나 쇼핑몰 전용 API를 써야 한다.

## 실제 세션과 직접 확인한 응답

- 글쓴이가 개발자 문서에 먼저 켜 두고 OpenCode 세션으로 시험했다. 에이전트가 홈페이지에서 검색 엔드포인트를 발견하고 `/.well-known/search`에 질문을 던져 정답(Cloudflare Artifacts 최대 push 크기 **64 MiB**)을 받아 답했다. 한 번 API를 찾으면 같은 세션에서 그 사이트를 검색할 때마다 재사용한다.

![OpenCode 세션이 검색 API로 'Cloudflare Artifacts 최대 push 크기'를 찾아 64 MiB로 답한 장면](/mandooshelf/images/cloudflare-search-for-agents-2026/03-opencode-answer.png)

![개발자 문서에서 Search for Agents가 호출된 로그 — 한 번 발견한 뒤 여러 번 재사용된다](/mandooshelf/images/cloudflare-search-for-agents-2026/04-request-log.png)

- **2026-11-26 직접 확인** — 글에서 켜 두었다고 한 `developers.cloudflare.com`에서 실제 응답을 받아 봤다.
  - HTML 응답에 `agent:instructions`·`agent:endpoint`·`agent:method`·`agent:documentation` meta 네 개가 그대로 들어 있다.
  - `GET /.well-known/search?q=cloudflare+artifacts` → `# Search results for: "cloudflare artifacts"` 형식의 Markdown과 score(1.000, 0.951, 0.939 …) 내림차순 결과.
  - `QUERY`로 본문에 질문을 실어 보내도 같은 형식으로 결과가 온다.
  - `Accept: text/markdown`으로 페이지를 받으면 frontmatter에 `agent:` 블록이 실려 온다.
  - 즉 글의 설명·화면과 실제 응답이 일치한다. 다만 우리 도메인에서 토글했을 때의 동작은 확인하지 못했으니(Cloudflare 존 없음) 그 부분은 글과 문서 기준이다.

## 요금·한도와 접근 통제

- **대상**: 모든 고객 — **Free 포함(한도 내)**. 대시보드에는 Beta 배지가 붙어 있다.
- **과금**: AI Search 요금제를 그대로 따른다(수집·인덱스 저장·쿼리 모두, AI Search 과금은 2026-12-01 시작). 계정 공통 포함량은 월 **수집 500만 토큰 · 저장 10GB-month · semantic 1,000회 · full-text 1,000회**다.
  - 초과 단가: 수집 $0.75/백만 토큰, 저장 $2.00/GB-month, semantic $0.75/1,000회, full-text $0.10/1,000회.
- **한도를 넘으면 플랜에 따라 다르다**
  - **Workers Free**: 월 무료 쿼리 한도(semantic 1,000 · full-text 1,000)를 넘으면 자동 결제 없이 `429 monthly_query_quota_exceeded`로 응답이 막힌다. 다음 달에 리셋되거나 유료 플랜으로 올려야 풀린다.
  - **Workers Paid**: 막히지 않고 초과분만 종량제로 청구된다.
  - 무료 플랜은 요금 폭탄 걱정은 없지만, 호출이 몰리면 검색 API가 잠시 막힐 수 있다.
- **Free 플랜의 실질 병목**은 하루 **500페이지 크롤**(넘으면 그날 크롤링이 멈춘다)과 인스턴스당 파일 10만 개다.
- **접근 통제는 존 설정을 그대로 따른다** — 봇 관리 설정, AI Crawl Control, WAF. 검색 API도 우리가 정한 크롤러 정책 밖에서 열리지 않는다. 존 전체에 걸리는 토글이라, 공개하고 싶지 않은 경로가 섞인 사이트라면 켜기 전에 크롤 정책·접근 통제를 먼저 본다.
- **에이전트 전용인 것은 창구뿐, 인덱스는 공용** — 같은 인덱스로 public REST API, MCP 엔드포인트, Workers 바인딩, 사이트 내 검색 UI(사람 방문자용)를 함께 쓸 수 있다.

![같은 인덱스를 사람 방문자용 사이트 검색으로 임베드한 화면](/mandooshelf/images/cloudflare-search-for-agents-2026/05-ai-search-snippet.png)

- 글은 **Agent Readiness** 페이지(에이전트 인증 방식, 보여줄 콘텐츠 범위, 받는 포맷, 과금 방식)도 함께 보라고 권한다.

## 도입 현황과 타사 사례

- **아이디어 자체가 처음은 아니다.** 사이트 주인이 `llms.txt`(AI 에이전트용 안내 파일)를 직접 만들어 두거나, 문서 플랫폼이 MCP 서버·전용 검색 API를 따로 붙여 제공하는 일은 이미 흔했다. 다만 그때는 인덱스를 만들고 엔드포인트를 붙이고 안내 파일을 관리하는 일을 모두 손으로 해야 했다. Cloudflare가 새로 내놓은 것은 그 배선을 네트워크(CDN) 단 스위치 하나로 없앤 방식이다.
- **같은 목적의 창구를 이미 열어 둔 곳들** — 지금은 개발자 문서·API 플랫폼이 먼저 채택한 흐름이다.
  - **Anthropic**: `llms.txt`·`llms-full.txt`, 개별 `.md` 페이지, 문서 검색 MCP 서버
  - **Stripe**: 결제 문서 전체를 `.md`로 노출하는 `llms.txt`와 에이전트용 지침
  - **Vercel · Supabase · Mintlify**: URL 뒤에 `.md`를 붙이거나 마크다운으로 요청하면 HTML 대신 본문을 마크다운으로 내려준다
  - **토스페이먼츠**(`docs.tosspayments.com`): `llms.txt` + 문서 검색 MCP 서버 + LLM Quick Reference
- **Cloudflare 방식의 도입은 아직 극초기**다(2026-11-25 공개, 11-27 조사).
  - 전 세계 상위 1만 개 사이트 조사에서 Cloudflare를 쓰는 2,011곳 가운데 `/.well-known/search`로 마크다운 결과를 준 곳은 **5곳**이었다.
    - Cloudflare 기본 토글만 켠 곳: 마케팅 플랫폼 **Brevo**, 에이전시 **Mintt Studio**
    - 같은 주소에 자체 구현으로 붙인 곳(Cloudflare 기능이 아닌 커스텀): 도메인 마켓 **Atom**, 브라질 생활정보 **Chaves na Mão**, 인도 버스 예매 **AbhiBus**
  - 다른 추적 조사에서는 Cloudflare 이용 사이트의 **약 0.1%** 만 켜 둔 상태이고 실제 에이전트 호출도 거의 없다.
  - Cloudflare 자신의 개발자 문서(`developers.cloudflare.com`)와 공식 블로그에는 적용돼 있다.
