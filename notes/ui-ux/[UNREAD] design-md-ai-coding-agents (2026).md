---
title: "코딩 에이전트별 DESIGN.md 연결법: 에이전트마다 읽는 파일이 다르다"
published_at: "2026-11"
added_at: "2026-12-17"
source: "md-design.io"
url: "https://www.md-design.io/guide/ai-coding-agents"
tags: [ui-ux, coding-agents, developer-tooling]
status: unread
---

## 한 줄 요약

DESIGN.md를 코딩 에이전트가 실제로 쓰게 하려면 파일을 저장소 루트에 두고, 그 에이전트가 자동으로 읽는 지시 파일에 "UI를 만지기 전에 DESIGN.md를 읽어라" 한 줄을 넣어야 한다. 그 지시 파일이 도구마다 다르다. Claude Code는 `CLAUDE.md`, Cursor는 `.cursor/rules` 규칙, Copilot은 `.github/copilot-instructions.md`, Kiro는 스티어링 파일을 읽는다. 대부분의 에이전트가 이제 `AGENTS.md`를 읽으므로 AGENTS.md 하나로 여러 도구를 한 번에 덮을 수 있다. 문서가 DESIGN.md를 기본으로 읽는다고 밝힌 도구는 Google Stitch 하나뿐이다. 2026년 11월 기준 정리다.

## 왜 연결이 필요한가: 세션마다 기억을 잃는다

- 에이전트는 자연어 설명을 받아 마크업과 스타일과 컴포넌트 구조를 만든다. 세션이 끝나면 브랜드에 대한 기억도 사라진다.
- 새 세션을 열면 팔레트, 타입 스케일, 모서리 체계를 모른다. 그래서 그럴듯한 기본값으로 돌아간다. 흔한 폰트, 흔한 강조색, 적당히 둥근 모서리.
- DESIGN.md는 그 결정들을 저장소 안의 평문 파일로 붙잡아 둔다. 작업 디렉터리를 읽을 수 있는 에이전트라면 읽을 수 있고, 설명하는 코드 바로 옆에서 git으로 버전 관리된다.
- 다만 파일 자체는 아무것도 강제하지 않는다. 에이전트에게 이 파일이 있다는 것을 알려 줘야 하고, 알려 주는 방법이 도구마다 다르다.

## 도구별 연결법 (2026년 11월 기준)

- Claude Code: `CLAUDE.md` 또는 `.claude/CLAUDE.md`를 읽는다(둘 다 없을 때만 `AGENTS.md`). CLAUDE.md에 `@DESIGN.md`를 넣어 불러온다.
- Cursor: `.cursor/rules`의 `.mdc` 규칙과 루트 `AGENTS.md`를 읽는다. 규칙이나 AGENTS.md 줄에서 `@DESIGN.md`를 언급한다.
- GitHub Copilot: `.github/copilot-instructions.md`, `.github/instructions/NAME.instructions.md`, `AGENTS.md`를 읽는다. 지시 파일에 마크다운 링크를 건다.
- OpenAI Codex: `AGENTS.md`(또는 `AGENTS.override.md`)를 읽는다. AGENTS.md에 평문으로 지시한다.
- Gemini CLI: `GEMINI.md`(또는 `context.fileName`에 지정한 이름)를 읽는다. GEMINI.md에 `@DESIGN.md`를 넣는다.
- Windsurf: `AGENTS.md`, `.windsurf/rules/*.md`를 읽는다. AGENTS.md나 규칙 파일에 지시한다.
- Kiro: `.kiro/steering/*.md`와 `AGENTS.md`를 읽는다. 스티어링 파일에 `#[[file:DESIGN.md]]`를 쓴다.
- Cline: `.clinerules/` 또는 `.cline/rules/`, `AGENTS.md`를 읽는다. 규칙이나 AGENTS.md에 경로를 글로 적는다.
- Zed: `.rules`, `AGENTS.md`, `CLAUDE.md` 등 목록에서 처음 맞는 파일을 읽는다. Zed가 실제로 고르는 파일에 지시를 넣는다.
- Jules: 저장소 루트의 `AGENTS.md`를 읽는다. AGENTS.md에 평문으로 지시한다.
- Amp: `AGENTS.md`를 읽는다. AGENTS.md에 `@DESIGN.md`를 언급한다.
- Aider: `--read`나 `read:`로 불러온 파일만 읽는다. `.aider.conf.yml`에 `read: [AGENTS.md, DESIGN.md]`를 쓴다.
- v0: 앱 안의 Saved Instructions를 읽는다. 새 Instruction에 DESIGN.md 내용을 붙여 넣는다.
- Lovable: 설정의 프로젝트 지시문과 저장소의 `AGENTS.md`·`CLAUDE.md`를 쓴다. 요약을 붙이거나 AGENTS.md에서 파일을 가리킨다.
- Bolt: 프로젝트 지식과 첨부한 `agents.md`를 쓴다. DESIGN.md를 가리키는 agents.md를 첨부한다.

