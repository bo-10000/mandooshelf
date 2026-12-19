---
title: "AGENTS.md: 코딩 에이전트를 위한 프로젝트 지침 표준"
published_at: "2025-08-19"
added_at: "2026-12-19"
source: "agents.md (OpenAI · AAIF)"
url: "https://agents.md/"
tags: [ai-agent, coding-agents, developer-tooling]
status: unread
---

## 한 줄 요약

`AGENTS.md`는 코딩 에이전트가 저장소에서 일할 때 필요한 빌드 명령, 테스트 방법, 코드 스타일, 주의사항을 담아 두는 **에이전트용 README**다. 사람에게 보여 주는 `README.md`가 간결하게 유지되도록 에이전트 전용 운영 지침을 별도 표준 파일로 분리했고, 6만 개 이상의 오픈소스 프로젝트와 주요 에이전트 도구들이 채택한 뒤 Linux Foundation 산하 Agentic AI Foundation(AAIF)에서 관리한다.

## 왜 README.md와 나눴나

- `README.md`는 사람을 위한 문서다. 빠른 시작, 프로젝트 소개, 기여 가이드가 들어간다.
- 반면 에이전트에게는 패키지 설치 명령, 정확한 테스트 실행 옵션, 린트·타입 규칙, PR 제목 규칙처럼 사람용 README에 다 적으면 지저분해지는 세부 운영 맥락이 필요하다.
- `AGENTS.md`는 특정 회사 전용 파일(`.cursorrules` 등)이 아니라 어떤 에이전트든 예측 가능한 위치에서 바로 읽을 수 있도록 만든 중립 마크다운 표준이다.

## 구조와 동작 규칙

- **필수 스키마 없음:** 일반 마크다운 파일이며 정해진 필수 필드나 제목 규격은 없다. 프로젝트 개요, 빌드·테스트 명령, 코드 스타일, 테스트 지침, 보안 유의사항을 자유롭게 적는다.
- **자동 실행:** 테스트 명령을 적어 두면 에이전트가 작업 중 해당 검사를 직접 실행하고 실패를 고친 뒤 마무리하려 시도한다.
- **모노레포 중첩 우선순위(Nearest wins):** 큰 저장소에서는 하위 패키지마다 별도의 `AGENTS.md`를 둘 수 있다(예: OpenAI 메인 저장소에는 88개의 `AGENTS.md`가 있다). 에이전트는 수정 중인 파일에서 디렉터리 트리상 가장 가까운 `AGENTS.md`를 우선 적용하며, 사용자의 직접 채팅 지시가 최우선이다.

## 주요 호환 도구

- OpenAI Codex, Google Jules·Gemini CLI, Cursor, GitHub Copilot, VS Code, Windsurf, Devin, Factory, Amp, Zed, Warp, Aider, goose, JetBrains Junie 등 주요 코딩 에이전트들이 지원한다.
- 기존 `AGENT.md`를 쓰던 경우 심볼릭 링크(`ln -s AGENTS.md AGENT.md`)로 하위 호환을 유지하며 전환할 수 있다.
