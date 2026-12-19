---
title: "DESIGN.md: 코딩 에이전트에게 시각 정체성을 알려 주는 형식 명세"
published_at: "2026-04-10"
source: "Google Labs · design.md"
url: "https://github.com/google-labs-code/design.md"
tags: [ui-ux, coding-agents, developer-tooling]
status: unread
---

## 한 줄 요약

Google Labs가 공개한 DESIGN.md는 **Google Stitch에서 프로젝트 간 디자인 규칙을 내보내고 불러오기 위해 만든 형식**을 오픈소스로 떼어낸 에이전트용 디자인 명세다. 한 파일 안에 기계가 읽는 디자인 토큰(YAML)과 사람이 읽는 설계 이유(마크다운 산문)를 같이 담는다. 토큰은 정확한 값을 주고, 산문은 그 값이 왜 그런지와 어떻게 적용해야 하는지를 알려 준다. 명세에는 파일 구조, 토큰 스키마, 섹션 순서, 모르는 값을 만났을 때의 처리 규칙이 들어 있고, `lint` `diff` `export` `spec` 네 가지 CLI 명령이 함께 온다. 2026년 4월에 공개됐고 지금은 alpha 버전이다.

## Stitch에서 시작해 에이전트 표준이 된 배경

- **출발점은 Google Stitch다.** Google Labs는 2025년 5월 Google I/O에서 프롬프트·스케치로 UI와 프론트엔드 코드를 생성하는 **Stitch**를 처음 공개했고, 2026년 3월 무한 캔버스 기반의 'vibe design' 개편 때 프로젝트 디자인 시스템을 담는 내부 포맷으로 `DESIGN.md`를 도입했다.
- 매번 새 화면이나 프로젝트를 시작할 때마다 브랜드 색과 톤을 처음부터 다시 설명하지 않고, 프로젝트끼리 디자인 규칙을 그대로 export/import하기 위한 장치였다.
- **Stitch 밖으로 퍼진 계기:** 2026년 3월 말 커뮤니티에서 유명 웹사이트(Linear, Stripe, Vercel, Apple 등)의 디자인 시스템을 이 포맷으로 뽑아 모은 `VoltAgent/awesome-design-md`가 큰 인기를 얻었다. 이어 2026년 4월 21일 Google Labs가 `DESIGN.md` 명세를 Apache 2.0 오픈소스로 분리 공개하면서, Claude Code·Cursor·Codex 같은 코딩 에이전트도 함께 쓰는 공용 형식으로 자리 잡았다.

### Stitch와 코딩 에이전트를 잇는 작업 흐름

- **Stitch → 코드(에이전트):** Stitch 웹이나 MCP에서 디자인 시스템을 `DESIGN.md`로 추출(`design-md` 스킬)해 코드 저장소 루트에 둔다. Claude Code는 `CLAUDE.md`에서 `@DESIGN.md`로 불러오고, Codex는 `AGENTS.md`에서 참조하도록 연결해 UI 일관성을 유지한다.
- **코드 → Stitch:** 반대로 이미 짜 둔 React·Next.js·Tailwind 코드에서 `stitch-skills`의 `extract-design-md` 스킬로 `.stitch/DESIGN.md`를 뽑은 뒤 Stitch에 업로드(`manage-design-system`)하면, 기존 서비스 톤에 맞는 새 화면을 Stitch에서 이어서 생성할 수 있다.

### 공식 에이전트 스킬 (`google-labs-code/stitch-skills`)

- Agent Skills 오픈 표준을 따르기 때문에 Claude Code, Codex, Cursor, Antigravity 등에 한 줄로 설치해 쓸 수 있다.
- 설치 명령어: `npx skills add google-labs-code/stitch-skills --skill '*'`
- `design-md`: Stitch MCP로 프로젝트 화면 HTML과 테마를 읽어 `DESIGN.md`를 생성한다.
- `extract-design-md`: 기존 프론트엔드 소스(`tailwind.config`, CSS 변수, 컴포넌트)를 분석해 `.stitch/DESIGN.md`로 추출한다.
- `manage-design-system`: 뽑아 둔 `DESIGN.md`를 Stitch 프로젝트의 디자인 시스템으로 업로드·등록한다.
- `code-to-design`: 정적 HTML 추출 + `extract-design-md` + Stitch 업로드를 한 흐름으로 묶어 기존 앱을 Stitch 프로젝트로 옮긴다.

## 다른 AI 진영은 어떻게 대응하나