- import 문법을 문서에 두지 않은 도구도 있다. Codex, Copilot 클라우드 에이전트, Jules, Windsurf, Cline이 그렇다. 이때는 파일 이름과 경로를 글로 적은 평문 지시가 가장 믿을 만하다.

## AGENTS.md 하나로 여러 에이전트 덮기

- `AGENTS.md`는 필수 필드가 없는 평문 마크다운 파일이다. 편집하는 파일에 가장 가까운 AGENTS.md가 적용된다.
- agents.md 사이트가 지원 도구 목록을 든다. Codex, Jules, Gemini CLI, Windsurf, Copilot 코딩 에이전트, Zed, Amp, Cursor, Aider, VS Code 등이고, 사이트도 목록이 일부라고 표시한다.
- 벤더 문서로 확인된 곳은 Claude Code, Cursor, Copilot, Codex, Windsurf, Kiro, Cline, Zed, Jules, Amp다. Gemini CLI와 Aider는 한 줄 설정을 더하면 된다.
- AGENTS.md에 넣는 지시의 예는 이렇다. "UI를 만들거나 고치기 전에 저장소 루트의 DESIGN.md를 읽는다. 색, 타이포그래피, 모서리, 간격 토큰과 컴포넌트 정의를 그대로 쓴다. DESIGN.md에 없는 값을 새로 넣지 않는다. 파일을 고친 뒤 `npx @google/design.md lint DESIGN.md`를 돌린다."
- 지시는 짧게 유지한다. 토큰은 DESIGN.md에 있으니 진실의 원천이 하나로 남고, 디자인 변경은 파일 하나의 diff가 된다.

## 에이전트별 자세한 동작

### Claude Code

- 매 세션을 시작할 때 `./CLAUDE.md` 또는 `./.claude/CLAUDE.md`를 읽는다.
- CLAUDE.md는 `@path/to/import` 문법으로 다른 파일을 불러올 수 있고, 경로는 부르는 파일을 기준으로 풀린다.
- 저장소의 `AGENTS.md`는 작업 디렉터리나 그 위쪽에 CLAUDE.md가 없을 때만 읽힌다. Claude Code v2.1.277 이상이어야 한다. 그래서 둘 다 있는 프로젝트는 CLAUDE.md에서 AGENTS.md를 불러오는 편이 좋다.
- CLAUDE.md에 `@AGENTS.md`와 `@DESIGN.md`를 한 줄씩 넣으면 두 파일이 함께 로드된다.
- 불러온 파일은 CLAUDE.md와 함께 컨텍스트에 들어간다. 큰 DESIGN.md는 컨텍스트 예산을 그만큼 먹는다.

### Cursor

- `.cursor/rules` 아래 `.mdc` 파일을 규칙으로 읽는다. 같은 폴더의 평문 `.md`는 무시한다. 루트의 `AGENTS.md`와 중첩된 AGENTS.md도 지원한다.
- 규칙에서 `@DESIGN.md`처럼 경로를 언급할 수 있다. 다만 문서에 따르면 파일 내용이 프롬프트에 인라인되지 않고, 에이전트가 필요할 때 자기 도구로 읽는다.
- 규칙을 Always Apply로 두어야 매 채팅에 포인터가 실린다.

### GitHub Copilot

- 저장소 지시에는 세 가지가 있다. `.github/copilot-instructions.md`는 저장소 전체, `.github/instructions/NAME.instructions.md`는 앞머리의 `applyTo` glob으로 경로별, `AGENTS.md`는 에이전트 지시다. 루트의 `CLAUDE.md` 또는 `GEMINI.md` 하나도 받는다.
- 표면마다 지원이 다르다. 2026년 11월 지원표의 예는 이렇다.
  - VS Code의 Copilot Chat: 저장소 전체, 경로별, 그리고 에이전트 지시용 AGENTS.md.
  - VS Code의 클라우드 에이전트: 저장소 전체, 경로별, AGENTS.md, CLAUDE.md, GEMINI.md.
  - Copilot CLI: 개인 지시, 저장소 전체, 경로별, 에이전트 지시.
  - 코드 리뷰: VS Code에서는 저장소 전체, GitHub.com에서는 경로별과 에이전트 파일.
