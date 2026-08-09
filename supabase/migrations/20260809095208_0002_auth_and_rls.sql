-- Profiles: one row per auth user, carries the admin/customer role
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('admin','customer')),
  created_at timestamptz not null default now()
);

-- Auto-create a profile when a new auth user signs up.
-- Role can be seeded via signup metadata: supabase.auth.signUp({ options: { data: { role: 'admin' } } })
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'role', 'customer'));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper: is the current JWT holder an admin? security definer avoids RLS recursion on profiles.
create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Helper: customers.id row for the current JWT holder, if any.
create or replace function public.current_customer_id()
returns bigint
language sql
security definer set search_path = public
stable
as $$
  select id from public.customers where user_id = auth.uid();
$$;

alter table public.profiles enable row level security;
create policy "profiles_select_own" on public.profiles for select using (id = auth.uid());
create policy "profiles_select_admin" on public.profiles for select using (public.is_admin());
create policy "profiles_update_admin" on public.profiles for update using (public.is_admin());

-- Catalog tables: any authenticated user (admin or customer) can browse; only admins can write.
alter table public.categories enable row level security;
create policy "categories_select_authenticated" on public.categories for select using (auth.role() = 'authenticated');
create policy "categories_write_admin" on public.categories for all using (public.is_admin()) with check (public.is_admin());

alter table public.suppliers enable row level security;
create policy "suppliers_select_authenticated" on public.suppliers for select using (auth.role() = 'authenticated');
create policy "suppliers_write_admin" on public.suppliers for all using (public.is_admin()) with check (public.is_admin());

alter table public.units_of_measure enable row level security;
create policy "uom_select_authenticated" on public.units_of_measure for select using (auth.role() = 'authenticated');
create policy "uom_write_admin" on public.units_of_measure for all using (public.is_admin()) with check (public.is_admin());

alter table public.products enable row level security;
create policy "products_select_authenticated" on public.products for select using (auth.role() = 'authenticated');
create policy "products_write_admin" on public.products for all using (public.is_admin()) with check (public.is_admin());

-- Inventory transactions: admin only.
alter table public.inventory_transactions enable row level security;
create policy "inventory_transactions_admin" on public.inventory_transactions for all using (public.is_admin()) with check (public.is_admin());

-- Customers: admins see/manage everyone; a customer sees/manages only their own profile row.
alter table public.customers enable row level security;
create policy "customers_all_admin" on public.customers for all using (public.is_admin()) with check (public.is_admin());
create policy "customers_select_own" on public.customers for select using (user_id = auth.uid());
create policy "customers_update_own" on public.customers for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "customers_insert_own" on public.customers for insert with check (user_id = auth.uid());

-- Quotation requests: admin full access; customer scoped to their own.
alter table public.quotation_requests enable row level security;
create policy "quotation_requests_all_admin" on public.quotation_requests for all using (public.is_admin()) with check (public.is_admin());
create policy "quotation_requests_select_own" on public.quotation_requests for select using (customer_id = public.current_customer_id());
create policy "quotation_requests_insert_own" on public.quotation_requests for insert with check (customer_id = public.current_customer_id());
create policy "quotation_requests_update_own" on public.quotation_requests for update using (customer_id = public.current_customer_id()) with check (customer_id = public.current_customer_id());

-- Quotation items: scoped through their parent quotation request.
alter table public.quotation_items enable row level security;
create policy "quotation_items_all_admin" on public.quotation_items for all using (public.is_admin()) with check (public.is_admin());
create policy "quotation_items_select_own" on public.quotation_items for select using (
  exists (select 1 from public.quotation_requests qr where qr.id = quotation_items.quotation_request_id and qr.customer_id = public.current_customer_id())
);
create policy "quotation_items_insert_own" on public.quotation_items for insert with check (
  exists (select 1 from public.quotation_requests qr where qr.id = quotation_items.quotation_request_id and qr.customer_id = public.current_customer_id())
);
create policy "quotation_items_update_own" on public.quotation_items for update using (
  exists (select 1 from public.quotation_requests qr where qr.id = quotation_items.quotation_request_id and qr.customer_id = public.current_customer_id())
);

-- Payments: scoped through their parent quotation request.
alter table public.payments enable row level security;
create policy "payments_all_admin" on public.payments for all using (public.is_admin()) with check (public.is_admin());
create policy "payments_select_own" on public.payments for select using (
  exists (select 1 from public.quotation_requests qr where qr.id = payments.quotation_request_id and qr.customer_id = public.current_customer_id())
);
create policy "payments_insert_own" on public.payments for insert with check (
  exists (select 1 from public.quotation_requests qr where qr.id = payments.quotation_request_id and qr.customer_id = public.current_customer_id())
);

-- Proof of payment images: scoped through payment -> quotation request.
alter table public.proof_of_payments enable row level security;
create policy "proof_of_payments_all_admin" on public.proof_of_payments for all using (public.is_admin()) with check (public.is_admin());
create policy "proof_of_payments_select_own" on public.proof_of_payments for select using (
  exists (
    select 1 from public.payments p
    join public.quotation_requests qr on qr.id = p.quotation_request_id
    where p.id = proof_of_payments.payment_id and qr.customer_id = public.current_customer_id()
  )
);
create policy "proof_of_payments_insert_own" on public.proof_of_payments for insert with check (
  exists (
    select 1 from public.payments p
    join public.quotation_requests qr on qr.id = p.quotation_request_id
    where p.id = proof_of_payments.payment_id and qr.customer_id = public.current_customer_id()
  )
);

-- Notes: admin full; customer can read/post on threads tied to their own payments.
alter table public.notes enable row level security;
create policy "notes_all_admin" on public.notes for all using (public.is_admin()) with check (public.is_admin());
create policy "notes_select_own" on public.notes for select using (
  exists (
    select 1 from public.payments p
    join public.quotation_requests qr on qr.id = p.quotation_request_id
    where p.id = notes.payment_id and qr.customer_id = public.current_customer_id()
  )
);
create policy "notes_insert_own" on public.notes for insert with check (
  user_id = auth.uid() and exists (
    select 1 from public.payments p
    join public.quotation_requests qr on qr.id = p.quotation_request_id
    where p.id = notes.payment_id and qr.customer_id = public.current_customer_id()
  )
);

-- Order tracking: admin full; customer read-only on their own orders.
alter table public.order_tracking enable row level security;
create policy "order_tracking_all_admin" on public.order_tracking for all using (public.is_admin()) with check (public.is_admin());
create policy "order_tracking_select_own" on public.order_tracking for select using (
  exists (
    select 1 from public.payments p
    join public.quotation_requests qr on qr.id = p.quotation_request_id
    where p.id = order_tracking.payment_id and qr.customer_id = public.current_customer_id()
  )
);
