---
title: "DESIGN.md: 코딩 에이전트에게 시각 정체성을 알려 주는 형식 명세"
published_at: "2026-04-10"
source: "Google Labs · design.md"
url: "https://github.com/google-labs-code/design.md"
tags: [ui-ux, coding-agents, developer-tooling]
status: read
read_at: "2026-12-19"
---

## 한 줄 요약

Google Labs가 공개한 DESIGN.md는 **Google Stitch에서 프로젝트 간 디자인 규칙을 내보내고 불러오기 위해 만든 형식**을 오픈소스로 떼어낸 에이전트용 디자인 명세다. 한 파일 안에 기계가 읽는 디자인 토큰(YAML)과 사람이 읽는 설계 이유(마크다운 산문)를 같이 담는다. 토큰은 정확한 값을 주고, 산문은 그 값이 왜 그런지와 어떻게 적용해야 하는지를 알려 준다. 명세에는 파일 구조, 토큰 스키마, 섹션 순서, 모르는 값을 만났을 때의 처리 규칙이 들어 있고, `lint` `diff` `export` `spec` 네 가지 CLI 명령이 함께 온다. 2026년 4월에 공개됐고 지금은 alpha 버전이다.

## Stitch에서 시작해 에이전트 표준이 된 배경

- **출발점은 Google Stitch다.** Google Labs는 2025년 5월 Google I/O에서 프롬프트·스케치로 UI와 프론트엔드 코드를 생성하는 **Stitch**를 처음 공개했고, 2026년 3월 무한 캔버스 기반의 'vibe design' 개편 때 프로젝트 디자인 시스템을 담는 내부 포맷으로 `DESIGN.md`를 도입했다.
- 매번 새 화면이나 프로젝트를 시작할 때마다 브랜드 색과 톤을 처음부터 다시 설명하지 않고, 프로젝트끼리 디자인 규칙을 그대로 export/import하기 위한 장치였다.
- **Stitch 밖으로 퍼진 계기:** 2026년 3월 말 커뮤니티에서 유명 웹사이트(Linear, Stripe, Vercel, Apple 등)의 디자인 시스템을 이 포맷으로 뽑아 모은 `VoltAgent/awesome-design-md`가 큰 인기를 얻었다. 이어 2026년 4월 21일 Google Labs가 `DESIGN.md` 명세를 Apache 2.0 오픈소스로 분리 공개하면서, Claude Code·Cursor·Codex 같은 코딩 에이전트도 함께 쓰는 공용 형식으로 자리 잡았다.

## 왜 토큰과 산문을 한 파일에 둘까

- "모던하고 깔끔한 느낌" 같은 산문 설명만으로는 사람끼리는 통해도 에이전트에게는 매번 다른 해석을 낳는다. 세션이 바뀌면 팔레트도 타입 스케일도 잊고 그럴듯한 기본값으로 돌아간다.
- 반대로 숫자나 hex 값만 잔뜩 적어 두면 그 값이 왜 그런지, 어디에 써야 하는지를 모른다. 파일에 없는 상황을 만나면 판단하지 못하고 아무 값이나 고른다.
- 그래서 `DESIGN.md`는 두 층을 한 파일에 묶어 둔다.
  - **토큰(YAML)은 규범이다.** 색·글자·모서리·간격 같은 값은 토큰이 정하고, 에이전트는 그 값을 그대로 쓴다.
  - **산문(마크다운)은 맥락이다.** 각 `##` 섹션이 그 토큰을 어떻게 적용해야 하는지, 어떤 태도를 유지해야 하는지를 설명한다.
- 두 층이 한 파일에 있으면 디자인 변경이 파일 하나의 수정으로 끝나고 값과 이유가 어긋나지 않는다.

## 파일의 뼈대

### YAML 토큰 층

- 파일 맨 위 `---` 펜스 사이의 frontmatter에 넣거나, 각 `##` 섹션 안에 yaml 코드 블록으로 끼워 넣는다.
- 형식은 이름표 붙은 값의 묶음이다. `colors` 아래 `primary`, `typography` 아래 `h1`처럼 이름을 붙이고 값을 적는다.
- 공식 예시의 Heritage라는 시스템은 이렇게 시작한다.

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
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 0.75rem
rounded:
  sm: 4px
  md: 8px
spacing:
  sm: 8px
  md: 16px
