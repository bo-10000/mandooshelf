---
title: "환경변수에 스키마를: Varlock이 Cloudflare에 합류한다"
published_at: "2026-12-02"
added_at: "2026-12-03"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/varlock-joins-cloudflare/"
tags: [security, developer-tooling, ai-agent]
status: read
read_at: "2026-12-03"
---

## 한 줄 요약

환경변수·시크릿 관리 도구 **Varlock**을 만든 팀이 **Cloudflare에 합류**한다는 발표다. Varlock은 MIT 오픈소스로 계속 개발되고, 특정 클라우드에 묶이지 않는(vendor-neutral) 도구로 남는다. 핵심은 `.env.example`을 **`.env.schema`** 로 바꾸는 것 — 저장소에 커밋하는 선언 파일 한 장에 변수의 타입·필수 여부·민감 여부·검증 규칙을 적고, 실제 값은 1Password 같은 외부 금고에서 **실행할 때** 가져온다. 그래서 코딩 에이전트는 "이 앱에 어떤 설정이 필요한가"는 전부 알지만 "값이 무엇인가"는 보지 못한다. 호스티드 Varlock 제품에 들어갈 개발력은 **Cloudflare Secrets Store**로 돌리고, `.env.schema`와 `@env-spec` 문법은 Varlock을 넘어선 **오픈 표준**으로 밀겠다는 계획이다.

> 글: Theo Ephraim, Brendan Irvine-Broque (Cloudflare), 2026-12-02. 원제 「Varlock is joining Cloudflare」.

## 배경: `.env`와 `.env.example`이 왜 문제인가

### 편하지만 아무도 관리하지 않는 파일

- 앱은 API 키, 데이터베이스 주소 같은 설정값을 보통 **환경변수**로 받는다. 개발자는 프로젝트 폴더에 `.env` 파일을 두고 `STRIPE_SECRET_KEY=sk_live_...` 처럼 적는다. 코드에 비밀번호를 박지 않으려는 장치이고, 이 파일은 저장소에 올라가지 않게 `.gitignore`로 뺀다.
- 그런데 이 파일은 **사람마다 따로** 존재한다. 새로 합류한 사람은 무엇을 채워야 하는지 알 수 없어서, 이름만 적고 값을 비운 견본 `.env.example`을 함께 둔다.
- 견본은 금방 낡는다. 코드에 환경변수가 늘어도 `.env.example`에 반영되지 않아서, 결국 "이 앱에 어떤 환경변수가 필요한가"는 **낡은 `.env.example` + README + 직접 짠 검증 코드 + 저장소 곳곳의 주석**을 짜깁기해 알아내게 된다.
- 값 자체도 흩어진다. 노트북의 평문 `.env`, 채팅으로 주고받은 키, 여러 대시보드에 복사된 키가 조금씩 다른 상태로 남는다. 키를 교체(rotation)하는 일은 "뭔가 터질 때까지" 미루게 된다.

### AI 코딩 에이전트가 이 자잘한 일을 즉시 위험으로 바꿨다

- 에이전트는 코드를 쓰려고 저장소를 읽고 명령을 실행한다. 평문 `.env`가 있는 폴더에서는 무엇을 읽고 어디로 보낼지 통제하기 어렵다.
- 프롬프트 인젝션(웹페이지·이슈에 심어 둔 문장으로 에이전트를 조종하는 공격)처럼 AI가 새로 만든 공격면이 생겼고, 기존 취약점과 공급망 공격도 빨라졌다.
- AI 도구로 처음 API 키를 다루는 사람도 크게 늘었다.
- 글의 진단: **"시크릿 관리는 거의 모든 애플리케이션을 떠받치지만, 대부분의 프로젝트에는 단일 진실 공급원이 없고 설정을 불러오고 검증하는 맞춤 코드에 의존한다."**

## Varlock의 답: `.env.schema` 한 장

- `.env.example` 대신 **`.env.schema`를 Git에 커밋**한다. 값이 아니라 **선언**을 커밋하는 것이다.
- 선언은 JSDoc 스타일 주석 데코레이터로 쓴다 — `# @required`, `# @sensitive`, `# @type=...`, `# @docs(...)`. 이 주석 문법이 `@env-spec`이다.
- 값 자리에는 두 가지를 쓸 수 있다.
  - **기본값** — 민감하지 않은 설정(예: `API_URL`)은 그대로 적는다.
  - **함수 호출** — `op("op://prod/stripe/secret-key")`처럼 외부 금고의 위치를 적어 두면, Varlock이 실행할 때 그 값을 금고에서 꺼내 온다. 플러그인을 붙이면 암호화된 로컬 파일에서 꺼내 올 수도 있다.

