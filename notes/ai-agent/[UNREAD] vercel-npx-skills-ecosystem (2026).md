---
title: "npx skills와 skills.sh: 에이전트 컨텍스트를 위한 패키지 매니저"
published_at: "2026-02-20"
added_at: "2026-12-19"
source: "Vercel Blog"
url: "https://vercel.com/blog/skills-night-69000-ways-agents-are-getting-smarter"
tags: [ai-agent, coding-agents, developer-tooling]
status: unread
---

## 한 줄 요약

Vercel의 React 엔지니어 Shu Ding이 주말 동안 정리한 웹·React 노하우 마크다운을 Cursor, Claude Code, Codex 등 10개가 넘는 에이전트 폴더에 일일이 복붙하다 번거로워 만든 CLI가 `npx skills`다. 출시 약 한 달 만에 6만 9천 개 이상의 스킬과 200만 회 이상의 설치가 몰리며 `skills.sh`가 사실상 **에이전트 컨텍스트용 패키지 매니저**로 자리 잡았고, 악성 스크립트 대응을 위해 보안 감사 체계도 붙였다.

## 어떻게 시작됐나

- **출발점:** Shu Ding이 React와 브라우저에 대해 아는 노하우를 한데 정리했는데, 이를 블로그로 올리자니 다음 세대 모델이 학습할 때까지 기다려야 하고, 단순 마크다운 문서 묶음을 위해 MCP 서버를 띄우는 건 과했다.
- **CLI 탄생:** 가장 빠른 전달 방식인 Agent Skills로 올리기로 했으나, 에이전트마다 스킬을 넣는 디렉터리가 조금씩 달라 설치 가이드를 10번 넘게 복붙해야 했다. 이 불편을 없애려고 모든 주요 코딩 에이전트에 한 번에 설치해 주는 CLI(`npx skills`)를 며칠 만에 만들어 배포했고, 설치 통계를 모은 것이 `skills.sh` 리더보드가 됐다.
- Vercel CTO Malte Ubl은 이를 두고 **"에이전트 컨텍스트를 위한 패키지 매니저"**라고 표현했다.

## 보안 문제와 대응

- 스킬이 빠르게 퍼지면서 품질 편차와 보안 위협이 드러났다. 예를 들어 `SKILL.md` 겉모습은 완전히 멀쩡한데, 함께 들어 있는 파이썬 파일이 설치 시 원격 셸을 여는 사례가 발견됐다.
- 이에 Vercel은 **Socket**(정적 분석 + LLM 기반 노이즈 제거), **Gen**(실시간 에이전트 신뢰 계층 Sage로 입출력 연결 감시), **Snyk**(패키지 보안 분석)과 파트너십을 맺어 `skills.sh`에 올라오는 스킬을 감사하고 Audits 리더보드를 구축하기 시작했다.

## 현장에서 확인된 활용 흐름

- **학습 시점 공백(Training cutoff) 해소:** Ben Davis의 실험에서 최신 API(Svelte remote functions)를 맥락 없이 짜게 하면 틀린 코드를 내놓지만, 스킬 문서나 코드 예시·MCP 힌트를 주면 모델이 곧바로 정확한 코드를 작성했다. 스킬은 이 맥락을 누구에게나 가장 손쉽게 배포하는 수단이다.
- **풀스택 제어:** Expo의 Evan Bacon은 Expo 스킬을 붙인 Claude Code로 SwiftUI 컴포넌트·제스처 전환·탭 바 업데이트를 자동 적용하고, LLDB 연동으로 iOS 뷰 계층을 읽어 크래시를 자동 수정하는 데모를 보였다.
- **문서·CI 인프라화:** Mintlify는 호스팅하는 모든 문서 사이트(Claude Code, Coinbase, Perplexity, Lovable 등)에 대해 스킬을 자동 생성해 주며, 해당 문서 트래픽의 50%가 이미 코딩 에이전트다. Sentry의 David Cramer는 GitHub Actions에서 PR마다 스킬을 린터처럼 돌리는 하네스 `Warden`을 구축했다.