---
```

- 이 파일을 읽은 에이전트는 딥잉크 헤드라인을 Public Sans로, 따뜻한 라임스톤 배경 위에, Boston Clay 색 버튼으로 화면을 만든다.

### 마크다운 산문 층

- `##` 제목으로 나뉜 설명 글이다. 색이 어떤 분위기를 만드는지, 타이포가 어떤 위계를 갖는지, 컴포넌트를 어떻게 조립하는지를 적는다.
- 산문에 hex 값을 새로 적으면 안 된다. 값은 토큰에만 있고, 산문은 그 토큰을 가리키며 이유를 말한다.

## 토큰 스키마

- 최상위 키는 `name`(필수), `version`(선택, 현재 값은 `alpha`), `description`(선택), `omitted`(선택, 의도적으로 뺀 섹션 목록)이다.
- 값 묶음은 `colors`, `typography`, `rounded`, `spacing`, `motion`, `components` 여섯 가지다.
- 각 묶음 아래에 하위 그룹을 만들 수 있다. 예를 들어 `colors.light` 아래에 `surface`를 두면 점 표기 `colors.light.surface`로 부른다.

### 값의 종류

- Color: CSS 색이면 무엇이든 된다. hex, `rgb()`, `oklch()`, 이름 있는 색 모두 허용한다.
- Dimension: 숫자와 단위. `48px`, `-0.02em`처럼 쓴다.
- Duration: 숫자와 `ms`. `100ms`, `250ms`.
- Token Reference: `{colors.primary}`처럼 다른 토큰을 가리키는 값이다. 값을 한 번만 적고 여러 곳에서 재사용하게 해 준다.
- Typography: `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`을 담는 객체.
- Motion: `duration`, `delay`, `timingFunction`을 담는 객체.

## 섹션은 정해진 순서로

- 산문 섹션은 `##` 제목을 쓰고, 빼도 되지만 남긴 섹션은 아래 순서를 지켜야 한다.
- 1. Overview (별칭 Brand & Style)
- 2. Colors
- 3. Typography
- 4. Layout (별칭 Layout & Spacing)
- 5. Elevation & Depth (별칭 Elevation)
- 6. Shapes
- 7. Motion & Micro-interaction (별칭 Motion)
- 8. Voice & Content Strategy
- 9. Components
- 10. Do's and Don'ts
- 순서를 어기면 lint가 경고한다. 읽는 쪽이 같은 순서로 훑을 수 있게 하려는 규칙이다.

## 컴포넌트 토큰

