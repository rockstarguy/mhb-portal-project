# Supabase backend

This project's backend runs entirely on Supabase (Postgres + Auth + Storage) — no
separate application server. `migrations/` contains the full schema, RLS
policies, and business-logic triggers in the order they were applied.

## Migrations

| File | Purpose |
| --- | --- |
| `0001_schema.sql` | Tables mirroring the original Django models (customers, products, quotations, payments, order tracking, etc). |
| `0002_auth_and_rls.sql` | `profiles` table + auth trigger for admin/customer roles, RLS policies on every table. |
| `0003_function_grants.sql` | Locks down which roles can call the internal helper functions. |
| `0004_business_logic_triggers.sql` | Postgres triggers replacing Django's `.save()` side effects: quotation numbering, subtotal/total rollups, atomic stock deduction + inventory log on payment completion, auto order-tracking creation. |
| `0005_storage_buckets.sql` | `product-images` (public) and `proof-of-payment` (private, ownership-scoped) storage buckets. |

Apply with the Supabase CLI (`supabase db push`) or the SQL editor, in order.

## Roles

Every `auth.users` row gets a `profiles` row via trigger, defaulting to
`role = 'customer'`. To create an admin user, pass role metadata at signup:

```ts
supabase.auth.signUp({
  email, password,
  options: { data: { role: 'admin' } }
});
```

or update an existing user's role directly: `update public.profiles set role = 'admin' where id = '<uuid>';`
