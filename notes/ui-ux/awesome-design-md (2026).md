---
title: "Awesome DESIGN.md: 실제 웹사이트에서 뽑은 DESIGN.md 모음"
published_at: "2026-03-31"
added_at: "2026-12-17"
source: "VoltAgent · GitHub"
url: "https://github.com/VoltAgent/awesome-design-md"
tags: [ui-ux, coding-agents, developer-tooling]
status: read
read_at: "2026-12-19"
---

## 한 줄 요약

실제로 서비스 중인 웹사이트의 디자인 언어를 DESIGN.md 한 장으로 정리해 모아 둔 저장소다. 프로젝트 루트에 한 파일을 떨어뜨리고 AI 에이전트에게 "이렇게 생긴 페이지를 만들어 줘"라고 하면, 그 사이트의 분위기를 따르는 화면이 나온다. 원문은 DESIGN.md를 Figma 내보내기나 JSON 스키마 없이 마크다운 파일 하나로 정의한다고 설명한다. LLM이 가장 잘 읽는 형식이 마크다운이라 파서도 설정도 필요 없다는 것이다. Anthropic, OpenAI, Stripe, Vercel, Linear, Notion, Apple, Tesla까지 카테고리별로 사이트를 모았고, 각 사이트에는 DESIGN.md와 색·타이포·컴포넌트를 눈으로 보는 미리보기 HTML이 함께 있다.

## DESIGN.md는 무엇인가

- AI 에이전트가 읽어서 일관된 화면을 만들게 하는 평문 디자인 시스템 문서다.
- 그냥 마크다운 파일이다. Figma 내보내기도, JSON 스키마도, 별도 도구도 필요 없다. 프로젝트 루트에 넣으면 AI 코딩 에이전트나 Google Stitch가 곧바로 우리 화면이 어떻게 보여야 하는지 이해한다.
- LLM이 가장 잘 읽는 형식이 마크다운이라 파싱하거나 설정할 것이 없다는 것이 원문의 설명이다.
- 이 저장소가 따르는 형식 명세와 Google Stitch 연동 흐름은 [DESIGN.md: 코딩 에이전트에게 시각 정체성을 알려 주는 형식 명세](design-md-format-spec%20(2026).md)에 정리되어 있다.

### AGENTS.md와 무엇이 다른가

- `AGENTS.md`는 코딩 에이전트가 읽고 프로젝트를 어떻게 만드는지를 정한다.
- `DESIGN.md`는 디자인 에이전트가 읽고 프로젝트가 어떻게 보이고 느껴져야 하는지를 정한다.
- 역할이 다르니 둘을 같이 두는 것이 자연스럽다. 만드는 방법과 보이는 방식이 한 파일에 섞이면 둘 다 흐려진다.

## 저장소에 담긴 것

- 실제 웹사이트에서 추출한, 바로 쓸 수 있는 DESIGN.md 파일들이다.
- 보고 싶은 사이트가 있으면 그 사이트의 DESIGN.md를 요청할 수 있다. 나에게만 전달되는 비공개 요청도 받는다.
- 원문은 이 저장소가 GitHub 전체 순위 150위 안에 든 커뮤니티 자료라고 소개한다.

### 카테고리와 예시

