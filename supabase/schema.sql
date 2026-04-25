-- ============================================================
-- KELO QUEST READERS — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- PROFILES (extends Supabase auth.users)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text not null default 'Reader',
  avatar_emoji text not null default '👦🏾',
  level       int not null default 1,
  xp          int not null default 0,
  stars       int not null default 0,
  coins       int not null default 0,
  streak      int not null default 0,
  last_active date,
  created_at  timestamptz default now()
);

-- CHILD PROFILES (linked to parent auth user)
create table if not exists public.children (
  id           uuid primary key default gen_random_uuid(),
  parent_id    uuid references auth.users(id) on delete cascade,
  name         text not null,
  avatar_emoji text not null default '👦🏾',
  level        int not null default 1,
  xp           int not null default 0,
  stars        int not null default 0,
  coins        int not null default 0,
  streak       int not null default 0,
  created_at   timestamptz default now()
);

alter table public.children enable row level security;

create policy "children_own" on public.children
  for all using (auth.uid() = parent_id);

-- QUESTS catalogue (seed data below)
create table if not exists public.quests (
  id          serial primary key,
  title       text not null,
  description text,
  island      int not null default 1,   -- 1=Phonics, 2=Word Power, 3=Storyland
  letter      text,                      -- e.g. 'A', 'B' …
  xp_reward   int not null default 50,
  star_reward int not null default 5,
  coin_reward int not null default 20,
  sort_order  int not null default 0
);

-- QUEST PROGRESS per user
create table if not exists public.quest_progress (
  id          bigserial primary key,
  user_id     uuid references public.profiles(id) on delete cascade,
  quest_id    int references public.quests(id) on delete cascade,
  steps_done  text[] default '{}',       -- ['say','trace','find']
  completed   boolean default false,
  completed_at timestamptz,
  unique (user_id, quest_id)
);

-- DAILY READING SESSIONS
create table if not exists public.daily_sessions (
  id            bigserial primary key,
  user_id       uuid references public.profiles(id) on delete cascade,
  session_date  date not null default current_date,
  minutes_read  int not null default 0,
  goal_claimed  boolean default false,
  unique (user_id, session_date)
);

-- EARNED BADGES
create table if not exists public.badges (
  id          bigserial primary key,
  user_id     uuid references public.profiles(id) on delete cascade,
  badge_key   text not null,            -- 'reading_star','word_master','phonics_pro'
  earned_at   timestamptz default now(),
  unique (user_id, badge_key)
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.profiles       enable row level security;
alter table public.quest_progress enable row level security;
alter table public.daily_sessions enable row level security;
alter table public.badges         enable row level security;

-- profiles: users manage their own row
create policy "profiles_own" on public.profiles
  for all using (auth.uid() = id);

-- quest_progress: users manage their own rows
create policy "qp_own" on public.quest_progress
  for all using (auth.uid() = user_id);

-- daily_sessions: users manage their own rows
create policy "ds_own" on public.daily_sessions
  for all using (auth.uid() = user_id);

-- badges: users read their own rows
create policy "badges_own" on public.badges
  for all using (auth.uid() = user_id);

-- quests: everyone can read the catalogue
create policy "quests_read" on public.quests
  for select using (true);

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGN-UP
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', 'Reader'));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- SEED — Phonics Island quests (letters A-Z)
-- ============================================================
insert into public.quests (title, description, island, letter, sort_order) values
  ('Letter A Adventure', 'Apple, Ant, Arrow — learn the letter A!', 1, 'A', 1),
  ('Letter B Quest',     'Ball, Bear, Boat — discover the letter B!', 1, 'B', 2),
  ('Letter C Challenge', 'Cat, Car, Cup — conquer the letter C!',     1, 'C', 3),
  ('Letter D Discovery', 'Dog, Duck, Drum — dive into letter D!',     1, 'D', 4),
  ('Letter E Expedition','Egg, Elf, Earth — explore the letter E!',   1, 'E', 5)
on conflict do nothing;
