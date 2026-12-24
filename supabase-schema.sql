-- The Climate Architects — Supabase schema (reference)
-- ONLY run this if the users/audits tables do not already exist.
-- Check Table Editor first; running CREATE TABLE on existing tables will error harmlessly.
create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  password_hash text not null,
  company text,
  industry text,
  plan text not null default 'free',
  role text not null default 'user',
  created_at timestamptz not null default now()
);

create table if not exists public.audits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  score int not null default 0,
  applicable int not null default 0,
  compliant int not null default 0,
  high_gaps int not null default 0,
  gaps jsonb not null default '[]'::jsonb,
  answers jsonb not null default '{}'::jsonb,
  ai_insight text not null default '',
  market text not null default 'sg',
  created_at timestamptz not null default now()
);

-- The Vercel API uses the Supabase secret/service key server-side, which bypasses RLS.
-- Keep RLS on with no public policies so the tables are not readable from the browser.
alter table public.users enable row level security;
alter table public.audits enable row level security;
