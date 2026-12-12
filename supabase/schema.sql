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
  is_active boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (pharmacy_id, name)
);
alter table public.products add column if not exists is_active boolean not null default true;
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'products_price_nonnegative'
      and conrelid = 'public.products'::regclass
  ) then
    alter table public.products add constraint products_price_nonnegative
      check (price is null or price >= 0);
  end if;
end;
$$;

create index if not exists products_pharmacy_barcode_idx
  on public.products (pharmacy_id, barcode);
create index if not exists products_expiry_idx
  on public.products (pharmacy_id, expiry_date);
create index if not exists products_search_idx
  on public.products using gin (
    to_tsvector('simple', coalesce(name, '') || ' ' || coalesce(active_ingredient, '') || ' ' || coalesce(barcode, ''))
  );
create unique index if not exists products_id_pharmacy_uidx
  on public.products (id, pharmacy_id);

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

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  name text not null,
  contact_name text,
  phone text,
  email text,
  address text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (pharmacy_id, name)
);

create table if not exists public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  created_by uuid references auth.users(id) on delete set null,
  movement_type text not null check (movement_type in ('sale', 'restock', 'adjustment', 'return')),
  quantity_change integer not null check (quantity_change <> 0),
  reference text,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  created_by uuid not null references auth.users(id),
  sale_number bigint generated always as identity,
  status text not null default 'completed' check (status in ('completed', 'voided', 'refunded')),
  subtotal numeric(12,3) not null check (subtotal >= 0),
  discount numeric(12,3) not null default 0 check (discount >= 0),
  total numeric(12,3) not null check (total >= 0),
  notes text,
  created_at timestamptz not null default now(),
  unique (pharmacy_id, sale_number),
  unique (id, pharmacy_id)
);

create table if not exists public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null,
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  product_id uuid not null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,3) not null check (unit_price >= 0),
  line_total numeric(12,3) generated always as (quantity * unit_price) stored,
  foreign key (sale_id, pharmacy_id) references public.sales(id, pharmacy_id) on delete cascade,
  foreign key (product_id, pharmacy_id) references public.products(id, pharmacy_id) on delete restrict
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  pharmacy_id uuid not null references public.pharmacies(id) on delete cascade,
  sale_id uuid not null unique,
  invoice_number bigint generated always as identity,
  payment_method text not null default 'cash' check (payment_method in ('cash', 'card', 'knet', 'other')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid', 'partially_paid', 'refunded')),
  paid_amount numeric(12,3) not null default 0 check (paid_amount >= 0),
  due_date date,
  notes text,
  created_at timestamptz not null default now(),
  unique (pharmacy_id, invoice_number),
  foreign key (sale_id, pharmacy_id) references public.sales(id, pharmacy_id) on delete restrict
);

create or replace function public.validate_invoice_payment()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  sale_total numeric(12,3);
begin
  select total into sale_total
  from public.sales
  where id = new.sale_id and pharmacy_id = new.pharmacy_id;
  if sale_total is null then raise exception 'Invoice sale not found'; end if;
  if new.paid_amount > sale_total then raise exception 'Paid amount exceeds invoice total'; end if;
  if new.payment_status = 'paid' and new.paid_amount <> sale_total then
    raise exception 'Paid invoice amount must equal the sale total';
  end if;
  if new.payment_status = 'partially_paid' and (new.paid_amount <= 0 or new.paid_amount >= sale_total) then
    raise exception 'Partial payment must be greater than zero and less than invoice total';
  end if;
  if new.payment_status = 'unpaid' and new.paid_amount <> 0 then
    raise exception 'Unpaid invoices cannot have a paid amount';
  end if;
  return new;
end;
$$;

drop trigger if exists invoices_payment_guard on public.invoices;
create trigger invoices_payment_guard
before insert or update of sale_id, pharmacy_id, payment_status, paid_amount on public.invoices
for each row execute function public.validate_invoice_payment();