- VS Code 문서는 지시 파일에서 마크다운 링크로 다른 파일을 가리키라고 한다. 상대 경로는 지시 파일 기준으로 풀린다. 링크된 지시를 쓸지는 `chat.includeReferencedInstructions` 설정이 정하고, 기본값은 문서에 밝히지 않았다.
- 예시는 `For UI work, follow the design tokens in [DESIGN.md](../DESIGN.md).` 한 줄이다.
- 클라우드 에이전트와 다른 표면에는 import 문법이 문서화되어 있지 않으므로 경로를 글로 적는다.

### OpenAI Codex

- `~/.codex`(또는 `CODEX_HOME`)의 AGENTS.md를 먼저 읽고, 프로젝트 루트에서 현재 디렉터리로 내려오며 디렉터리마다 최대 하나를 고른다. `AGENTS.override.md`, `AGENTS.md`, `project_doc_fallback_filenames`에 적은 이름 순이다.
- 파일은 루트부터 아래로 이어 붙는다. 그래서 작업 디렉터리에 가까운 파일이 앞선 지침을 덮는다.
- 합친 크기는 `project_doc_max_bytes`로 제한되고 기본값은 32 KiB다.
- import 문법이 없으니 위의 AGENTS.md 지시 문장이 연결법이다.

### Gemini CLI

- `~/.gemini/GEMINI.md`와 작업 공간 및 상위 디렉터리의 GEMINI.md를 읽고, 도구가 어떤 디렉터리를 건드리면 그곳도 더 찾는다.
- `@file.md` import를 지원한다. 상대 경로와 절대 경로 모두 된다. AGENTS.md를 재사용하려면 `settings.json`의 `context.fileName`에 파일 이름 목록을 넣는다.
- GEMINI.md에는 `@./DESIGN.md` 한 줄을 넣는다.

### Windsurf

- `AGENTS.md`와 개인 규칙용 `AGENTS.local.md`를 항상 켜진 규칙으로 읽는다. 작업 공간 루트와 작업 중인 파일까지의 각 디렉터리에서 읽는다.
- 옛 `.windsurf/rules/*.md`, `.windsurf/global_rules.md`, `.windsurfrules`도 기본으로 불러온다. 규칙 파일은 `trigger:` 값으로 always_on, glob, model_decision, manual 중 하나를 갖는다.
- 파일 참조 문법이 문서에 없으므로 AGENTS.md 지시 문장을 쓴다.

### Kiro

- 스티어링 파일은 `.kiro/steering/`(작업 공간) 또는 `~/.kiro/steering/`(전역)에 두고, 기본 포함 모드는 always다.
- `#[[file:<상대 파일명>]]`으로 다른 파일을 끌어온다. 작업 공간 스티어링은 작업 공간 루트를 기준으로 푼다.
- 작업 공간 루트의 `AGENTS.md`도 항상 포함하며, 이쪽은 포함 모드가 없다.
- `.kiro/steering/design.md`에 `#[[file:DESIGN.md]]`를 한 줄 넣으면 DESIGN.md 전체가 로드된다.

### Cline

- `.clinerules/` 또는 `.cline/rules/`의 작업 공간 규칙과 프로젝트 수준 `AGENTS.md`를 읽는다. 전역은 `~/.agents/AGENTS.md`다. `.cursorrules`와 `.windsurfrules`도 감지한다.
- 참조 문법이 없고 산문에 경로를 적는 방식을 쓴다.

### Zed

- 다음 목록에서 처음 맞는 파일 하나만 쓴다. `.rules`, `.cursorrules`, `.windsurfrules`, `.clinerules`, `.github/copilot-instructions.md`, `AGENT.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` 순이다.
- 첫 일치만 쓰므로 Zed가 실제로 고를 파일에 지시를 넣어야 한다. `.rules`와 `AGENTS.md`가 둘 다 있으면 `.rules`만 읽는다.

### Jules

- 저장소 루트에서 `AGENTS.md`를 자동으로 찾는다. 문서에 다른 지시 파일이나 import 문법은 없다.

### Amp

- 작업 디렉터리와 `$HOME`까지의 상위 디렉터리에 있는 `AGENTS.md`를 포함한다. 에이전트가 하위 디렉터리의 파일을 읽으면 그곳의 파일도 더한다.
- 디렉터리에 AGENTS.md가 없으면 `AGENT.md`나 `CLAUDE.md`로 대체한다.
- AGENTS.md 안에서 `@doc/style.md`처럼 언급해 다른 파일을 포함한다. 경로는 언급한 파일 기준이고 절대 경로는 안 된다. 코드 블록 안의 언급은 무시한다.
- 언급한 파일에 `globs:` 앞머리가 있으면, 일치하는 파일을 읽은 뒤에만 포함한다.

### Aider

