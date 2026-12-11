create extension if not exists pgcrypto;

create table if not exists public.pharmacies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_user_id uuid references auth.users(id) on delete set null,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  username text not null unique,
  display_name text not null,
  phone text,
  contact_email text,
  role text not null default 'staff' check (role in ('admin', 'staff')),
  permissions jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists contact_email text;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  name text not null,
  active_ingredient text,
  barcode text,
  price numeric(12,3),
  quantity integer not null default 0 check (quantity >= 0),
  category text not null default 'غير مصنف',
  requires_prescription boolean,
  refrigerated boolean,
  expiry_date date,
  image_url text,
  updated_at timestamptz not null default now(),
  unique (pharmacy_id, name)
);

create index if not exists products_pharmacy_barcode_idx
  on public.products (pharmacy_id, barcode);
create index if not exists products_expiry_idx
  on public.products (pharmacy_id, expiry_date);
create index if not exists products_search_idx
  on public.products using gin (
    to_tsvector('simple', coalesce(name, '') || ' ' || coalesce(active_ingredient, '') || ' ' || coalesce(barcode, ''))
  );

create table if not exists public.import_batches (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  created_by uuid not null references auth.users(id),
  source text not null check (source in ('moh', 'inventory')),
  file_name text not null,
  row_count integer not null default 0,
  imported_count integer not null default 0,
  failed_count integer not null default 0,
  status text not null default 'processing' check (status in ('processing', 'completed', 'failed')),
  created_at timestamptz not null default now()
);
alter table public.import_batches add column if not exists status text not null default 'processing'
  check (status in ('processing', 'completed', 'failed'));

create table if not exists public.customer_orders (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  created_by uuid not null references auth.users(id),
  customer_name text not null,
  phone text not null,
  order_type text not null check (order_type in ('delivery', 'reservation')),
  address text,
  items jsonb not null default '[]'::jsonb,
  notes text,
  status text not null default 'new' check (status in ('new', 'ready', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create or replace function public.has_pharmacy_access(target_pharmacy uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid()
      and p.pharmacy_id = target_pharmacy
      and p.is_active = true
  );
$$;

create or replace function public.has_pharmacy_permission(target_pharmacy uuid, target_permission text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid()
      and p.pharmacy_id = target_pharmacy
      and p.is_active = true
      and (
        p.role = 'admin'
        or coalesce((p.permissions ->> target_permission)::boolean, false)
      )
  );
$$;

alter table public.pharmacies enable row level security;
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.import_batches enable row level security;
alter table public.customer_orders enable row level security;

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "members upload product images" on storage.objects;
create policy "members upload product images" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'product-images'
    and public.has_pharmacy_permission(split_part(name, '/', 1)::uuid, 'products.write')
  );
drop policy if exists "members replace product images" on storage.objects;
create policy "members replace product images" on storage.objects
  for update to authenticated using (
    bucket_id = 'product-images'
    and public.has_pharmacy_permission(split_part(name, '/', 1)::uuid, 'products.write')
  );
drop policy if exists "members delete product images" on storage.objects;
create policy "members delete product images" on storage.objects
  for delete to authenticated using (
    bucket_id = 'product-images'
    and public.has_pharmacy_permission(split_part(name, '/', 1)::uuid, 'products.write')
  );

drop policy if exists "members read pharmacy" on public.pharmacies;
create policy "members read pharmacy" on public.pharmacies
  for select to authenticated using (public.has_pharmacy_access(id));
drop policy if exists "admins update pharmacy" on public.pharmacies;
create policy "admins update pharmacy" on public.pharmacies
  for update to authenticated using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.pharmacy_id = pharmacies.id and p.role = 'admin' and p.is_active)
  ) with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.pharmacy_id = pharmacies.id and p.role = 'admin' and p.is_active)
  );

drop policy if exists "members read profiles" on public.profiles;
create policy "members read profiles" on public.profiles
  for select to authenticated using (
    id = auth.uid()
    or public.has_pharmacy_permission(pharmacy_id, 'staff.manage')
  );
drop policy if exists "members read products" on public.products;
create policy "members read products" on public.products
  for select to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'products.read'));
drop policy if exists "authorized users insert products" on public.products;
create policy "authorized users insert products" on public.products
  for insert to authenticated with check (public.has_pharmacy_permission(pharmacy_id, 'products.write'));
drop policy if exists "authorized users update products" on public.products;
create policy "authorized users update products" on public.products
  for update to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'products.write'))
  with check (public.has_pharmacy_permission(pharmacy_id, 'products.write'));
drop policy if exists "authorized users delete products" on public.products;
create policy "authorized users delete products" on public.products
  for delete to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'products.write'));

drop policy if exists "members read import batches" on public.import_batches;
create policy "members read import batches" on public.import_batches
  for select to authenticated using (public.has_pharmacy_access(pharmacy_id));
drop policy if exists "authorized users create import batches" on public.import_batches;
create policy "authorized users create import batches" on public.import_batches
  for insert to authenticated with check (
    public.has_pharmacy_permission(pharmacy_id, 'imports.write') and created_by = auth.uid()
  );
drop policy if exists "authorized users update import batches" on public.import_batches;
create policy "authorized users update import batches" on public.import_batches
  for update to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'imports.write'))
  with check (public.has_pharmacy_permission(pharmacy_id, 'imports.write'));

drop policy if exists "members read orders" on public.customer_orders;
create policy "members read orders" on public.customer_orders
  for select to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'orders.write'));
drop policy if exists "authorized users create orders" on public.customer_orders;
create policy "authorized users create orders" on public.customer_orders
  for insert to authenticated with check (
    public.has_pharmacy_permission(pharmacy_id, 'orders.write') and created_by = auth.uid()
  );
drop policy if exists "authorized users update orders" on public.customer_orders;
create policy "authorized users update orders" on public.customer_orders
  for update to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'orders.write'))
  with check (public.has_pharmacy_permission(pharmacy_id, 'orders.write'));

do $$
declare table_name text;
begin
  foreach table_name in array array['products', 'profiles', 'customer_orders'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', table_name);
    exception
      when duplicate_object then null;
      when undefined_object then null;
    end;
  end loop;
end;
$$;

-- Create the first admin only after creating that person in Supabase Auth.
-- Replace the email and pharmacy name, then run this block once in SQL Editor.
-- Do not expose service-role credentials in the browser.
-- insert into public.pharmacies (name, owner_user_id)
-- select 'صيدليتي', id from auth.users where email = 'owner@example.com'
-- returning id;
-- Then use the returned pharmacy UUID:
-- insert into public.profiles (id, pharmacy_id, username, display_name, role)
-- select id, 'PHARMACY_UUID_HERE', 'owner', 'مالك الصيدلية', 'admin'
-- from auth.users where email = 'owner@example.com';