create or replace function public.record_inventory_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  quantity_delta integer;
  source_type text;
  source_reference text;
begin
  quantity_delta := case when tg_op = 'INSERT' then new.quantity else new.quantity - old.quantity end;
  if quantity_delta = 0 then return new; end if;

  source_type := coalesce(
    nullif(current_setting('app.inventory_movement_type', true), ''),
    case when tg_op = 'INSERT' then 'restock' else 'adjustment' end
  );
  if source_type not in ('sale', 'restock', 'adjustment', 'return') then source_type := 'adjustment'; end if;
  source_reference := nullif(current_setting('app.inventory_reference', true), '');

  insert into public.inventory_movements
    (pharmacy_id, product_id, created_by, movement_type, quantity_change, reference)
  values
    (new.pharmacy_id, new.id, auth.uid(), source_type, quantity_delta, source_reference);
  return new;
end;
$$;

drop trigger if exists products_inventory_audit on public.products;
create trigger products_inventory_audit
after insert or update of quantity on public.products
for each row execute function public.record_inventory_change();

create index if not exists suppliers_pharmacy_idx on public.suppliers (pharmacy_id, name);
create index if not exists inventory_movements_pharmacy_time_idx on public.inventory_movements (pharmacy_id, created_at desc);
create index if not exists inventory_movements_product_idx on public.inventory_movements (product_id, created_at desc);
create index if not exists sales_pharmacy_time_idx on public.sales (pharmacy_id, created_at desc);
create index if not exists invoices_pharmacy_time_idx on public.invoices (pharmacy_id, created_at desc);

