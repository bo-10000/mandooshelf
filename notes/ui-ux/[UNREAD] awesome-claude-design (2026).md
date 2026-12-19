---
title: "Awesome Claude Design: DESIGN.md 하나로 Claude Design에 디자인 시스템 세우기"
published_at: "2026-04-18"
added_at: "2026-12-17"
source: "VoltAgent · GitHub"
url: "https://github.com/VoltAgent/awesome-claude-design"
tags: [ui-ux, coding-agents, developer-tooling]
status: unread
---

## 한 줄 요약

Claude Design에 DESIGN.md 한 장을 올리면 색, 타입, 컴포넌트, 미리보기 카드, 실제로 동작하는 UI 킷까지 한 번에 만들어 준다. 이 저장소는 그 재료로 쓸 DESIGN.md 68종을 모아 둔 곳이다. Claude Design은 채팅창에서 화면 하나를 뽑는 도구가 아니라, 프로젝트마다 디자인 시스템을 붙잡아 두는 작업 공간이다. 그래서 이후에 어떤 화면을 요청해도 그 시스템 안에서 나온다. 원문은 DESIGN.md가 Figma 내보내기와 브랜드 가이드라인 PDF 사이의 빈자리를 채운다고 설명한다. 무엇을 쓸지는 알려 주지만 왜인지는 빠진 것이 Figma이고, 사람에게는 통해도 에이전트에게는 너무 느슨한 것이 PDF다. DESIGN.md는 토큰, 규칙, 이유를 한 파일에 담아 그 사이에 선다.

## Claude Design은 무엇인가

- Anthropic의 디자인 작업 공간이다. 채팅창에서 일회용 화면을 생성하는 대신, 프로젝트를 위한 디자인 시스템을 계속 들고 있는다.
- 시스템에는 토큰, 컴포넌트, 실제로 납품할 수 있는 미리보기 자산이 들어간다. 채팅창의 색 견본에서 끝나지 않는다.
- 시작점으로 분위기, 감성, 또는 `DESIGN.md`를 준다. 그러면 색 토큰, 타입 스케일, 버튼, 카드, 내비게이션, 동작하는 UI 킷까지 시스템을 세운다.
- 결과물은 프로젝트의 Design System 리뷰 탭에 정리된 채로 들어가고, 들여다볼 수 있다. 그래서 이후에 요청하는 모든 화면이 시스템 안에 머문다.

## DESIGN.md는 무엇인가

- 브랜드의 시각 언어를 AI 에이전트가 실제로 행동에 옮길 수 있는 형식으로 적은 평문 마크다운 한 장이다.
- 개념은 Google Stitch가 먼저 소개했고, getdesign.md가 비교 가능한 실제 모음으로 만들었다고 원문은 적는다.
- 핵심 아이디어는 토큰, 규칙, 이유를 같은 파일에 두는 것이다.
- Figma 내보내기는 무엇을 쓸지는 알려 주지만 왜 그런지는 건너뛴다.
- 브랜드 가이드라인 PDF는 사람에게 말을 건다. "친근하지만 고급스럽게" 같은 문장은 에이전트에게 너무 느슨하다.
- DESIGN.md는 그 중간이다. 다음 결정을 내릴 만큼 구체적이고, 파일이 다루지 않은 상황을 만났을 때도 시스템 안에 머물 수 있게 이유를 함께 들고 있다.

### AGENTS.md와 무엇이 다른가

- `AGENTS.md`는 코딩 에이전트가 읽고 프로젝트를 어떻게 만드는지를 정한다.
- `DESIGN.md`는 Claude Design이나 Stitch 같은 디자인 에이전트가 읽고 프로젝트가 어떻게 보이고 느껴져야 하는지를 정한다.
- Claude Design은 DESIGN.md를 진실의 원천으로 쓸 수 있다. 하나 건네면 출발 패키지 전체가 나온다.

## 쓰는 흐름

- 먼저 목록에서 마음에 드는 디자인 시스템을 고르고, 미리보기 페이지에서 시스템을 자세히 본 뒤 DESIGN.md를 내려받는다.
- Claude Design에는 두 가지로 넣을 수 있다.
  - 방법 A, 디자인 시스템에서 시작: `claude.ai/design/#org`에서 Create new design system을 누르고, Set up your design system 화면의 Add assets에 DESIGN.md를 올린다.
  - 방법 B, 프로토타입에서 시작: 대시보드에서 새 프로토타입을 만들고 채팅에 DESIGN.md를 첨부한 뒤 "Create a design system from this DESIGN.md"라고 입력한다.
- 어느 쪽이든 Claude가 몇 분 만에 출발 패키지를 만든다.
  - 브랜드 맥락, 보이스, 시각 기반을 담은 `README.md`
  - CSS 변수와 타입 스케일, 유틸리티 클래스를 담은 `colors_and_type.css`
  - 브랜드 폰트가 독점 폰트일 때 대신할 Google Fonts 대체안
  - 색, 타입, 간격, 컴포넌트, 브랜드를 보여 주는 `preview/` 카드들
  - 시스템을 실제 마케팅 페이지에 적용한 동작하는 UI 킷(`index.html`과 컴포넌트들)
  - 다음 프로젝트로 옮겨 쓸 수 있는 스킬 파일 `SKILL.md`

