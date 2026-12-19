---
title: "DESIGN.md: Google Stitch에서 시작한 에이전트용 디자인 명세"
published_at: "2026-04-10"
added_at: "2026-12-17"
source: "Google Labs · design.md"
url: "https://github.com/google-labs-code/design.md"
tags: [ui-ux, coding-agents, developer-tooling]
status: read
read_at: "2026-12-19"
---

## 한 줄 요약

`DESIGN.md`는 **Google Stitch**에서 프로젝트 간 디자인 규칙을 내보내고 불러오기 위해 만든 형식을 Apache 2.0 오픈소스로 분리 공개한 에이전트용 디자인 명세다. 한 파일 안에 기계가 읽는 **디자인 토큰(YAML)**과 사람이 읽는 **설계 맥락(마크다운 산문)**을 함께 담아, Stitch뿐 아니라 Claude Code·Codex·Cursor 같은 코딩 에이전트도 일관된 UI를 만들도록 돕는다.

## Google Stitch와 DESIGN.md의 탄생

- **Google Stitch에서 시작:** Google Labs는 2025년 5월 Google I/O에서 프롬프트·스케치로 UI와 프론트엔드 코드를 뽑는 **Stitch**(`stitch.withgoogle.com`)를 공개했고, 2026년 3월 무한 캔버스 기반 'vibe design' 개편 때 프로젝트 디자인 시스템을 담는 내부 포맷으로 `DESIGN.md`를 도입했다.
- **만든 이유:** 새 화면이나 프로젝트를 열 때마다 브랜드 색과 톤을 처음부터 다시 설명하지 않고, 프로젝트끼리 디자인 규칙을 그대로 export/import하기 위한 장치였다.
- **오픈소스로 퍼진 계기:** 2026년 3월 말 커뮤니티가 유명 웹사이트(Linear, Stripe, Vercel, Apple 등)의 디자인 시스템을 이 포맷으로 추출해 모은 `VoltAgent/awesome-design-md`가 큰 인기를 얻었다. 이어 2026년 4월 21일 Google Labs가 명세와 CLI 파서·린터 코드(`google-labs-code/design.md`)를 Apache 2.0 오픈소스로 공개하면서 코딩 에이전트 전반의 공용 형식으로 확장됐다.

## DESIGN.md는 어떤 구조인가

### 왜 YAML 토큰과 마크다운 산문을 같이 두나

- "모던하고 깔끔한 느낌" 같은 산문 설명만 있으면 에이전트가 세션마다 색과 폰트를 제멋대로 해석한다.
- 반대로 hex 값과 숫자만 나열하면 그 값이 왜 쓰였는지 맥락이 빠져 예외 상황을 만났을 때 아무 값이나 고른다.
- 그래서 `DESIGN.md`는 **토큰(규범)**과 **산문(이유·적용 방식)**을 한 파일에 묶어, 디자인이 바뀌어도 파일 하나만 고치면 되게 만든다.

### 파일 뼈대와 예시

- 맨 위 `---` YAML frontmatter(또는 섹션 내 `yaml` 블록)에 토큰을 적고, 본문은 `##` 제목의 마크다운 산문으로 설명한다. 산문에는 raw hex 값을 새로 적지 않고 토큰의 역할만 설명한다.

```yaml
---
name: Heritage
colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  tertiary: "#B8422E"
  neutral: "#F7F5F2"
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 3rem
  body-md:
    fontFamily: Public Sans
    fontSize: 1rem
rounded:
  sm: 4px
  md: 8px
spacing:
  sm: 8px
  md: 16px
---
```

- 산문 섹션은 필요한 것만 골라 쓸 수 있지만, 남긴 섹션은 정해진 순서를 따른다:
  1. Overview (`Brand & Style`) → 2. Colors → 3. Typography → 4. Layout → 5. Elevation & Depth → 6. Shapes → 7. Motion & Micro-interaction → 8. Voice & Content Strategy → 9. Components → 10. Do's and Don'ts

### 토큰과 컴포넌트 작성 방식

- 토큰 묶음은 `colors`, `typography`, `rounded`, `spacing`, `motion`, `components` 여섯 가지다. 하위 그룹(`colors.light.surface`)이나 다른 토큰 참조(`{colors.tertiary}`)를 지원해 값을 한 번만 적고 재사용할 수 있다.
- `components` 아래에는 버튼·카드 등의 상태별(`button-primary`, `button-primary-hover`) 속성을 지정하고, 산문에서는 `@components/button.html`처럼 실제 HTML·JSX 컴포넌트 소스를 직접 가리킬 수도 있다.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.sm}"
    padding: 12px
