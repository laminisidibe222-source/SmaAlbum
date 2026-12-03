-- Récupération de compte SmaAlbum : jetons à usage unique (hachés), et un
-- horodatage qui périme les sessions JWT ouvertes avant le changement.
-- Purement additif : aucune colonne ni ligne existante n'est touchée.

alter table public.users add column if not exists password_changed_at timestamptz not null default now();

create table if not exists public.password_resets (
  id         text primary key not null,
  user_id    uuid not null references public.users(id) on delete cascade,
  token_hash text not null unique,
  ip_hash    text,
  expires_at timestamptz not null,
  used_at    timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists password_resets_user_idx on public.password_resets (user_id, created_at desc);
create index if not exists password_resets_ip_idx on public.password_resets (ip_hash, created_at desc);
