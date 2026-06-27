-- schema.sql — DOMINA.IA Club · tabela de waitlist
-- Aplicar no Supabase (SQL Editor ou via CLI `supabase db push`).

create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null unique,
  source      text default 'landing',
  created_at  timestamptz default now()
);

-- RLS: a anon key é pública (vai no frontend). Travamos o acesso ao mínimo:
-- apenas INSERT anônimo é permitido. Ninguém anônimo lê/edita/apaga a lista.
alter table public.waitlist enable row level security;

drop policy if exists "anon can insert waitlist" on public.waitlist;
create policy "anon can insert waitlist"
  on public.waitlist for insert
  to anon
  with check (true);

-- Leitura só para service_role (dashboard / backend), nunca anon.
-- (sem policy de select para anon = select bloqueado por padrão sob RLS)

-- índice para consulta por data no painel admin
create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);
