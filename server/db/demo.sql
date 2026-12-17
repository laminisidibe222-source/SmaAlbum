-- Compte de démonstration SmaAlbum (lecture seule).
-- Migration purement additive : aucune colonne ni ligne existante n'est touchée.

alter table public.users add column if not exists is_demo boolean not null default false;

-- Un seul compte de démonstration à la fois : l'index unique partiel l'impose.
create unique index if not exists users_single_demo_idx on public.users ((is_demo)) where is_demo;