원문의 예시:

```
# @plugin(@varlock/1password-plugin)
# ---
# @type=url
API_URL=https://api.example.com

# @required @sensitive @type=string(startsWith=sk_)
# @docs(https://docs.stripe.com/keys)
STRIPE_SECRET_KEY=op("op://prod/stripe/secret-key")
```

### 한 줄씩 읽으면 (데코레이터의 뜻은 Varlock 문서 기준)

- `# @plugin(@varlock/1password-plugin)` — 이 스키마가 **1Password 플러그인**을 쓴다고 선언한다. 플러그인마다 금고 접근 방식이 붙어 있다.
- `# ---` — 주석 블록을 나누는 구분선이다. 꼭 필요하지는 않고 위아래를 읽기 쉽게 나누는 용도다.
- `# @type=url` + `API_URL=https://api.example.com` — 민감하지 않은 값은 **기본값을 직접 적고**, 값이 URL 형식인지 타입으로 검사한다.
- `STRIPE_SECRET_KEY=op("op://prod/stripe/secret-key")` — 값 자리에 **1Password 시크릿 참조**(`op://보관함/항목/필드`)를 적는다. 실제 키는 파일에 없다. 붙은 데코레이터가 규칙을 맡는다.
  - `@required` — 값이 없으면 **앱을 띄우지 않고 바로 실패**한다. "실행해 보고 나서야 안다"를 없앤다.
  - `@sensitive` — 로그·콘솔 출력에서 **값을 가린다.**
  - `@type=string(startsWith=sk_)` — 문자열이면서 `sk_`로 시작하는지까지 검사한다. 키 종류를 잘못 넣으면 여기서 걸린다.
  - `@docs(...)` — 이 키를 어디서 발급하는지 **문서 링크**를 붙여 둔다. 사람과 에이전트 모두 여기로 안내된다.

### 개인용 값은 암호화해서 따로 둔다

- 남에게 보이면 안 되는 내 로컬 설정은 `.env.local`처럼 **git-ignore된 파일**에 두고, 값은 `varlock(local:...)` 형태로 **내장 암호화**해 저장한다. 평문이 남지 않는다.
- 결과적으로 역할이 나뉜다.
  - **저장소에 커밋되는 것**: 어떤 변수가 필요한지, 타입과 규칙, 문서 링크. (에이전트가 읽어도 안전)
  - **커밋되지 않는 것**: 실제 시크릿 값. (필요한 순간에만 메모리로 올라온다)

### 이 한 겹이 주는 것

- **검증** — 맞춤 검증 코드 없이, 설정 오류를 개발 초기에 분명한 메시지로 잡는다.
- **타입 안전** — 스키마가 단일 진실 공급원이므로 타입을 손으로 쓰지 않고 뽑아 쓸 수 있다.
- **선언적이고 안전한 로딩** — 외부 금고·암호화 파일에서 값이 오는 경로가 코드가 아니라 선언에 적힌다.
- **단일 진실 공급원** — `.env.example`이 코드와 어긋날 일이 구조적으로 없어진다.
- **에이전트에게 안전한 통로** — 에이전트는 스키마로 전체 맥락을 얻고, 값은 얻지 못한다.

## Varlock이 어떤 도구인지 (varlock.dev 기준 보충)

