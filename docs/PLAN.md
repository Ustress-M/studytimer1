# 열품타 프로젝트 계획서

> 중고고등학생을 위한 공부 시간 측정 앱  
> 최초 작성: 2026-05-17

---

## 기술 스택

| 영역 | 기술 |
|---|---|
| 프레임워크 | Next.js 15 (App Router) |
| 스타일 | Tailwind CSS v4 + shadcn/ui |
| 언어 | TypeScript |
| 인증 | NextAuth (Auth.js) — 이메일/비밀번호 |
| ORM | Prisma |
| DB | PlanetScale (MySQL) |

---

## 데이터베이스 스키마

```
User          — id, email, name, password, createdAt
Subject       — id, userId, name, color (과목)
StudySession  — id, userId, subjectId, startTime, endTime, duration(초), mode(스톱워치/카운트다운)
DailyGoal     — id, userId, targetSeconds, date (하루 목표)
```

---

## 페이지 구조

```
/               랜딩 페이지 (비로그인 소개 + 로그인 유도)
/login          로그인
/register       회원가입
/dashboard      메인 — 타이머 + 과목 선택 + 오늘 현황
/stats          통계 — 오늘 / 주간 / 월간 탭
/settings       설정 — 과목 CRUD, 하루 목표 설정
```

---

## 핵심 컴포넌트

```
TimerDisplay        원형 프로그레스 + 시간 숫자
TimerModeToggle     스톱워치 ↔ 카운트다운 전환
TimerControls       시작 / 정지 / 초기화 버튼
SubjectSelector     과목 선택 드롭다운
GoalProgress        오늘 목표 달성률 바
StatsChart          Recharts 기반 공부 시간 차트
SubjectManager      과목 추가/수정/삭제
```

---

## API Routes

```
POST   /api/auth/[...nextauth]     인증
GET    /api/sessions               세션 목록 조회
POST   /api/sessions               세션 저장
GET    /api/subjects               과목 목록
POST   /api/subjects               과목 생성
PUT    /api/subjects/[id]          과목 수정
DELETE /api/subjects/[id]          과목 삭제
GET    /api/goals                  오늘 목표 조회
PUT    /api/goals                  목표 설정/수정
GET    /api/stats?range=today      통계 (today / week / month)
```

---

## 타이머 동작 로직

- **스톱워치**: 시작 누르면 0초부터 카운트업 → 정지 시 서버에 세션 저장 → 초기화는 현재 세션만 리셋
- **카운트다운**: 목표 시간 입력 → 0이 되면 알림음 + 자동 저장

---

## 개발 순서

- [x] 1단계: 프로젝트 세팅 — Next.js + Tailwind + shadcn + Prisma 초기화
- [x] 2단계: DB 스키마 + 마이그레이션
- [x] 3단계: 인증 — NextAuth 이메일/비밀번호
- [x] 4단계: 과목 관리 CRUD (Settings 페이지)
- [x] 5단계: 타이머 핵심 기능 (Dashboard 페이지)
- [x] 6단계: 세션 저장 API + 연동
- [x] 7단계: 통계 화면 (Stats 페이지)
- [x] 8단계: 목표 설정 + GoalProgress 컴포넌트
- [ ] 9단계: 전체 UI 다듬기 + 반응형 (기본 반응형만 적용, 추가 폴리싱 예정)

---

## 변경 이력

| 날짜 | 내용 |
|---|---|
| 2026-05-16 | 초안 작성 |
| 2026-05-16 | 프로토타입 v1 구현 (로컬 SQLite) |
