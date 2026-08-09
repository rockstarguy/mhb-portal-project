-- Quotation requests: auto-generate references/number and default valid_until (mirrors
-- QuotationRequest.save() in the old Django model).
create or replace function public.quotation_requests_before_insert()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.customer_reference is null then
    new.customer_reference := 'CR-' || upper(substr(md5(gen_random_uuid()::text), 1, 8));
  end if;
  if new.quotation_number is null then
    new.quotation_number := 'Q-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(md5(gen_random_uuid()::text), 1, 6));
  end if;
  if new.valid_until is null then
    new.valid_until := (now() + interval '30 days')::date;
  end if;
  return new;
end;
$$;

create trigger trg_quotation_requests_before_insert
  before insert on public.quotation_requests
  for each row execute function public.quotation_requests_before_insert();

-- Quotation items: compute subtotal, then roll totals up to the parent quotation
-- request and keep payments.total_quantity in sync (mirrors QuotationItem.save()).
create or replace function public.quotation_items_before_write()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.unit_price is not null and new.quantity is not null then
    new.subtotal := new.unit_price * new.quantity;
  end if;
  return new;
end;
$$;

create trigger trg_quotation_items_before_write
  before insert or update on public.quotation_items
  for each row execute function public.quotation_items_before_write();

create or replace function public.quotation_items_after_write()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  qr_id bigint;
  new_total numeric(12,2);
  new_qty integer;
begin
  qr_id := coalesce(new.quotation_request_id, old.quotation_request_id);

  select coalesce(sum(subtotal), 0), coalesce(sum(quantity), 0)
    into new_total, new_qty
  from public.quotation_items
  where quotation_request_id = qr_id;

  update public.quotation_requests
    set total_amount = new_total, updated_at = now()
    where id = qr_id;

  update public.payments
    set total_quantity = new_qty
    where quotation_request_id = qr_id;

  return coalesce(new, old);
end;
$$;

create trigger trg_quotation_items_after_write
  after insert or update or delete on public.quotation_items
  for each row execute function public.quotation_items_after_write();

-- This is a trigger-only function (references NEW/OLD); it must never be invoked
-- directly via the exposed RPC API.
revoke execute on function public.quotation_items_after_write() from public, anon, authenticated;

-- Payments: auto-generate transaction_reference (mirrors Payment.save()).
create or replace function public.payments_before_insert()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.transaction_reference is null then
    new.transaction_reference := 'PAY-' || upper(substr(md5(gen_random_uuid()::text), 1, 12));
  end if;
  return new;
end;
$$;

create trigger trg_payments_before_insert
  before insert on public.payments
  for each row execute function public.payments_before_insert();

-- Payments: on transition into 'Completed', atomically deduct stock, log an
-- inventory_transactions('OUT') row per item, and auto-create order_tracking
-- (mirrors the stock-deduction block in Payment.save()).
create or replace function public.payments_after_status_change()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  item record;
  available integer;
begin
  if new.payment_status = 'Completed' and (tg_op = 'INSERT' or old.payment_status is distinct from 'Completed') then
    for item in
      select qi.product_id, qi.quantity
      from public.quotation_items qi
      where qi.quotation_request_id = new.quotation_request_id
    loop
      select stock_quantity into available from public.products where id = item.product_id for update;

      if available < item.quantity then
        raise exception 'Not enough stock for product %', item.product_id;
      end if;

      update public.products
        set stock_quantity = stock_quantity - item.quantity, updated_at = now()
        where id = item.product_id;

      insert into public.inventory_transactions (product_id, transaction_type, quantity, remarks)
        values (item.product_id, 'OUT', item.quantity, 'Stock deducted for Payment ' || new.transaction_reference);
    end loop;

    insert into public.order_tracking (payment_id)
      values (new.id)
      on conflict (payment_id) do nothing;
  end if;

  return new;
end;
$$;

create trigger trg_payments_after_status_change
  after insert or update on public.payments
  for each row execute function public.payments_after_status_change();

-- This is a trigger-only function (references NEW/OLD); it must never be invoked
-- directly via the exposed RPC API.
revoke execute on function public.payments_after_status_change() from public, anon, authenticated;

-- Order tracking: tracking_number is required once status moves to 'Shipping'
-- (mirrors OrderTracking.save()).
alter table public.order_tracking
  add constraint order_tracking_shipping_requires_tracking_number
  check (status <> 'Shipping' or tracking_number is not null);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger trg_order_tracking_set_updated_at
  before update on public.order_tracking
  for each row execute function public.set_updated_at();

create trigger trg_products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

create trigger trg_customers_set_updated_at
  before update on public.customers
  for each row execute function public.set_updated_at();