create or replace function public.create_sale(
  target_pharmacy uuid,
  sale_lines jsonb,
  target_discount numeric default 0,
  target_payment_method text default 'cash',
  target_payment_status text default 'unpaid',
  target_paid_amount numeric default 0,
  target_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  sale_id uuid := pg_catalog.gen_random_uuid();
  invoice_id uuid := pg_catalog.gen_random_uuid();
  line jsonb;
  product_row public.products%rowtype;
  item_quantity integer;
  item_price numeric(12,3);
  computed_subtotal numeric(12,3) := 0;
  computed_total numeric(12,3);
begin
  if not public.has_pharmacy_permission(target_pharmacy, 'sales.write') then
    raise exception 'Not authorized to create sales';
  end if;
  if jsonb_typeof(sale_lines) is distinct from 'array' then
    raise exception 'Sale must contain at least one product';
  end if;
  if jsonb_array_length(sale_lines) = 0 then
    raise exception 'Sale must contain at least one product';
  end if;
  if target_payment_method not in ('cash', 'card', 'knet', 'other') then
    raise exception 'Unsupported payment method';
  end if;
  if target_payment_status not in ('unpaid', 'paid', 'partially_paid') then
    raise exception 'Unsupported payment status';
  end if;

  for line in select value from jsonb_array_elements(sale_lines) as items(value)
  loop
    item_quantity := (line ->> 'quantity')::integer;
    if item_quantity <= 0 then raise exception 'Sale quantities must be positive'; end if;

    select * into product_row
    from public.products
    where id = (line ->> 'product_id')::uuid and pharmacy_id = target_pharmacy and is_active
    for update;
    if not found then raise exception 'Product not found'; end if;
    if product_row.quantity < item_quantity then
      raise exception 'Insufficient inventory for product: %', product_row.name;
    end if;
    item_price := product_row.price;
    if item_price is null or item_price < 0 then raise exception 'Invalid product price'; end if;
    computed_subtotal := computed_subtotal + item_quantity * item_price;
  end loop;

  if target_discount < 0 or target_discount > computed_subtotal then
    raise exception 'Discount exceeds the sale subtotal';
  end if;
  computed_total := computed_subtotal - target_discount;
  if target_paid_amount < 0 or target_paid_amount > computed_total then
    raise exception 'Paid amount is outside the sale total';
  end if;
  if target_payment_status = 'paid' and target_paid_amount <> computed_total then
    target_paid_amount := computed_total;
  elsif target_payment_status = 'unpaid' then
    target_paid_amount := 0;
  elsif target_payment_status = 'partially_paid' and (target_paid_amount <= 0 or target_paid_amount >= computed_total) then
    raise exception 'Partial payment must be greater than zero and less than the total';
  end if;

  insert into public.sales (id, pharmacy_id, created_by, subtotal, discount, total, notes)
  values (sale_id, target_pharmacy, auth.uid(), computed_subtotal, target_discount, computed_total, target_notes);

  perform set_config('app.inventory_movement_type', 'sale', true);
  perform set_config('app.inventory_reference', sale_id::text, true);
  for line in select value from jsonb_array_elements(sale_lines) as items(value)
  loop
    item_quantity := (line ->> 'quantity')::integer;
    select * into product_row
    from public.products
    where id = (line ->> 'product_id')::uuid and pharmacy_id = target_pharmacy and is_active
    for update;
    item_price := product_row.price;

    insert into public.sale_items (sale_id, pharmacy_id, product_id, product_name, quantity, unit_price)
    values (sale_id, target_pharmacy, product_row.id, product_row.name, item_quantity, item_price);

    update public.products set quantity = quantity - item_quantity, updated_at = now()
    where id = product_row.id;
  end loop;
  perform set_config('app.inventory_movement_type', '', true);
  perform set_config('app.inventory_reference', '', true);

  insert into public.invoices
    (id, pharmacy_id, sale_id, payment_method, payment_status, paid_amount, notes)
  values (
    invoice_id,
    target_pharmacy,
    sale_id,
    target_payment_method,
    target_payment_status,
    target_paid_amount,
    target_notes
  );
  return sale_id;
end;
$$;

create or replace function public.void_sale(target_sale uuid, target_pharmacy uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  sale_row public.sales%rowtype;
  item public.sale_items%rowtype;
begin
  if not public.has_pharmacy_permission(target_pharmacy, 'sales.write') then
    raise exception 'Not authorized to void sales';
  end if;
  select * into sale_row from public.sales
  where id = target_sale and pharmacy_id = target_pharmacy
  for update;
  if not found or sale_row.status <> 'completed' then
    raise exception 'Sale not found or already voided';
  end if;

  update public.sales set status = 'voided' where id = target_sale;
  perform set_config('app.inventory_movement_type', 'return', true);
  perform set_config('app.inventory_reference', target_sale::text, true);
  for item in select * from public.sale_items where sale_id = target_sale and pharmacy_id = target_pharmacy
  loop
    update public.products set quantity = quantity + item.quantity, updated_at = now()
    where id = item.product_id and pharmacy_id = target_pharmacy;
  end loop;
  perform set_config('app.inventory_movement_type', '', true);
  perform set_config('app.inventory_reference', '', true);
  update public.invoices
  set payment_status = case when paid_amount > 0 then 'refunded' else 'unpaid' end
  where sale_id = target_sale and pharmacy_id = target_pharmacy;
end;
$$;

create or replace function public.has_pharmacy_access(target_pharmacy uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid()
      and p.pharmacy_id = target_pharmacy
      and p.is_active = true
  );
$$;

revoke all on function public.create_sale(uuid, jsonb, numeric, text, text, numeric, text) from public, anon;
grant execute on function public.create_sale(uuid, jsonb, numeric, text, text, numeric, text) to authenticated;
revoke all on function public.void_sale(uuid, uuid) from public, anon;
grant execute on function public.void_sale(uuid, uuid) to authenticated;

create or replace function public.has_pharmacy_permission(target_pharmacy uuid, target_permission text)
returns boolean
language sql
stable
security definer
set search_path = ''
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
alter table public.suppliers enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.sales enable row level security;
alter table public.sale_items enable row level security;
alter table public.invoices enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update, delete on
  public.pharmacies,
  public.profiles,
  public.products,
  public.import_batches,
  public.customer_orders,
  public.suppliers,
  public.inventory_movements,
  public.sales,
  public.sale_items,
  public.invoices
to authenticated;
revoke insert on public.inventory_movements, public.sales, public.sale_items, public.invoices from authenticated;
revoke update on public.invoices from authenticated;
grant update (payment_method, payment_status, paid_amount, due_date, notes) on public.invoices to authenticated;
revoke all on function public.record_inventory_change() from public, anon, authenticated;
revoke all on function public.validate_invoice_payment() from public, anon, authenticated;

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
  for select to authenticated using (
    public.has_pharmacy_permission(pharmacy_id, 'products.read')
    or public.has_pharmacy_permission(pharmacy_id, 'products.write')
    or public.has_pharmacy_permission(pharmacy_id, 'sales.write')
    or public.has_pharmacy_permission(pharmacy_id, 'prescriptions.read')
    or public.has_pharmacy_permission(pharmacy_id, 'inventory.write')
  );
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
drop policy if exists "authorized users delete orders" on public.customer_orders;
create policy "authorized users delete orders" on public.customer_orders
  for delete to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'orders.write'));