- `components` 아래에 컴포넌트 이름을 두고, 그 밑에 속성을 적는다. 쓸 수 있는 속성은 `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width` 여덟 가지다.
- 버튼 예시는 배경을 `{colors.tertiary}`, 글자를 `{colors.on-tertiary}`, 모서리를 `{rounded.sm}`, 여백을 `12px`로 지정한다.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.tertiary-container}"
```

- hover, active, pressed 같은 상태는 관련 있는 이름으로 별도 항목을 만든다.
- Components 산문에서는 `@components/button.html` 같은 인라인 코드로 외부 파일을 가리킬 수 있다. HTML 템플릿이나 JSX 컴포넌트 소스를 그때그때 읽으라는 뜻이다.
- 명세에 없는 사용자 정의 섹션이나 토큰도 삭제하지 않고 그대로 보존한다(중복 키·중복 제목만 오류 처리).

## Stitch와 코딩 에이전트 활용법

### Stitch ↔ 코드 작업 흐름

- **Stitch → 코드(에이전트):** Stitch 웹이나 MCP에서 디자인 시스템을 `DESIGN.md`로 추출(`design-md` 스킬)해 코드 저장소 루트에 둔다. Claude Code는 `CLAUDE.md`에서 `@DESIGN.md`로 불러오고, Codex는 `AGENTS.md`에서 참조하도록 연결해 UI 일관성을 유지한다.
- **코드 → Stitch:** 반대로 이미 짜 둔 React·Next.js·Tailwind 코드에서 `stitch-skills`의 `extract-design-md` 스킬로 `.stitch/DESIGN.md`를 뽑은 뒤 Stitch에 업로드(`manage-design-system`)하면, 기존 서비스 톤에 맞는 새 화면을 Stitch에서 이어서 생성할 수 있다.

### 공식 에이전트 스킬 (`google-labs-code/stitch-skills`)

- Agent Skills 오픈 표준을 따르기 때문에 Claude Code, Codex, Cursor, Antigravity 등에 한 줄로 설치해 쓸 수 있다.
- 설치 명령어: `npx skills add google-labs-code/stitch-skills --skill '*'`
- `design-md`: Stitch MCP로 프로젝트 화면 HTML과 테마를 읽어 `DESIGN.md`를 생성한다.
- `extract-design-md`: 기존 프론트엔드 소스(`tailwind.config`, CSS 변수, 컴포넌트)를 분석해 `.stitch/DESIGN.md`로 추출한다.
- `manage-design-system`: 뽑아 둔 `DESIGN.md`를 Stitch 프로젝트의 디자인 시스템으로 업로드·등록한다.
- `code-to-design`: 정적 HTML 추출 + `extract-design-md` + Stitch 업로드를 한 흐름으로 묶어 기존 앱을 Stitch 프로젝트로 옮긴다.

### CLI와 내보내기 활용

`npx @google/design.md` CLI로 파일을 검증하거나 다른 도구 포맷으로 바로 변환할 수 있다.

- `lint`: 깨진 토큰 참조, WCAG 4.5:1 대비 미달, 섹션 순서 오류 등을 JSON으로 점검한다. (`npx @google/design.md lint DESIGN.md`)
- `diff`: 두 버전의 토큰 변경과 오류 증감을 비교해 CI 리뷰 게이트로 활용한다.
- `export`: Tailwind v3(`json-tailwind`), Tailwind v4 CSS 변수(`css-tailwind`, `--color-*` 등), W3C DTCG 표준(`dtcg`)으로 내보낸다.
- `spec`: 명세 자체를 출력해 에이전트 프롬프트에 넣을 때 쓴다.

## 다른 AI 진영은 어떻게 대응하나

- **Google Stitch:** `DESIGN.md`를 네이티브로 읽고 쓰는 중심 도구다. 별도 웹 캔버스(`stitch.withgoogle.com`)와 MCP를 제공해, 외부 도구로 디자인 시스템을 파일 단위로 옮기기 쉽다.
- **Anthropic Claude Design:** `DESIGN.md` 같은 외부 공개 파일 표준 대신 자체 Design System 아티팩트와 `/design-sync` 흐름을 쓴다. 2026년 12월 14일 단독 사이트(`claude.ai/design`)가 종료되어 Claude 본체 아티팩트로 통합됐고, Claude 대화 및 Claude Code 핸드오프가 강점이다.
- **OpenAI (ChatGPT · Codex):** 자체 시각 디자인 캔버스는 없고, ChatGPT Product Design 플러그인이나 Figma·Canva 연동, Codex의 외부 MCP 캔버스 연결로 대응한다. `DESIGN.md`는 `AGENTS.md`에서 참조하는 방식으로 쓴다.

## 지금 상태 및 참고 레퍼런스

- DESIGN.md 형식은 여전히 `alpha` 표기지만 **2026년 12월 9일 `v0.5.0`**까지 업데이트됐다.
- 초기 스펙 대비 **Tailwind v4 CSS 변수 내보내기(`css-tailwind`)**, **W3C DTCG 내보내기(`dtcg`)**, 그리고 **`Motion & Micro-interaction` · `Voice & Content Strategy` 섹션**이 추가됐다.
- 라이선스는 Apache 2.0이고, 저장소는 2026년 4월 10일 만들어졌다. 2026년 12월 기준 별이 3만 개를 넘는다.
- Google Stitch가 `DESIGN.md`를 네이티브로 읽고 쓰는 중심 도구이며, 다른 코딩 에이전트들은 `stitch-skills`나 `CLAUDE.md`/`AGENTS.md` 참조를 통해 연동한다.

### 참고 자료

- Google Labs 공식 발표: [Stitch app's DESIGN.md format is now open-source for designers](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) (2026-04-21)
- Google Stitch 서비스 & 명세 문서: [stitch.withgoogle.com](https://stitch.withgoogle.com/) · [DESIGN.md Specification](https://stitch.withgoogle.com/docs/design-md/specification)
- 공식 명세 및 CLI 저장소: [google-labs-code/design.md](https://github.com/google-labs-code/design.md)
- 공식 에이전트 스킬(`extract-design-md`, `design-md`, `code-to-design`): [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)
- 실제 사이트 기반 예시 모음: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