- 기본으로는 지시 파일을 읽지 않는다. `aider --read DESIGN.md`로 실행하거나, 세션에서 `/read DESIGN.md`를 쓰거나, `.aider.conf.yml`에 `read: [AGENTS.md, DESIGN.md]`를 둔다.
- 읽기 전용으로 불러온 파일은 프롬프트 캐싱이 켜져 있으면 캐시된다.

## 앱 빌더: 저장소 파일 대신 설정창

- v0: 프롬프트 바에서 만드는 재사용 지시인 Instructions를 쓴다. 체크한 지시가 내 메시지에 적용되고 모든 채팅과 프로젝트에서 쓸 수 있다. 파일 업로드나 저장소 파일 언급은 문서에 없으니 DESIGN.md 내용을 붙여 넣는다.
- Lovable: 작업 공간 지시문과 프로젝트 지시문이 있고, 둘 다 평문 10,000자 제한이다. 저장소의 `AGENTS.md`나 `CLAUDE.md`도 Lovable 에이전트에 지침을 줄 수 있다. DESIGN.md가 10,000자를 넘을 수 있으니 요약한 토큰을 붙이거나, 전체 파일을 저장소에 두고 AGENTS.md에서 가리킨다.
- Bolt: 프로젝트 지식은 대화와 컨텍스트 초기화를 넘어 남는 텍스트다. `agents.md`를 채팅창에 첨부하면 Bolt가 자동으로 찾아 쓴다. DESIGN.md를 가리키는 agents.md를 붙이거나 토큰을 프로젝트 지식에 붙여 넣는다.

## 디자인 시스템을 직접 다루는 도구

### Google Stitch

- Stitch는 화면을 만들 때 DESIGN.md를 읽고, 프로젝트를 내보내는 zip에 그 파일을 함께 넣는다. 내보낸 파일은 평범한 파일이라 저장소에 커밋하고 위의 어느 에이전트에든 연결할 수 있다.
- 반대 방향도 있다. Stitch 문서는 코드베이스를 읽어 DESIGN.md를 쓰는 프롬프트를 제공하고, 대상으로 Gemini, Claude Code, Cursor, Antigravity를 든다.
- 코딩 도구를 Stitch 프로젝트에 잇는 원격 MCP 서버도 있다.

### Claude Design

- Anthropic의 설정 가이드는 DESIGN.md를 언급하지 않는다. Claude Design은 코드베이스, 업로드한 파일, Figma 파일, 덱, 로고, 폰트에서 디자인 시스템을 만든다. Claude Code의 `/design-sync`는 React 컴포넌트 라이브러리를 다룬다.
- 2026년 11월 기준으로는 DESIGN.md를 Claude Design에 업로드할 수 있는 파일 중 하나로, 또는 Claude Design이 읽는 코드베이스에 두는 파일로 이해하면 된다.

## 명세를 프롬프트에 넣기

- `@google/design.md` 패키지의 `spec` 명령이 형식 명세를 마크다운으로 출력한다. `npx @google/design.md spec`
- 이 출력을 지시 파일에 넣으면 에이전트가 DESIGN.md를 읽는 데 그치지 않고 새로 쓰거나 고치는 데도 도움을 받는다.

## 이 파일이 에이전트에게 주는 것

- 이름 붙은 색 역할마다 정확한 hex 값, 타입 스케일, 모서리와 간격 눈금, 핵심 컴포넌트의 기본 속성을 토큰 참조로 준다.
- 그리고 디자인 언어가 어떻게 느껴져야 하는지 산문으로 알려 준다.
- 원문이 든 최소 예시는 Vault라는 문서 관리 도구다. lint를 경고 0으로 통과하고 색 여섯 개, 타이포 세 역할(headline-lg, body-md, label-md), 모서리 세 단계, 간격 세 단계, 컴포넌트 둘(button-primary, card)로 되어 있다.
- 이 파일이 컨텍스트에 있으면 에이전트는 버튼 배경에 `{colors.tertiary}`를, 라벨에 `{typography.label-md}`를, 모서리에 `{rounded.md}`를 그대로 쓴다.

## 쓰기 전에 검사하기

- `npx @google/design.md lint DESIGN.md`를 돌리면 깨진 토큰 참조, 빠진 필수 키, WCAG AA 대비 실패가 드러난다.
- md-design.io의 `/tool` 뷰어는 기존 DESIGN.md를 브랜드 가이드라인처럼 넘겨 보게 하고 브라우저 안에서 lint한다. 파일을 새로 만들어 주지는 않고, 업로드한 파일을 저장하지도 않는다.
- 이 가이드는 Google의 Apache-2.0 DESIGN.md 명세 v0.4 위에 만들어졌다. md-design.io는 어느 벤더와도 제휴하지 않은 독립 사이트라고 밝힌다.
