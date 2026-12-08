-- Skema database Raven untuk Supabase. Jalankan sekali di SQL Editor.
-- Aman dijalankan ulang: tabel, fungsi, bucket, dan policy dibuat ulang kalau sudah ada.

-- 1. Admin: hanya user yang terdaftar di tabel ini yang boleh mengubah data.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2. Konten situs: satu baris (id 'site') berisi karya, tim, dan About dalam bentuk JSON.
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users (id) on delete set null
);

-- 3. Pesan dari form Contact.
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  type text not null default '' check (char_length(type) <= 60),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);

-- updated_at ikut berubah setiap konten disimpan.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  new.updated_by = auth.uid();
  return new;
end;
$$;

drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch before update on public.site_content
  for each row execute function public.touch_updated_at();

-- 4. Row Level Security.
alter table public.admins enable row level security;
alter table public.site_content enable row level security;
alter table public.messages enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
grant insert on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
-- Hak bawaan Postgres yang tidak dipakai REST API dicabut supaya akses seminimal mungkin.
revoke truncate, trigger, references on public.admins, public.site_content, public.messages from anon, authenticated;

drop policy if exists "konten dibaca semua orang" on public.site_content;
create policy "konten dibaca semua orang" on public.site_content
  for select to anon, authenticated using (true);

drop policy if exists "konten ditambah admin" on public.site_content;
create policy "konten ditambah admin" on public.site_content
  for insert to authenticated with check (public.is_admin());

drop policy if exists "konten diubah admin" on public.site_content;
create policy "konten diubah admin" on public.site_content
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "pesan dikirim pengunjung" on public.messages;
create policy "pesan dikirim pengunjung" on public.messages
  for insert to anon, authenticated with check (true);

drop policy if exists "pesan dibaca admin" on public.messages;
create policy "pesan dibaca admin" on public.messages
  for select to authenticated using (public.is_admin());

drop policy if exists "pesan dihapus admin" on public.messages;
create policy "pesan dihapus admin" on public.messages
  for delete to authenticated using (public.is_admin());

drop policy if exists "admin melihat dirinya" on public.admins;
create policy "admin melihat dirinya" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- 5. Storage untuk gambar dari halaman admin (publik dibaca, hanya admin yang mengunggah).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('raven-images', 'raven-images', true, 2097152, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "gambar diunggah admin" on storage.objects;
create policy "gambar diunggah admin" on storage.objects
  for insert to authenticated with check (bucket_id = 'raven-images' and public.is_admin());

drop policy if exists "gambar dihapus admin" on storage.objects;
create policy "gambar dihapus admin" on storage.objects
  for delete to authenticated using (bucket_id = 'raven-images' and public.is_admin());

-- 6. Admin pertama. Buat user di Authentication > Users, lalu jalankan baris ini dengan email user tersebut:
-- insert into public.admins (user_id) select id from auth.users where email = 'email-admin@contoh.com';
