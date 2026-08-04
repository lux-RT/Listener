create extension if not exists "pgcrypto";

create table if not exists public.visitor_messages (
  id uuid primary key default gen_random_uuid(),
  name text check (name is null or char_length(name) <= 40),
  content text not null check (char_length(content) between 1 and 500),
  created_at timestamptz not null default now(),
  approved boolean not null default true
);

create index if not exists visitor_messages_created_at_idx on public.visitor_messages (created_at desc);

create table if not exists public.moments (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 80),
  content text not null check (char_length(content) between 1 and 1000),
  captured_at timestamptz not null,
  created_at timestamptz not null default now(),
  is_public boolean not null default true
);

create index if not exists moments_captured_at_idx on public.moments (captured_at desc);

alter table public.visitor_messages enable row level security;
alter table public.moments enable row level security;

create policy "approved messages are publicly readable"
  on public.visitor_messages for select
  using (approved = true);

create policy "visitors can leave messages"
  on public.visitor_messages for insert
  with check (char_length(content) between 1 and 500 and (name is null or char_length(name) <= 40));

create policy "public moments are readable"
  on public.moments for select
  using (is_public = true);