- AI·LLM 플랫폼: Anthropic, Claude, OpenAI, Gemini, Perplexity, LangChain, Mistral AI, Hugging Face, Ollama, Midjourney, ElevenLabs, v0, xAI, VoltAgent 등.
- 개발 도구·IDE: Cursor, Vercel, GitHub, GitLab, Raycast, Replit, Retool, Storybook, Superhuman, Svelte, Tailwind CSS, Vite, Warp, Bitbucket 등.
- 백엔드·데이터베이스·DevOps: Supabase, Snowflake, Sentry, Prisma, PlanetScale, PostHog, MongoDB, Netlify, Mixpanel, Docker, Databricks, ClickHouse, CircleCI 등.
- 생산성·SaaS: Linear, Notion, Loom, Resend, Todoist, Zapier, Cal.com, GitBook, Intercom, Gamma, monday.com, SAP 등.
- 디자인·크리에이티브 도구: Figma, Framer, Webflow, Airtable, Miro, Sketch, Dribbble 등.
- 핀테크·크립토: Stripe, Coinbase, Wise, Revolut, Ramp, Mercury, Square, PayPal, Mastercard, Chase, Binance, Kraken 등.
- 이커머스·리테일: Airbnb, Shopify, Nike, Starbucks, Saint Laurent 등.
- 미디어·소비자 테크: Apple, Spotify, The Verge, WIRED, Pinterest, Uber, SpaceX, NVIDIA, IBM, PlayStation, Oura, Threads 등.
- 엔터프라이즈·컨설팅: Deloitte, McKinsey, Palantir.
- 자동차: BMW, BMW M, Bugatti, Ferrari, Lamborghini, Renault, Tesla.
- 레트로 웹: 1990년대 웹에서 뽑은 시리즈로 Dell 1996, Nintendo 2001 같은 파일이 있다. 그 시대 화면을 재현하고 싶을 때 쓴다.

### 파일마다 들어 있는 구성

- 모든 파일이 Stitch의 DESIGN.md 형식에 섹션을 더한 아홉 가지 구성을 따른다.
- 1. Visual Theme & Atmosphere: 분위기, 밀도, 디자인 철학.
- 2. Color Palette & Roles: 의미 있는 이름, hex 값, 기능상의 역할.
- 3. Typography Rules: 폰트 패밀리와 전체 위계.
- 4. Component Stylings: 버튼, 카드, 인풋, 내비게이션과 각 상태.
- 5. Layout Principles: 간격 눈금, 그리드, 여백의 리듬.
- 6. Depth & Elevation: 그림자 체계와 표면 위계.
- 7. Do's and Don'ts: 지켜야 할 것과 피해야 할 패턴.
- 8. Responsive Behavior: 브레이크포인트, 터치 타깃, 접히는 방식.
- 9. Agent Prompt Guide: 색 빠른 참조와 바로 쓰는 프롬프트.
- 사이트마다 `DESIGN.md`(에이전트가 읽는 시스템), `preview.html`(색 견본, 타입 스케일, 버튼, 카드를 보여 주는 카탈로그), `preview-dark.html`(같은 카탈로그를 어두운 표면으로) 세 파일이 있다.

## 쓰는 방법

- 사이트 하나의 `DESIGN.md`를 프로젝트 루트로 복사한다.
- AI 에이전트에게 그 파일을 쓰라고 알려 준다. 그게 전부다.
- 파일이 마크다운 한 장이라 코드처럼 git에 넣고 리뷰할 수 있고, 디자인을 바꾸면 diff로 남는다.

## 원문이 강조하는 지점

- 이 저장소의 파일은 표면적인 색 견본이 아니라 분석한 패턴, 토큰, 규칙을 담는다. 그래서 결과물이 그럴듯한 수준을 넘어 일관된 화면으로 나온다는 것이 원문의 주장이다.
- 미리보기 HTML이 함께 있는 이유는 파일을 쓰기 전에 눈으로 확인하라는 뜻이다. 숫자만 보고 고르면 실제 화면에서의 느낌을 놓치기 쉽다.

## 기여와 라이선스

- 기존 파일을 고치는 기여를 받는다. 틀린 색, 빠진 토큰, 약한 설명을 바로잡는 식이다.
- 이상한 점은 이슈로 알리고, PR을 열기 전에 먼저 이슈로 의논해 유지보수자 피드백을 받으라고 안내한다.
- 저장소는 MIT 라이선스다.
- DESIGN.md 파일은 공개된 웹사이트에서 추출한 디자인 시스템 문서이고, 있는 그대로 제공되며 보증하지 않는다. 추출한 토큰은 공개적으로 보이는 CSS 값이다.
- 저장소는 어느 사이트의 시각 정체성에 대한 소유권도 주장하지 않는다. 이 문서들은 AI 에이전트가 일관된 화면을 만들도록 돕기 위해 존재한다.
