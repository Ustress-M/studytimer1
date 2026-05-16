# Vercel 배포 가이드 (처음 배포하는 분용)

열품타를 **무료**로 인터넷에 올리는 방법입니다.  
아래 번호 순서대로만 따라 하세요.

---

## 준비물

- GitHub 계정 (코드는 이미 올라가 있음: [studytimer1](https://github.com/Ustress-M/studytimer1))
- 이메일 주소 (Vercel 가입용)

---

## 1단계: Vercel 가입

1. 브라우저에서 [https://vercel.com](https://vercel.com) 접속
2. **Sign Up** 클릭
3. **Continue with GitHub** 선택 → GitHub 로그인 허용

---

## 2단계: 프로젝트 가져오기

1. Vercel 대시보드에서 **Add New…** → **Project** 클릭
2. **Import** 목록에서 `Ustress-M/studytimer1` 찾기
   - 안 보이면 **Adjust GitHub App Permissions** 로 저장소 접근 허용
3. 설정 화면에서 그대로 **Deploy** 클릭
4. **첫 배포는 실패할 수 있습니다** (DB가 아직 없음) → 괜찮습니다. 3단계부터 진행

---

## 3단계: 데이터베이스 만들기 (Vercel Postgres)

1. 배포된 프로젝트 페이지 상단 탭에서 **Storage** 클릭
2. **Create Database** → **Postgres** 선택 → **Continue**
3. 리전: **Washington, D.C. (iad1)** 또는 가까운 곳 선택 → **Create**
4. **Connect to Project** 화면에서 방금 만든 앱(`studytimer1`) 선택 → **Connect**

이렇게 하면 Vercel이 DB 주소를 프로젝트에 자동으로 연결합니다.

---

## 4단계: 환경 변수 설정

1. 프로젝트 페이지 → **Settings** → **Environment Variables**
2. 아래 3개를 **각각** 추가합니다 (이름 정확히 입력)

### ① DATABASE_URL

| 항목 | 값 |
|------|-----|
| Key | `DATABASE_URL` |
| Value | **Connect Store** 또는 목록에서 `POSTGRES_PRISMA_URL` 선택 |

> 서버리스(Vercel)에는 `POSTGRES_PRISMA_URL`(연결 풀)을 쓰는 것이 좋습니다.

### ② AUTH_SECRET (로그인 암호화용)

| 항목 | 값 |
|------|-----|
| Key | `AUTH_SECRET` |
| Value | 아래 중 하나로 **긴 랜덤 문자열** 만들기 |

**만드는 방법 (Windows PowerShell):**

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

나온 긴 문자열 전체를 복사해서 Value에 붙여넣기.

### ③ AUTH_URL (사이트 주소)

| 항목 | 값 |
|------|-----|
| Key | `AUTH_URL` |
| Value | `https://본인프로젝트이름.vercel.app` |

예: Vercel이 준 주소가 `https://studytimer1.vercel.app` 이면 그대로 입력.

3. 세 변수 모두 **Production**, **Preview**, **Development** 체크
4. **Save** 클릭

---

## 5단계: 다시 배포하기

1. 상단 **Deployments** 탭
2. 맨 위 배포 오른쪽 **⋯** → **Redeploy**
3. **Redeploy** 확인
4. 2~3분 기다리면 **Ready** 초록색 표시

---

## 6단계: 사이트 확인

1. 배포 화면에서 **Visit** 클릭
2. 열품타 랜딩 페이지가 보이면 성공
3. **회원가입** → 로그인 → 타이머 사용 테스트

---

## 자주 하는 실수

| 증상 | 해결 |
|------|------|
| 로그인이 안 됨 | `AUTH_URL`이 `https://`로 시작하는지, 끝에 `/` 없는지 확인 |
| DB 오류 | `DATABASE_URL`이 `POSTGRES_PRISMA_URL`과 연결됐는지 확인 |
| 빌드 실패 | Deployments → 실패한 항목 → **Building** 로그에서 `DATABASE_URL` 누락 확인 |
| 404 | 주소 오타 확인, Redeploy 한 번 더 |

---

## 코드 수정 후 다시 올리기

로컬에서 수정했다면:

```bash
git add .
git commit -m "수정 내용"
git push
```

GitHub에 push하면 Vercel이 **자동으로 다시 배포**합니다.

---

## 로컬 PC에서도 같은 DB 쓰기 (선택)

1. Vercel → 프로젝트 → **Settings** → **Environment Variables**
2. `DATABASE_URL` 값 복사
3. 프로젝트 폴더 `.env` 파일에 붙여넣기:

```env
DATABASE_URL="복사한_주소"
AUTH_SECRET="4단계에서_만든_값"
AUTH_URL="http://localhost:3000"
```

4. 터미널:

```bash
npm run db:migrate
npm run dev
```

---

## 비용

- Vercel Hobby 플랜: 개인 프로젝트 **무료** (트래픽 적을 때)
- Vercel Postgres: 무료 한도 있음 (학교 프로젝트 수준은 보통 충분)

---

문제가 있으면 Vercel Deployments의 **Build Logs** 스크린샷을 저장해 두면 도움 받기 쉽습니다.
