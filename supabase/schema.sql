-- =====================================================================
-- Небосвод – схема на базата данни в Supabase (PostgreSQL)
-- Изпълнете целия файл в Supabase → SQL Editor → New query → Run.
-- =====================================================================

-- ---------- 1. Таблица с наблюдения (дневник) ----------
create table if not exists public.observations (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  city         text not null check (char_length(trim(city)) between 2 and 80),
  observed_on  date not null check (observed_on <= current_date),
  condition    text not null check (condition in ('ясно', 'облачно', 'дъжд', 'сняг', 'мъгла', 'буря')),
  temperature  numeric(4,1) not null check (temperature between -60 and 60),
  note         text check (note is null or char_length(note) <= 500),
  created_at   timestamptz not null default now()
);

create index if not exists observations_observed_on_idx on public.observations (observed_on desc);
create index if not exists observations_user_idx on public.observations (user_id);

-- ---------- 2. Таблица със съобщения от формуляра за контакт ----------
create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(trim(name)) between 2 and 80),
  email       text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' and char_length(email) <= 254),
  topic       text not null check (topic in ('Въпрос', 'Предложение', 'Грешка в сайта')),
  message     text not null check (char_length(trim(message)) between 10 and 2000),
  created_at  timestamptz not null default now()
);

-- ---------- 3. Row Level Security ----------
alter table public.observations     enable row level security;
alter table public.contact_messages enable row level security;

-- Наблюдения: всички могат да четат (публичен дневник)
drop policy if exists "observations_select_public" on public.observations;
create policy "observations_select_public"
  on public.observations for select
  to anon, authenticated
  using (true);

-- Само влезли потребители добавят записи и само от свое име
drop policy if exists "observations_insert_own" on public.observations;
create policy "observations_insert_own"
  on public.observations for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- Редакция само на собствените записи
drop policy if exists "observations_update_own" on public.observations;
create policy "observations_update_own"
  on public.observations for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Изтриване само на собствените записи
drop policy if exists "observations_delete_own" on public.observations;
create policy "observations_delete_own"
  on public.observations for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Съобщения: всеки може само да ИЗПРАТИ съобщение.
-- Няма политика за SELECT/UPDATE/DELETE, така че през API никой не може да чете
-- или променя чужди съобщения; те се преглеждат само в таблото на Supabase.
drop policy if exists "contact_insert_anyone" on public.contact_messages;
create policy "contact_insert_anyone"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- ---------- 4. Права за Data API ----------
-- Първо махаме правата по подразбиране (ако е включено „Automatically expose new tables“),
-- после даваме само нужните.
revoke all on public.observations, public.contact_messages from anon, authenticated;
grant select on public.observations to anon, authenticated;
grant insert, update, delete on public.observations to authenticated;
grant insert on public.contact_messages to anon, authenticated;
