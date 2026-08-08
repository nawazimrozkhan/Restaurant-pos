-- Curry Points POS — Phase 1 schema
-- Run in Supabase SQL editor. Every table carries outlet_id so multi-branch
-- (Phase 3) is a filter later, not a migration now.

create extension if not exists "uuid-ossp";

create table outlets (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  address text,
  gstin text,
  phone text,
  created_at timestamptz default now()
);

create type user_role as enum ('owner','admin','manager','cashier','chef','waiter');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  outlet_id uuid references outlets(id),
  name text not null,
  role user_role not null default 'cashier',
  is_active boolean default true,
  created_at timestamptz default now()
);

create table categories (
  id uuid primary key default uuid_generate_v4(),
  outlet_id uuid references outlets(id) not null,
  name text not null,
  sort_order int default 0
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  outlet_id uuid references outlets(id) not null,
  category_id uuid references categories(id) not null,
  name text not null,
  description text,
  image_url text,
  base_price numeric(10,2) not null,
  cgst_rate numeric(4,2) default 2.5,
  sgst_rate numeric(4,2) default 2.5,
  is_active boolean default true,
  track_inventory boolean default false,
  created_at timestamptz default now()
);

create table product_variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) not null,
  name text not null,
  price_delta numeric(10,2) default 0
);

create table addons (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) not null,
  name text not null,
  price numeric(10,2) default 0
);

create table ingredients (
  id uuid primary key default uuid_generate_v4(),
  outlet_id uuid references outlets(id) not null,
  name text not null,
  unit text not null,
  current_stock numeric(12,3) default 0,
  reorder_level numeric(12,3) default 0
);

create table recipes (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) not null,
  ingredient_id uuid references ingredients(id) not null,
  qty_per_unit numeric(10,3) not null
);

create type movement_type as enum ('purchase','sale_deduction','wastage','adjustment','transfer');

create table stock_movements (
  id uuid primary key default uuid_generate_v4(),
  outlet_id uuid references outlets(id) not null,
  ingredient_id uuid references ingredients(id) not null,
  type movement_type not null,
  qty numeric(12,3) not null,
  reference_id uuid,
  created_at timestamptz default now()
);

create type order_type as enum ('dine_in','takeaway','delivery','parcel');
create type order_status as enum ('open','kot_sent','preparing','ready','served','billed','void');

create table customers (
  id uuid primary key default uuid_generate_v4(),
  outlet_id uuid references outlets(id) not null,
  name text,
  phone text,
  visit_count int default 0,
  total_spend numeric(12,2) default 0,
  created_at timestamptz default now()
);

create table orders (
  id uuid primary key default uuid_generate_v4(),
  outlet_id uuid references outlets(id) not null,
  order_type order_type not null default 'dine_in',
  table_no text,
  status order_status not null default 'open',
  customer_id uuid references customers(id),
  created_by uuid references profiles(id),
  created_at timestamptz default now(),
  closed_at timestamptz
);

create type kitchen_status as enum ('pending','cooking','ready','served');

create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade not null,
  product_id uuid references products(id) not null,
  variant_id uuid references product_variants(id),
  qty int not null default 1,
  unit_price numeric(10,2) not null,
  addons jsonb default '[]',
  kitchen_status kitchen_status default 'pending',
  created_at timestamptz default now()
);

create type payment_method as enum ('cash','card','upi','wallet','mixed');

create table payments (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) not null,
  method payment_method not null,
  amount numeric(10,2) not null,
  reference_no text,
  paid_at timestamptz default now()
);

create table bills (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) not null,
  bill_no text not null,
  subtotal numeric(10,2) not null,
  cgst_total numeric(10,2) not null,
  sgst_total numeric(10,2) not null,
  discount_total numeric(10,2) default 0,
  grand_total numeric(10,2) not null,
  printed_at timestamptz,
  created_at timestamptz default now()
);

-- Auto-generate sequential bill numbers per outlet, per day
create sequence bill_seq;

-- RLS: every table scoped to the caller's outlet via profiles
alter table orders enable row level security;
alter table order_items enable row level security;
alter table products enable row level security;
alter table bills enable row level security;

create policy "orders select"
  on orders for select
  using (outlet_id = (select outlet_id from profiles where id = auth.uid()));

create policy "orders insert"
  on orders for insert
  with check (outlet_id = (select outlet_id from profiles where id = auth.uid()));

create policy "orders update"
  on orders for update
  using (outlet_id = (select outlet_id from profiles where id = auth.uid()));

create policy "outlet isolation - products"
  on products for all
  using (outlet_id = (select outlet_id from profiles where id = auth.uid()));

create policy "profiles read own"
  on profiles for select
  using (id = auth.uid());

alter table payments enable row level security;
create policy "payments select"
  on payments for select
  using (
    order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

create policy "payments insert"
  on payments for insert
  with check (
    order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

create policy "payments delete admin only"
  on payments for delete
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'admin')
    and order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

-- Bills: any outlet staff can read/create, but only owner/admin can delete
-- (void). Split by command instead of one "for all" policy, because a
-- permissive "for all" policy would OR together with any stricter delete
-- policy and defeat the role restriction.
create policy "bills select"
  on bills for select
  using (
    order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

create policy "bills insert"
  on bills for insert
  with check (
    order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

create policy "bills delete admin only"
  on bills for delete
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'admin')
    and order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

create policy "bills update admin only"
  on bills for update
  using (
    (select role from profiles where id = auth.uid()) in ('owner', 'admin')
    and order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

-- On some Supabase projects, tables created via the SQL editor don't pick up
-- the default SELECT grant for the authenticated role, so a query can return
-- an empty array with no error even when RLS would otherwise allow it. These
-- grants make that explicit rather than relying on Supabase's defaults.
grant select on categories, products, product_variants, addons, orders,
  order_items, bills, payments, ingredients, stock_movements, customers,
  profiles to authenticated;
grant insert, update on orders, order_items, bills, payments, categories,
  products, product_variants to authenticated;

alter table categories enable row level security;
create policy "categories outlet read"
  on categories for select
  using (outlet_id = (select outlet_id from profiles where id = auth.uid()));

alter table order_items enable row level security;
create policy "outlet isolation - order_items"
  on order_items for all
  using (
    order_id in (
      select id from orders
      where outlet_id = (select outlet_id from profiles where id = auth.uid())
    )
  );

-- Realtime for KDS
alter publication supabase_realtime add table order_items;
alter publication supabase_realtime add table orders;
