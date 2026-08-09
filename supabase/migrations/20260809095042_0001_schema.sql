-- Categories
create table public.categories (
  id bigint generated always as identity primary key,
  name text not null unique,
  description text
);

-- Suppliers
create table public.suppliers (
  id bigint generated always as identity primary key,
  name text not null,
  contact_email text not null,
  phone_number text,
  address text not null
);

-- Units of measure
create table public.units_of_measure (
  id bigint generated always as identity primary key,
  abbreviation text unique,
  name text unique,
  description text
);

-- Customers (customer-role profile info, one row per customer-role auth user)
create table public.customers (
  id bigint generated always as identity primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  customer_type text default 'Retail Customer',
  first_name text not null,
  last_name text not null,
  job_title text,
  company_name text not null,
  company_address text not null,
  company_website text,
  contact_email text not null unique,
  contact_phone text,
  secondary_contact_name text,
  secondary_contact_email text,
  secondary_contact_phone text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Products
create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  category_id bigint not null references public.categories(id) on delete cascade,
  supplier_id bigint not null references public.suppliers(id) on delete cascade,
  description text,
  opex_price numeric(10,2),
  supplier_price numeric(10,2),
  wholesale_price numeric(10,2),
  wholesale_exc_price numeric(10,2),
  srp_price numeric(10,2) not null,
  stock_quantity integer not null check (stock_quantity >= 0),
  reorder_level integer not null check (reorder_level >= 0),
  product_expiration text,
  batch_lot_number text,
  item_tax_type text not null default 'Regular' check (item_tax_type in ('Regular','Exempt')),
  item_type text not null default 'Purchased' check (item_type in ('Purchased','Manufactured')),
  units_of_measure_id bigint not null references public.units_of_measure(id) on delete cascade,
  image_path text,
  item_status text not null default 'Active' check (item_status in ('Active','Inactive')),
  product_code text unique,
  fda_cpr text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index products_category_idx on public.products(category_id);
create index products_supplier_idx on public.products(supplier_id);
create index products_status_idx on public.products(item_status);

-- Inventory transactions
create table public.inventory_transactions (
  id bigint generated always as identity primary key,
  product_id bigint not null references public.products(id) on delete cascade,
  transaction_type text not null check (transaction_type in ('IN','OUT')),
  quantity integer not null check (quantity > 0),
  transaction_date timestamptz not null default now(),
  remarks text
);
create index inventory_transactions_product_idx on public.inventory_transactions(product_id);

-- Quotation requests
create table public.quotation_requests (
  id bigint generated always as identity primary key,
  customer_id bigint not null references public.customers(id) on delete cascade,
  customer_reference text unique,
  quotation_number text unique,
  status text not null default 'Pending' check (status in ('Pending','Submitted','Approved','Completed','Rejected')),
  payment_terms text,
  valid_until date,
  remarks text,
  total_amount numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index quotation_requests_customer_idx on public.quotation_requests(customer_id);

-- Quotation items
create table public.quotation_items (
  id bigint generated always as identity primary key,
  quotation_request_id bigint not null references public.quotation_requests(id) on delete cascade,
  product_id bigint not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) check (unit_price >= 0),
  subtotal numeric(10,2) not null default 0
);
create index quotation_items_request_idx on public.quotation_items(quotation_request_id);
create index quotation_items_product_idx on public.quotation_items(product_id);

-- Payments
create table public.payments (
  id bigint generated always as identity primary key,
  quotation_request_id bigint not null references public.quotation_requests(id) on delete cascade,
  amount_paid numeric(10,2) not null,
  total_quantity integer default 0,
  payment_method text not null default 'Cash' check (payment_method in ('Cash','GCash','Maya','Online Banking','Credit Card','Bank Transfer','PayPal')),
  transaction_reference text unique,
  payment_status text not null default 'Pending' check (payment_status in ('Pending','Reviewing','Completed','Failed','Refunded')),
  payment_date timestamptz not null default now(),
  proof_of_payment_path text
);
create index payments_quotation_idx on public.payments(quotation_request_id);
create index payments_status_idx on public.payments(payment_status);

-- Proof of payment (multiple images per payment)
create table public.proof_of_payments (
  id bigint generated always as identity primary key,
  payment_id bigint not null references public.payments(id) on delete cascade,
  image_path text,
  uploaded_at timestamptz not null default now()
);
create index proof_of_payments_payment_idx on public.proof_of_payments(payment_id);

-- Notes (admin/customer messages on a payment)
create table public.notes (
  id bigint generated always as identity primary key,
  payment_id bigint not null references public.payments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  message text not null,
  created_at timestamptz not null default now()
);
create index notes_payment_idx on public.notes(payment_id);

-- Order tracking
create table public.order_tracking (
  id bigint generated always as identity primary key,
  payment_id bigint not null unique references public.payments(id) on delete cascade,
  status text not null default 'Preparing' check (status in ('Preparing','Ready for Delivery','Shipping','Pickup')),
  shipping_provider text check (shipping_provider in ('LBC','JNT','Lalamove','JRS')),
  tracking_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
