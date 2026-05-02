# 🎮 GameTaste

> 취향 기반 개인화 게임 추천 플랫폼

게이머의 플레이 패턴과 선호도를 분석해 나만의 게임 취향 프로필을 만들고, 맞춤형 게임을 추천받는 풀스택 웹 서비스입니다. 레트로 픽셀아트 디자인 시스템을 적용하여 게임 감성을 살린 UI를 구현했습니다.

---

## 목차

- [주요 기능](#주요-기능)
- [기술 스택](#기술-스택)
- [아키텍처](#아키텍처)
- [데이터베이스 설계](#데이터베이스-설계)
- [추천 알고리즘](#추천-알고리즘)
- [인증 플로우](#인증-플로우)
- [프로젝트 구조](#프로젝트-구조)
- [시작하기](#시작하기)
- [환경 변수](#환경-변수)
- [로드맵](#로드맵)

---

## 주요 기능

### 🎯 취향 온보딩
회원가입 후 3단계 프로그레스 UI를 통해 초기 취향 설정을 진행합니다.
- 선호 장르 다중 선택 (RPG, FPS, 전략, 인디 등)
- 선호 플랫폼 선택 (PC, PlayStation, Xbox, Nintendo Switch 등)
- 플레이 스타일 (캐주얼 / 하드코어 / 혼합) 및 주간 플레이 시간 설정

### 🔍 퀴즈형 취향 테스트
7문항 퀴즈를 통해 플레이어 성향(태그)을 분석하고 취향 유형 결과를 제공합니다.

### 🎮 게임 탐색
- 장르·플랫폼 필터 및 키워드 검색
- pg_trgm 기반 Full-Text Search로 부분 일치 검색 지원
- 게임 상세 페이지에서 커버 이미지, 개발사, 출시일, 평균 평점, 리뷰 목록 확인

### 💬 구조화된 리뷰 시스템
- 슬라이더 기반 0~5점 평점 입력
- 장점 / 단점 / 본문 텍스트 입력
- 추천 여부 토글
- 플레이 시간 기록
- 게임당 1인 1리뷰 제한 (작성 후 수정/삭제 가능)

### 📊 행동 데이터 추적
위시리스트, 플레이 중, 완료, 드랍 4가지 인터랙션 상태를 기록하고, 프로필 페이지에서 통계 확인

### 🌟 개인화 추천
- 비로그인: 평균 평점 기준 상위 게임 추천
- 로그인: 취향 설정 기반 필터링 → 이미 인터랙션한 게임 제외 → 평점순 정렬

### 📈 취향 프로필 시각화
리뷰 및 인터랙션 데이터를 집계하여 장르·플랫폼 분포를 순수 CSS 바 차트로 시각화 (외부 차트 라이브러리 미사용)

### 🛠️ 어드민 대시보드
관리자 전용 페이지에서 게임 CRUD, 유저/리뷰 현황 통계 조회 및 관리

---

## 기술 스택

| 분류 | 기술 |
|------|------|
| **프레임워크** | Next.js (App Router), React 19 |
| **언어** | TypeScript |
| **스타일링** | Tailwind CSS v4, PostCSS |
| **서버 상태 관리** | TanStack React Query v5 |
| **백엔드 / DB** | Supabase (PostgreSQL, Auth, Storage) |
| **Supabase SDK** | `@supabase/ssr`, `@supabase/supabase-js` |
| **유틸리티** | `clsx`, `tailwind-merge` |
| **폰트** | Press Start 2P (픽셀), VT323 (레트로) |
| **배포** | Vercel (프론트엔드) + Supabase (백엔드) |

---

## 아키텍처

```
┌─────────────────────────────────────────────┐
│                  Vercel (Next.js)            │
│                                             │
│  ┌──────────────┐    ┌──────────────────┐   │
│  │ Server       │    │ Client           │   │
│  │ Components   │    │ Components       │   │
│  │ (page.tsx)   │    │ (*Client.tsx)    │   │
│  │              │    │ + React Query    │   │
│  │ - 세션 검사   │    │ - 인터랙티브 UI  │   │
│  │ - 초기 fetch │    │ - 캐시 관리      │   │
│  └──────┬───────┘    └───────┬──────────┘   │
│         │ Server Actions     │ anon key      │
│         │                    │               │
└─────────┼────────────────────┼───────────────┘
          │                    │
          ▼                    ▼
┌─────────────────────────────────────────────┐
│              Supabase                        │
│                                             │
│  ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │PostgreSQL│ │   Auth   │ │  Storage   │  │
│  │+ RLS 정책 │ │  (JWT)   │ │game-covers │  │
│  └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────┘
```

### Server / Client 분리 패턴

- **`page.tsx` (서버 컴포넌트)**: 세션 검사, SSR 초기 데이터 fetch, 메타데이터 설정
- **`*Client.tsx` (클라이언트 컴포넌트)**: 인터랙티브 UI, React Query로 클라이언트 사이드 데이터 관리
- **`actions.ts` (Server Actions)**: 폼 제출, 어드민 CRUD, 로그인/회원가입 후처리

### Supabase 클라이언트 3계층

| 클라이언트 | 파일 | 용도 |
|-----------|------|------|
| Browser | `lib/supabase/client.ts` | 클라이언트 컴포넌트 (anon key) |
| Server | `lib/supabase/server.ts` | 서버 컴포넌트 / Server Action (쿠키 기반 SSR) |
| Admin | `lib/supabase/admin.ts` | Service Role key — 어드민 전용 (이메일 역조회, 게임 관리) |

---

## 데이터베이스 설계

```
┌──────────────┐       ┌──────────────────┐
│   profiles   │ 1 : 1 │ user_preferences │
│──────────────│       │──────────────────│
│ id (FK auth) │───────│ user_id          │
│ username     │       │ preferred_genres │
│ avatar_url   │       │ preferred_        │
│ bio          │       │   platforms      │
└──────┬───────┘       │ play_style       │
       │               │ weekly_play_hours│
       │               │ onboarding_      │
       │               │   completed      │
       │               └──────────────────┘
       │
       │ 1:N            ┌──────────────┐
       ├────────────────│   reviews    │
       │                │──────────────│
       │ 1:N            │ user_id      │──┐
       └────────────────│ game_id      │  │
                        │ rating (0-5) │  │
                        │ pros / cons  │  │
                        │ body         │  │
                        │ recommend    │  │
                        │ play_hours   │  │
                        └──────────────┘  │
                                          │
┌──────────────┐       ┌──────────────┐   │
│  game_tags   │       │    games     │───┘
│──────────────│ N : 1 │──────────────│
│ game_id      │───────│ id           │
│ tag          │       │ title        │
└──────────────┘       │ genres[]     │
                        │ platforms[]  │
┌──────────────┐       │ avg_rating   │
│ interactions │ N : 1 │ review_count │
│──────────────│───────│ cover_image  │
│ user_id      │       │ affiliate_url│
│ game_id      │       └──────────────┘
│ type         │
│ (wishlist /  │
│  playing /   │
│  completed / │
│  dropped)    │
└──────────────┘
```

**PostgreSQL 확장:** `uuid-ossp`, `pg_trgm`  
**인덱스:** `genres`, `platforms`에 GIN 인덱스 / `title`에 `gin_trgm_ops` (LIKE 검색 성능)  
**RLS:** 모든 테이블에 Row Level Security 정책 적용

---

## 추천 알고리즘

현재 Phase 1 구현 상태이며, Phase 2에서 협업 필터링으로 고도화 예정입니다.

**현재 (Phase 1)**
```
비로그인 → avg_rating 내림차순 상위 12개

로그인  → user_preferences.preferred_genres overlap 필터
        → 이미 interactions 기록이 있는 게임 제외
        → avg_rating 내림차순 정렬
```

**목표 (Phase 2)**
```
유사 유저 기반 CF (50%) + 게임 특성 유사도 (30%) + 행동 데이터 (20%)
```

---

## 인증 플로우

```
회원가입
  /signup → signUp({ email, password, username })
          → 이메일 인증 코드 발송
          → /auth/callback?code=XXX
          → exchangeCodeForSession
          → /onboarding (취향 초기 설정)

로그인
  /login  → Server Action: username → profiles 조회 → admin API로 email 역조회
          → signInWithPassword(email, password)
          → redirect("/")

비밀번호 찾기
  /forgot-password → username → profiles → admin API로 email 조회
                   → resetPasswordForEmail
                   → /auth/callback?next=/reset-password
                   → OTP verifyOtp → /reset-password
                   ※ username 존재 여부 무관 항상 success: true (열거 공격 방지)

미들웨어 보호 경로
  /profile, /onboarding → 비로그인 시 /login 리다이렉트
  /admin/*              → 비로그인 시 /login?next=... 리다이렉트
                          (로그인 후 is_admin 메타데이터로 권한 재검증)
```

---

## 프로젝트 구조

```
GameTaste/
├── app/
│   ├── (home)/              # 홈 페이지 (맞춤 추천 그리드)
│   ├── games/               # 게임 목록 + [id] 상세 페이지
│   ├── recommendations/     # 전체 추천 목록
│   ├── taste-test/          # 7문항 퀴즈형 취향 테스트
│   ├── profile/             # 취향 프로필 + 시각화 차트
│   ├── onboarding/          # 3단계 초기 취향 설정
│   ├── admin/               # 어드민 대시보드 (게임/유저/리뷰 관리)
│   ├── login/               # 로그인
│   ├── signup/              # 회원가입
│   ├── forgot-password/     # 비밀번호 찾기
│   ├── reset-password/      # 비밀번호 재설정
│   └── auth/callback/       # OTP 코드 교환 Route Handler
│
├── components/
│   ├── games/               # GameCard, GameList
│   ├── reviews/             # ReviewForm, ReviewList
│   ├── profile/             # TasteProfileChart (순수 CSS 바 차트)
│   ├── layout/              # Navbar, Footer
│   ├── providers/           # QueryProvider (TanStack Query)
│   └── ui/                  # Badge, Button, Card, StarRating
│
├── hooks/                   # React Query 커스텀 훅
│   ├── useGames.ts
│   ├── useReviews.ts
│   ├── useInteractions.ts
│   ├── useProfile.ts
│   └── useRecommendations.ts
│
├── lib/supabase/            # Supabase 클라이언트 3계층
│   ├── client.ts            # 브라우저용 (anon key)
│   ├── server.ts            # 서버용 (쿠키 기반 SSR)
│   └── admin.ts             # 서비스 롤 (어드민 전용)
│
├── supabase/
│   └── schema.sql           # DB 스키마 + RLS 정책
│
├── types/index.ts           # TypeScript 공통 타입
└── scripts/seed-games.mjs  # 초기 게임 데이터 시드 스크립트
```

## 로드맵

- **Phase 1** ✅ 기본 게임 리스트, 리뷰, 취향 설정, 단순 필터 기반 추천
- **Phase 2** 🚧 협업 필터링 기반 추천 고도화 (유사 유저 50% + 게임 유사도 30% + 행동 데이터 20%)
- **Phase 3** 📋 AI 리뷰 요약, 취향 개인화 심화, 소셜 기능 (팔로우, 피드)
