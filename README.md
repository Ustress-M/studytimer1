# 열품타

고등학생을 위한 공부 시간 측정 앱 (Next.js 프로토타입)

## 기능

- 스톱워치 / 카운트다운 타이머
- 과목별 공부 시간 기록
- 오늘·주간·월간 통계
- 하루 목표 설정 및 달성률
- 이메일 회원가입 · 로그인 (NextAuth)

## 기술 스택

- Next.js 16 (App Router)
- Tailwind CSS v4 + shadcn/ui
- Prisma + SQLite (로컬) / PlanetScale MySQL (배포 시)
- NextAuth (Auth.js)

## 로컬 실행

```bash
# 1. 의존성 설치
npm install

# 2. DB 마이그레이션 (최초 1회)
npm run db:setup

# 3. 개발 서버
npm run dev
```

브라우저에서 http://localhost:3000 을 열고 **회원가입** 후 사용하세요.

### 환경 변수

`.env.example`을 참고해 `.env` 파일을 만듭니다. 로컬 기본값:

| 변수 | 설명 |
|------|------|
| `DATABASE_URL` | `file:./dev.db` (SQLite) |
| `AUTH_SECRET` | NextAuth 시크릿 (임의 문자열) |
| `NEXTAUTH_URL` | `http://localhost:3000` |

`AUTH_SECRET` 생성 예시 (PowerShell):

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

## 프로젝트 문서

- [docs/PLAN.md](./docs/PLAN.md) — 구현 계획서

## Vercel 배포 (인터넷에 올리기)

**처음 배포하시나요?** → **[docs/DEPLOY-VERCEL.md](./docs/DEPLOY-VERCEL.md)** 를 번호 순서대로 따라 하세요.

요약: [Vercel](https://vercel.com) 가입 → GitHub `studytimer1` Import → **Storage**에서 Postgres 생성 → 환경 변수 3개 설정 → Redeploy