- **Google Stitch:** `DESIGN.md`를 네이티브로 읽고 쓰는 중심 도구다. 별도 웹 캔버스(`stitch.withgoogle.com`)와 MCP를 제공해, 외부 도구로 디자인 시스템을 파일 단위로 옮기기 쉽다.
- **Anthropic Claude Design:** `DESIGN.md` 같은 외부 공개 파일 표준 대신 자체 Design System 아티팩트와 `/design-sync` 흐름을 쓴다. 2026년 12월 14일 단독 사이트(`claude.ai/design`)가 종료되어 Claude 본체 아티팩트로 통합됐고, Claude 대화 및 Claude Code 핸드오프가 강점이다.
- **OpenAI (ChatGPT · Codex):** 자체 시각 디자인 캔버스는 없고, ChatGPT Product Design 플러그인이나 Figma·Canva 연동, Codex의 외부 MCP 캔버스 연결로 대응한다. `DESIGN.md`는 `AGENTS.md`에서 참조하는 방식으로 쓴다.

## 산문만으로는 왜 부족한가

- "모던하고 깔끔한 느낌" 같은 설명은 사람끼리는 통해도 에이전트에게는 매번 다른 해석을 낳는다. 세션이 바뀌면 팔레트도 타입 스케일도 잊고 그럴듯한 기본값으로 돌아간다.
- 반대로 값만 잔뜩 적어 두면 그 값이 왜 그런지, 어디에 써야 하는지를 모른다. 파일에 없는 상황을 만나면 판단하지 못하고 아무 값이나 고른다.
- DESIGN.md는 그래서 두 층을 한 파일에 둔다.

### 토큰과 산문이 한 파일에 있는 이유

- **토큰은 규범이다.** 색·글자·모서리·간격 같은 값은 토큰이 정하고, 에이전트는 그 값을 그대로 쓴다.
- **산문은 맥락이다.** 각 `##` 섹션이 그 토큰을 어떻게 적용해야 하는지, 어떤 태도를 유지해야 하는지를 설명한다.
- 두 층이 떨어져 있으면 값과 이유가 어긋난다. 한 파일에 두면 디자인 변경이 파일 하나의 수정으로 끝난다.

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

## 모르는 내용을 만났을 때

- 명세는 소비자(에이전트나 도구)가 예외를 어떻게 다룰지까지 정해 둔다.
- 모르는 섹션 제목은 지우지 말고 그대로 둔다.
- 모르는 이름의 색·타이포·모션 토큰도 값이 유효하면 받아들인다.
- 그룹으로 묶인 토큰은 점으로 이은 경로로 펼친다.
- 평면 이름과 그룹 이름이 같은 경로에서 부딪히면 오류로 보고 충돌하는 토큰을 거부한다.
- 모르는 컴포넌트 속성은 경고를 남기고 받아들인다.
- 산문의 외부 `@` 참조는 보존하고, 필요할 때 그 파일을 읽어 해석한다.
- 지원하지 않는 파일 형식의 fragment는 무시하고 파일 전체를 쓴다. 깨진 참조로 보지 않는다.
- 섹션 제목이 중복되거나 최상위 YAML 키가 중복되면 오류로 보고 파일을 거부한다.

## CLI 네 가지

- 모든 명령은 파일 경로 대신 `-`를 주면 표준 입력을 읽는다. 출력 기본값은 JSON이다.

### lint

- 구조가 명세에 맞는지 검사한다. 깨진 토큰 참조, WCAG 대비 미달, 구조적 문제를 JSON으로 돌려준다.
- `npx @google/design.md lint DESIGN.md`
- 오류가 있으면 종료 코드 1, 없으면 0이다.
- 출력 예시는 컴포넌트 `button-primary`의 글자색과 배경색 대비가 15.42:1로 WCAG AA를 통과한다는 info 한 건과, errors 0 / warnings 1 / infos 1 요약이다.

### diff

- 두 버전을 비교해 토큰이 추가·삭제·수정된 것과 findings의 변화, regression 여부를 알려 준다.
- 예시 출력은 `colors`에 `accent`가 추가되고 `tertiary`가 수정됐으며, 오류·경고 수는 그대로라 `regression: false`라는 식이다.
- 뒤 파일에서 오류나 경고가 늘면 종료 코드 1이다. 리뷰 게이트로 쓰라는 뜻이다.

### export

- 토큰을 다른 형식으로 내보낸다.
- `json-tailwind`는 Tailwind v3의 `theme.extend` 설정 객체를 만든다.
- `css-tailwind`는 Tailwind v4의 `@theme { ... }` 블록을 CSS 변수와 함께 만든다.
- `tailwind`는 `json-tailwind`의 별칭이다.
- `dtcg`는 W3C Design Tokens Format Module 형식이다.
- 내보내기는 성공하면 0, 형식 이름이 틀리거나 내보내기 오류면 1, 입력 파일을 못 읽으면 2를 돌려준다.

### spec