```

## Stitch와 코딩 에이전트에서 쓰는 법

### Stitch ↔ 코드 작업 흐름

- **Stitch → 코드(에이전트):** Stitch 웹이나 MCP에서 디자인 시스템을 `DESIGN.md`로 추출(`design-md` 스킬)해 저장소 루트에 둔다. Claude Code는 `CLAUDE.md`에서 `@DESIGN.md`로 불러오고, Codex는 `AGENTS.md`에서 참조하도록 연결한다.
- **코드 → Stitch:** 이미 짜 둔 React·Next.js·Tailwind 코드에서 `extract-design-md` 스킬로 `.stitch/DESIGN.md`를 뽑아 Stitch에 업로드(`manage-design-system`)하면, 기존 서비스 톤에 맞는 새 화면을 Stitch에서 이어서 생성할 수 있다.

### 공식 에이전트 스킬 (`google-labs-code/stitch-skills`)

- Agent Skills 오픈 표준을 따르기 때문에 Claude Code, Codex, Cursor, Antigravity 등에 한 줄로 설치할 수 있다.
- 설치: `npx skills add google-labs-code/stitch-skills --skill '*'`
- `design-md`: Stitch MCP로 프로젝트 화면 HTML과 테마를 읽어 `DESIGN.md` 생성
- `extract-design-md`: 기존 프론트엔드 코드(`tailwind.config`, CSS 변수, 컴포넌트)를 분석해 `.stitch/DESIGN.md` 추출
- `manage-design-system`: `DESIGN.md`를 Stitch 프로젝트의 디자인 시스템으로 업로드·등록
- `code-to-design`: 정적 HTML 추출 + `extract-design-md` + Stitch 업로드를 한 번에 처리

### CLI로 검증하고 내보내기

`npx @google/design.md` CLI로 파일을 검사하거나 다른 도구 포맷으로 변환할 수 있다.

- `lint`: 깨진 토큰 참조, WCAG 4.5:1 대비 미달, 섹션 순서 오류를 JSON으로 점검 (`npx @google/design.md lint DESIGN.md`)
- `diff`: 두 버전의 토큰 변경과 오류 증감을 비교해 CI 리뷰 게이트로 활용
- `export`: Tailwind v3(`json-tailwind`), Tailwind v4 CSS 변수(`css-tailwind`, `--color-*` 등), W3C DTCG 표준(`dtcg`)으로 내보내기
- `spec`: 명세 자체를 출력해 에이전트 프롬프트에 넣을 때 사용

## 다른 AI 디자인 도구와 비교

- **Google Stitch:** `DESIGN.md`를 네이티브로 읽고 쓰는 중심 도구다. 별도 무한 캔버스(`stitch.withgoogle.com`)와 MCP를 제공해 디자인 시스템을 파일 단위로 옮기기 쉽다.
- **Anthropic Claude Design:** `DESIGN.md` 같은 공개 파일 표준 대신 자체 Design System 아티팩트와 `/design-sync` 흐름을 쓴다. 2026년 12월 14일 단독 사이트(`claude.ai/design`)가 종료되어 Claude 본체 아티팩트로 통합됐고, Claude 대화 및 Claude Code 핸드오프가 강점이다.
- **OpenAI (ChatGPT · Codex):** 자체 시각 디자인 캔버스는 없고, ChatGPT Product Design 플러그인이나 Figma·Canva 연동, Codex의 외부 MCP 캔버스 연결로 대응한다. `DESIGN.md`는 `AGENTS.md`에서 참조하는 방식으로 쓴다.

## 현황 및 참고 자료

- 형식은 여전히 `alpha` 표기지만 **2026년 12월 9일 `v0.5.0`**까지 업데이트되며 Tailwind v4 CSS 변수 내보내기, W3C DTCG 내보내기, `Motion`·`Voice & Content Strategy` 섹션이 추가됐다.
- Google Labs 공식 발표: [Stitch app's DESIGN.md format is now open-source for designers](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) (2026-04-21)
- Google Stitch 서비스 & 명세 문서: [stitch.withgoogle.com](https://stitch.withgoogle.com/) · [DESIGN.md Specification](https://stitch.withgoogle.com/docs/design-md/specification)
- 공식 명세 및 CLI 저장소: [google-labs-code/design.md](https://github.com/google-labs-code/design.md)
- 공식 에이전트 스킬: [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)
- 실제 사이트 기반 예시 모음: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