## Claude가 DESIGN.md에서 읽는 아홉 가지

- 1. Visual Theme & Atmosphere: 스캐폴드의 톤, 밀도, 분위기를 잡는 데 읽는다.
- 2. Color Palette & Roles: 의미 있는 이름과 hex로 CSS 변수를 만들 때 읽는다.
- 3. Typography Rules: 타입 스케일을 만들고 Google Fonts 대체안을 고를 때 읽는다.
- 4. Component Stylings: 버튼, 인풋, 카드, 내비게이션을 상태와 함께 만들 때 읽는다.
- 5. Layout Principles: 간격 눈금, 그리드, 여백의 리듬.
- 6. Depth & Elevation: 그림자 토큰과 표면 위계.
- 7. Do's and Don'ts: 새 화면을 만들 때 지키는 가드레일.
- 8. Responsive Behavior: 브레이크포인트, 터치 타깃, 접히는 방식.
- 9. Agent Prompt Guide: 생성되는 `SKILL.md`에 들어갈 재사용 프롬프트.
- 이 아홉 가지가 채워져 있어야 Claude가 색 몇 개를 집어 오는 수준을 넘어, 의도가 분명한 시스템을 만든다고 원문은 말한다.

## 결과를 더 잘 뽑는 요령

- 새 프로젝트에서 시작한다. Claude Design은 시스템을 스캐폴드한 프로젝트에 고정하므로, 프로젝트 중간에 다른 브랜드를 섞으면 토큰이 흐려진다.
- 시스템이 서면 계속 화면을 요청한다. "이제 가격 페이지를 만들어 줘", "빈 상태를 더해 줘" 같은 요청이 자동으로 브랜드 안에 머문다.
- 변형을 요청한다. 라이트·다크, 조밀한·넉넉한, 마케팅용·앱용 같은 갈래를 달라고 하면 기본 토큰에서 깔끔하게 갈라진다.
- `SKILL.md`를 내려받아 자기 스킬 폴더에 두면, 파일을 다시 올리지 않고도 이후 어떤 Claude 프로젝트에서 같은 분위기를 다시 불러낼 수 있다.

## 모아 둔 시스템

- AI·LLM 플랫폼: Claude, Cohere, ElevenLabs, Mistral AI, Ollama, Replicate, RunwayML, Together AI, VoltAgent, xAI 등.
- 개발 도구·IDE: Cursor, Vercel, Warp, Raycast, Superhuman, Expo, Lovable 등.
- 백엔드·데이터베이스·DevOps: Supabase, Sentry, PostHog, MongoDB, HashiCorp, ClickHouse, Sanity, Composio 등.
- 생산성·SaaS: Linear, Notion, Resend, Zapier, Cal.com, Intercom, Mintlify 등.
- 디자인·크리에이티브 도구: Figma, Framer, Webflow, Airtable, Miro, Clay.
- 핀테크·크립토: Stripe, Coinbase, Wise, Revolut, Mastercard, Binance, Kraken.
- 이커머스·리테일: Airbnb, Shopify, Nike, Meta.
- 미디어·소비자 테크: Apple, Spotify, The Verge, WIRED, Pinterest, Uber, SpaceX, NVIDIA, IBM, PlayStation, Vodafone.
- 자동차: BMW, Bugatti, Ferrari, Lamborghini, Renault, Tesla.

## Stitch와 Claude Design은 어떻게 다른가

- Google Stitch는 DESIGN.md를 화면 생성의 입력으로 읽고, 프로젝트를 내보낼 때 그 파일을 zip에 함께 넣어 주는 쪽이다. DESIGN.md가 원래 Stitch에서 시작된 형식이라는 점도 원문이 짚는다.
- Claude Design은 DESIGN.md를 디자인 시스템의 출발점으로 삼아 색·타입·컴포넌트·미리보기·UI 킷을 담은 패키지를 만들어 준다. 결과가 프로젝트의 Design System 리뷰 탭에 남아 다음 화면의 기준이 된다.
- 정리하면 Stitch는 화면을 뽑는 데 파일을 쓰고, Claude Design은 파일로 시스템을 세워 두고 계속 그 위에서 화면을 뽑는다. 어느 쪽이든 재료는 같은 DESIGN.md다.

## 라이선스와 주의

- 저장소는 MIT 라이선스다.
- 저장소에서 링크하는 DESIGN.md 파일은 참조 사이트에서 공개적으로 관찰되는 디자인 패턴에서 착안한 출발점이다. 공식 디자인 시스템이 아니고, 이름이 붙은 회사와 제휴하거나 후원받은 관계도 아니다.
- 상표, 브랜드 이름, 로고, 독점 서체는 각 소유자의 것이고, 저장소는 어느 브랜드의 시각 정체성에 대한 소유권도 주장하지 않는다.
- 이 문서들은 교육과 개발 목적, 곧 Claude Design 같은 AI 에이전트가 일관된 화면을 만들 만큼의 구조화된 맥락을 주기 위해 존재한다.
- 이후 사용이 상표권, 저작권, 브랜드 사용 정책을 지키는지는 쓰는 사람의 책임이다. 애매하면 1대1 복제보다 자기 시스템을 위한 영감으로 쓰라고 원문은 권한다.