- 표기는 **"AI-safe .env files"**, MIT 라이선스, 현재 버전 1.25.0. 원문이 아니라 [varlock.dev](https://varlock.dev) 문서에서 확인한 내용이다.
- **dotenv 대체** — `import 'dotenv/config'` 자리에 `import 'varlock/auto-load'`를 넣는 식으로 바꿀 수 있고, `varlock/env`의 `ENV` 객체로 타입이 붙은 접근도 된다.
- **언어 무관 실행** — `varlock run -- python my_script.py`처럼 검증된 환경변수를 다른 프로세스에 넣어 줄 수 있다.
- **누출 스캔** — `varlock scan`으로 코드베이스에 새어 나간 시크릿을 찾고, 커밋 전 git hook으로 막는다.
- **런타임 보호** — 로그·콘솔 출력에서 민감 값을 가리고, 번들에 섞여 나간 클라이언트 코드나 서버 응답의 누출을 잡는다.
- **금고 플러그인** — 1Password, Infisical, AWS Secrets Manager, Azure Key Vault, Google Secret Manager, Bitwarden과 그 밖의 CLI 도구를 붙일 수 있다.
- **에이전트용 자격 증명 브로커(프록시)** — 에이전트·MCP 서버 같은 신뢰할 수 없는 도구에는 **가짜 값(placeholder)** 만 주고, 실제 값은 네트워크 경계에서 검증된 상대에게만 넣은 뒤 응답에서 다시 지운다. 프롬프트 인젝션으로 에이전트가 넘어가도 흘릴 진짜 값이 없다. 이 프록시는 에이전트와 같은 호스트에서 사용자가 직접 돌린다.

## Cloudflare 합류: 무엇이 바뀌고 무엇이 그대로인가

### 그대로인 것

- **오픈소스(MIT)와 활발한 개발**을 유지한다.
- 특정 벤더에 묶이지 않는 **유연한 오픈 툴킷**으로 남고, 인기 금고·프레임워크용 **1st-party 플러그인**을 계속 낸다.
- 로드맵 대부분은 변동이 없다.
  - 더 나은 **에이전트 워크플로**
  - **JavaScript 밖 언어** 지원 확대
  - 더 나은 **네이티브 암호화 유틸리티**
  - 외부 백엔드 없이 쓰는 **SOPS 스타일 팀 금고**

### 선례

- Cloudflare는 최근 **Astro**와 **VoidZero**(Vite·Oxc 등을 만든 팀)를 인수했다. 글은 오픈소스 개발 도구를 공공의 이익을 위해 중립적으로 지원해 온 기록을 근거로 든다.

### 바뀌는 것

- **호스티드 Varlock** 제품에 들어갈 개발력이 **Cloudflare Secrets Store**와 Cloudflare 플랫폼 전반의 설정·시크릿 처리 개선으로 간다. 글은 "어차피 Cloudflare 위에 지었을 것"이라고 농담처럼 덧붙인다.
- **`.env.schema`와 `@env-spec`의 표준화** — Varlock 하나의 문법으로 끝내지 않고, 여러 기술에 통합되는 **오픈 표준**으로 키우려 한다. Cloudflare 밖의 도움이 필요하다며 참여를 요청한다.

## AI 시대의 시크릿: 다음 방향

- 문제는 새롭지 않지만, 에이전트와 AI 개발이 문제를 **무시할 수 없는 크기**로 키웠다. 코드도 시크릿도 예전보다 많다.
- 그래서 시크릿 관리·아이덴티티·접근 권한을 **에이전트 시대에 맞게 다시 설계**해야 한다고 본다. 글에 나온 항목:
  - **자격 증명 브로커링(credential brokering)** — 진짜 키를 도구에 주지 않고 대신 붙여 주기
  - **OIDC와 봇 아이덴티티** — 사람 계정이 아니라 워크로드가 스스로를 증명하는 방식
  - **발급·회전의 기계 흐름** 개선
  - 더 많은 **가드레일과 더 단단한 경계**
  - **human-in-the-loop 승인** — 위험한 순간에 사람이 확인하는 단계
- 장기적으로는 **오래 사는(long-lived) 시크릿 대부분을 없애는 쪽**으로 갈 수 있다고 본다. 다만 "길고 험한 길"이라며, 그 길을 순탄하게 지나가게 돕는 것이 목표라고 말한다.

## 시작하려면

- Varlock을 아직 안 써 봤다면 **Cloudflare Workers 통합 가이드**부터 보거나, 에이전트에게 문서를 물려 시작하면 된다.
- 글은 GitHub의 이슈·PR로 기여해 준 사람들에게 고맙다고 말하며, 앞으로 Varlock 오픈소스와 Cloudflare Secrets Store 양쪽에 더 많은 것이 나온다고 예고한다.
- 소식은 X의 `@theozero`(저자), `@cloudflaredev`, `@varlockdev`와 Varlock Discord에서 받을 수 있다.
