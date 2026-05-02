-- GameTaste 데이터베이스 스키마
-- Supabase SQL Editor에서 실행하세요

-- ============================================
-- EXTENSIONS
-- ============================================
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm"; -- 텍스트 검색 성능 향상

-- ============================================
-- TABLES
-- ============================================

-- 게임 테이블
create table if not exists public.games (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  cover_image_url text,
  genres text[] not null default '{}',
  platforms text[] not null default '{}',
  release_date date,
  developer text,
  publisher text,
  avg_rating numeric(3, 1) not null default 0,
  review_count integer not null default 0,
  affiliate_url text,
  created_at timestamptz not null default now()
);

-- 게임 태그 테이블
create table if not exists public.game_tags (
  id uuid primary key default uuid_generate_v4(),
  game_id uuid not null references public.games(id) on delete cascade,
  tag text not null,
  unique (game_id, tag)
);

-- 사용자 프로필 테이블 (auth.users를 확장)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now()
);

-- 사용자 취향 설정 테이블
create table if not exists public.user_preferences (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  preferred_genres text[] not null default '{}',
  preferred_platforms text[] not null default '{}',
  play_style text check (play_style in ('casual', 'hardcore', 'mixed')),
  weekly_play_hours integer,
  onboarding_completed boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 리뷰 테이블
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  rating numeric(3, 1) not null check (rating >= 0 and rating <= 5),
  play_hours integer,
  pros text,
  cons text,
  body text,
  recommend boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, game_id)
);

-- 사용자 행동 데이터 테이블
create table if not exists public.interactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  type text not null check (type in ('view', 'wishlist', 'playing', 'completed', 'dropped')),
  created_at timestamptz not null default now(),
  unique (user_id, game_id, type)
);

-- ============================================
-- INDEXES
-- ============================================
create index if not exists idx_games_genres on public.games using gin(genres);
create index if not exists idx_games_platforms on public.games using gin(platforms);
create index if not exists idx_games_avg_rating on public.games(avg_rating desc);
create index if not exists idx_reviews_game_id on public.reviews(game_id);
create index if not exists idx_reviews_user_id on public.reviews(user_id);
create index if not exists idx_interactions_user_id on public.interactions(user_id);
create index if not exists idx_interactions_game_id on public.interactions(game_id);
create index if not exists idx_game_tags_game_id on public.game_tags(game_id);
create index if not exists idx_games_title_trgm on public.games using gin(title gin_trgm_ops);
create unique index if not exists games_title_unique on public.games (title);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- 리뷰 작성/수정 시 게임 평균 평점 업데이트
create or replace function update_game_rating()
returns trigger as $$
begin
  update public.games
  set
    avg_rating = (
      select round(avg(rating)::numeric, 1)
      from public.reviews
      where game_id = coalesce(new.game_id, old.game_id)
    ),
    review_count = (
      select count(*)
      from public.reviews
      where game_id = coalesce(new.game_id, old.game_id)
    )
  where id = coalesce(new.game_id, old.game_id);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_review_change
  after insert or update or delete on public.reviews
  for each row execute function update_game_rating();

-- 신규 유저 가입 시 프로필 자동 생성
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  );
  insert into public.user_preferences (user_id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- updated_at 자동 갱신
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger reviews_updated_at
  before update on public.reviews
  for each row execute function update_updated_at();

create or replace trigger user_preferences_updated_at
  before update on public.user_preferences
  for each row execute function update_updated_at();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

alter table public.games enable row level security;
alter table public.game_tags enable row level security;
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.reviews enable row level security;
alter table public.interactions enable row level security;

-- games: 누구나 읽기 가능
create policy "games_select" on public.games for select using (true);

-- game_tags: 누구나 읽기 가능
create policy "game_tags_select" on public.game_tags for select using (true);

-- profiles: 본인만 수정 가능, 누구나 읽기 가능
create policy "profiles_select" on public.profiles for select using (true);
create policy "profiles_update" on public.profiles for update using (auth.uid() = id);

-- user_preferences: 본인만 접근 가능
create policy "user_preferences_select" on public.user_preferences for select using (auth.uid() = user_id);
create policy "user_preferences_update" on public.user_preferences for update using (auth.uid() = user_id);

-- reviews: 누구나 읽기, 본인만 작성/수정/삭제
create policy "reviews_select" on public.reviews for select using (true);
create policy "reviews_insert" on public.reviews for insert with check (auth.uid() = user_id);
create policy "reviews_update" on public.reviews for update using (auth.uid() = user_id);
create policy "reviews_delete" on public.reviews for delete using (auth.uid() = user_id);

-- interactions: 본인만 읽기/쓰기
create policy "interactions_select" on public.interactions for select using (auth.uid() = user_id);
create policy "interactions_insert" on public.interactions for insert with check (auth.uid() = user_id);
create policy "interactions_delete" on public.interactions for delete using (auth.uid() = user_id);

-- ============================================
-- SAMPLE DATA (개발용)
-- ============================================
insert into public.games (title, description, genres, platforms, developer, publisher, release_date, avg_rating, review_count)
values
  ('엘든 링', '광활한 세계를 누비며 도전적인 전투를 즐기는 액션 RPG', array['RPG', '액션'], array['PC', 'PS5', 'XBOX'], '프롬소프트웨어', '반다이 남코', '2022-02-25', 9.5, 0),
  ('발로란트', '전략과 정밀한 사격이 결합된 5v5 전술 FPS', array['FPS'], array['PC'], '라이엇 게임즈', '라이엇 게임즈', '2020-06-02', 8.2, 0),
  ('리그 오브 레전드', '세계 최대 플레이어 규모의 전략적 팀 배틀 게임', array['MOBA'], array['PC'], '라이엇 게임즈', '라이엇 게임즈', '2009-10-27', 7.8, 0),
  ('젤다의 전설: 왕국의 눈물', '하이럴 왕국을 무대로 한 오픈 월드 어드벤처', array['어드벤처', 'RPG'], array['닌텐도'], '닌텐도 EPD', '닌텐도', '2023-05-12', 9.7, 0),
  ('스타듀 밸리', '자신만의 농장을 일구며 마을 사람들과 교류하는 힐링 시뮬레이션', array['시뮬레이션', '인디'], array['PC', '닌텐도', '모바일'], 'ConcernedApe', 'ConcernedApe', '2016-02-26', 9.0, 0),
  ('호라이즌 포비든 웨스트', '로봇 공룡이 지배하는 세계를 탐험하는 액션 RPG', array['RPG', '액션'], array['PS5'], '게릴라 게임즈', '소니 인터랙티브 엔터테인먼트', '2022-02-18', 8.8, 0)
on conflict do nothing;
