-- SmaAlbum schema (Neon Postgres)
create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name varchar(120) not null,
  email varchar(255) unique not null,
  password_hash varchar(255) not null,
  created_at timestamptz not null default now()
);

create table if not exists collectors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  title varchar(160) not null,
  couple_names varchar(160),
  event_date date,
  location varchar(160),
  note text,
  slug varchar(64) unique not null,
  amount int not null default 5000,
  status varchar(20) not null default 'pending',
  paid_at timestamptz,
  provider varchar(40),
  provider_token varchar(255),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists photos (
  id uuid primary key default gen_random_uuid(),
  collector_id uuid not null references collectors(id) on delete cascade,
  data text not null,
  mime varchar(40) not null default 'image/jpeg',
  bytes int not null default 0,
  width int,
  height int,
  created_at timestamptz not null default now()
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  collector_id uuid not null references collectors(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  amount int not null,
  currency varchar(8) not null default 'XOF',
  status varchar(20) not null default 'pending',
  reference varchar(120) unique not null,
  provider varchar(40) not null default 'saspay',
  created_at timestamptz not null default now()
);

create index if not exists idx_collectors_user on collectors(user_id);
create index if not exists idx_collectors_slug on collectors(slug);
create index if not exists idx_photos_collector on photos(collector_id);
create index if not exists idx_payments_collector on payments(collector_id);
create index if not exists idx_payments_reference on payments(reference);
