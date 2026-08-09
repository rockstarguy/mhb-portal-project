-- Postgres grants EXECUTE to PUBLIC by default on function creation. is_admin/
-- current_customer_id only reveal the caller's own status, so they're safe for
-- signed-in users, but not for anon (pre-auth) callers. handle_new_user is a
-- trigger function (references NEW) and must never be invoked directly via RPC.
revoke execute on function public.is_admin() from public;
revoke execute on function public.current_customer_id() from public;
revoke execute on function public.handle_new_user() from public;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.current_customer_id() to authenticated;
-- handle_new_user stays unreachable by anon/authenticated/public; only the auth.users trigger calls it.
