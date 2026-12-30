-- Run once in the Supabase SQL editor.

create table public.updates (
  id             text primary key default gen_random_uuid()::text,
  category       text not null check (category in ('offer','notice','announcement','hours')),
  title_en       text not null,
  title_bn       text,
  body_en        text not null,
  body_bn        text,
  publish_at     timestamptz not null default now(),
  expires_at     timestamptz,
  published      boolean not null default false,
  show_in_ticker boolean not null default false,
  service_id     text,               -- an id from data/content.ts, e.g. 'mug-printing'
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index updates_live_idx on public.updates (published, publish_at desc);

create table public.inquiries (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text not null,
  phone      text not null,
  service    text not null,
  message    text not null default '',
  lang       text not null default 'en',
  status     text not null default 'new' check (status in ('new','contacted','done','spam'))
);

-- No public policies: only the server (service role / secret key) can read or write.
alter table public.updates enable row level security;
alter table public.inquiries enable row level security;
grant all on public.updates, public.inquiries to service_role;