drop policy if exists "authorized users read suppliers" on public.suppliers;
create policy "authorized users read suppliers" on public.suppliers
  for select to authenticated using (
    public.has_pharmacy_permission(pharmacy_id, 'suppliers.read')
    or public.has_pharmacy_permission(pharmacy_id, 'suppliers.write')
  );
drop policy if exists "authorized users add suppliers" on public.suppliers;
create policy "authorized users add suppliers" on public.suppliers
  for insert to authenticated with check (public.has_pharmacy_permission(pharmacy_id, 'suppliers.write'));
drop policy if exists "authorized users update suppliers" on public.suppliers;
create policy "authorized users update suppliers" on public.suppliers
  for update to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'suppliers.write'))
  with check (public.has_pharmacy_permission(pharmacy_id, 'suppliers.write'));
drop policy if exists "authorized users delete suppliers" on public.suppliers;
create policy "authorized users delete suppliers" on public.suppliers
  for delete to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'suppliers.write'));

drop policy if exists "authorized users read inventory movements" on public.inventory_movements;
create policy "authorized users read inventory movements" on public.inventory_movements
  for select to authenticated using (
    public.has_pharmacy_permission(pharmacy_id, 'inventory.write')
    or public.has_pharmacy_permission(pharmacy_id, 'sales.read')
  );
drop policy if exists "authorized users read sales" on public.sales;
create policy "authorized users read sales" on public.sales
  for select to authenticated using (
    public.has_pharmacy_permission(pharmacy_id, 'sales.read')
    or public.has_pharmacy_permission(pharmacy_id, 'sales.write')
  );
drop policy if exists "authorized users read sale items" on public.sale_items;
create policy "authorized users read sale items" on public.sale_items
  for select to authenticated using (
    public.has_pharmacy_permission(pharmacy_id, 'sales.read')
    or public.has_pharmacy_permission(pharmacy_id, 'sales.write')
  );
drop policy if exists "authorized users read invoices" on public.invoices;
create policy "authorized users read invoices" on public.invoices
  for select to authenticated using (
    public.has_pharmacy_permission(pharmacy_id, 'invoices.read')
    or public.has_pharmacy_permission(pharmacy_id, 'invoices.write')
  );
drop policy if exists "authorized users update invoices" on public.invoices;
create policy "authorized users update invoices" on public.invoices
  for update to authenticated using (public.has_pharmacy_permission(pharmacy_id, 'invoices.write'))
  with check (public.has_pharmacy_permission(pharmacy_id, 'invoices.write'));

do $$
declare table_name text;
begin
  foreach table_name in array array['products', 'profiles', 'customer_orders', 'suppliers', 'sales', 'sale_items', 'invoices', 'inventory_movements'] loop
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