- 형식 명세 자체를 마크다운이나 JSON으로 출력한다. 에이전트 프롬프트에 명세를 넣고 싶을 때 쓴다.
- `--rules`를 붙이면 lint 규칙 표를 덧붙이고, `--rules-only`는 규칙 표만 출력한다.

### Windows에서 생기는 함정

- 실행 파일 이름이 `design.md`라서, 윈도우에서는 `.md` 확장자가 마크다운 파일 연결과 부딪힌다. 출력이 없거나 편집기가 열릴 수 있다.
- 이때는 점이 없는 별칭을 쓴다. `npx -p @google/design.md designmd lint DESIGN.md`
- `ENOVERSIONS` 오류는 대개 npm이 공개 레지스트리를 보지 못하는 설정 문제다. `.npmrc`의 `registry`, 사내 미러, `@google` 스코프 설정을 확인한다.

## lint가 보는 11가지 규칙

- `broken-ref` (오류): 풀리지 않는 토큰 참조, 모르는 컴포넌트 하위 토큰, 깨졌거나 범위를 벗어난 외부 `@` 참조.
- `missing-primary` (경고): 색은 정의했는데 `primary`가 없다. 에이전트가 임의로 하나 만든다.
- `contrast-ratio` (경고): 컴포넌트의 배경·글자 쌍이 WCAG AA 기준 4.5:1에 못 미친다.
- `orphaned-tokens` (경고): 색 토큰을 정의했지만 어떤 컴포넌트도 참조하지 않는다.
- `token-summary` (정보): 섹션별 토큰 개수를 요약한다.
- `missing-sections` (정보): 다른 토큰이 있는데 spacing이나 rounded 섹션이 없다.
- `missing-typography` (경고): 색은 있는데 타이포 토큰이 없다. 에이전트가 기본 폰트를 쓴다.
- `section-order` (경고): 섹션이 정해진 순서를 벗어났다.
- `unknown-key` (경고): 최상위 키가 스키마 키의 오타처럼 보인다. `colours:`를 `colors:`로 잡아 준다. 사용자 정의 확장 키는 조용히 넘긴다.
- `token-like-ignored` (경고): 모르는 최상위 키의 값이 hex 색, 폰트 이름, 길이처럼 토큰 같다. 빠졌거나 철자가 틀렸다는 신호다.
- `omitted-rules` (정보): `omitted` 설정에 모르는 섹션이나 중복 섹션이 있는지 본다.

## 다른 도구로 내보내기

- 토큰 형식은 W3C Design Token Format에서 영감을 받았다. 그래서 다른 디자인 도구로 옮기기 쉽다.
- Tailwind v4 내보내기는 CSS 변수 네임스페이스로 바로 떨어진다. `--color-*`, `--font-*`, `--text-*`, `--leading-*`, `--tracking-*`, `--font-weight-*`, `--radius-*`, `--spacing-*`가 그것이다.
- DTCG 형식으로 내보내면 W3C 표준을 쓰는 도구와 주고받을 수 있다.
- lint를 통과하지 못한 파일도 내보내기는 된다. 품질 게이트는 lint로 따로 걸라는 설계다.

## 지금 상태 및 참고 레퍼런스

- DESIGN.md 형식은 여전히 `alpha` 표기지만 **2026년 12월 9일 `v0.5.0`**까지 업데이트됐다.
- 초기 스펙 대비 **Tailwind v4 CSS 변수 내보내기(`css-tailwind`)**, **W3C DTCG 내보내기(`dtcg`)**, 그리고 **`Motion & Micro-interaction` · `Voice & Content Strategy` 섹션**이 추가됐다.
- 라이선스는 Apache 2.0이고, 저장소는 2026년 4월 10일 만들어졌다. 2026년 12월 기준 별이 3만 개를 넘는다.
- Google Stitch가 `DESIGN.md`를 네이티브로 읽고 쓰는 중심 도구이며, 다른 코딩 에이전트들은 `stitch-skills`나 `CLAUDE.md`/`AGENTS.md` 참조를 통해 연동한다.
- 이 프로젝트는 Google 오픈소스 취약점 포상 프로그램 대상은 아니라고 밝혀 두었다.

### 참고 자료

- Google Labs 공식 발표: [Stitch app's DESIGN.md format is now open-source for designers](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) (2026-04-21)
- Google Stitch 서비스 & 명세 문서: [stitch.withgoogle.com](https://stitch.withgoogle.com/) · [DESIGN.md Specification](https://stitch.withgoogle.com/docs/design-md/specification)
- 공식 명세 및 CLI 저장소: [google-labs-code/design.md](https://github.com/google-labs-code/design.md)
- 공식 에이전트 스킬(`extract-design-md`, `design-md`, `code-to-design`): [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)
- 실제 사이트 기반 예시 모음: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
