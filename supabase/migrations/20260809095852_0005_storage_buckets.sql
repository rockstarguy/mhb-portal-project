-- product-images: not sensitive, served publicly (simplifies <img> usage in Angular)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- proof-of-payment: financial documents, private bucket
insert into storage.buckets (id, name, public)
values ('proof-of-payment', 'proof-of-payment', false)
on conflict (id) do nothing;

create policy "product_images_public_read" on storage.objects
  for select using (bucket_id = 'product-images');

create policy "product_images_admin_write" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());

create policy "product_images_admin_update" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin());

create policy "product_images_admin_delete" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());

-- proof-of-payment objects are stored under "<payment_id>/<filename>"; ownership
-- is resolved by joining that payment back to the uploading customer.
create policy "proof_of_payment_admin_all" on storage.objects
  for all using (bucket_id = 'proof-of-payment' and public.is_admin())
  with check (bucket_id = 'proof-of-payment' and public.is_admin());

create policy "proof_of_payment_customer_select" on storage.objects
  for select using (
    bucket_id = 'proof-of-payment'
    and exists (
      select 1 from public.payments p
      join public.quotation_requests qr on qr.id = p.quotation_request_id
      where p.id::text = (storage.foldername(name))[1]
      and qr.customer_id = public.current_customer_id()
    )
  );

create policy "proof_of_payment_customer_insert" on storage.objects
  for insert with check (
    bucket_id = 'proof-of-payment'
    and exists (
      select 1 from public.payments p
      join public.quotation_requests qr on qr.id = p.quotation_request_id
      where p.id::text = (storage.foldername(name))[1]
      and qr.customer_id = public.current_customer_id()
    )
  );
