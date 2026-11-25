begin;

create schema if not exists cafe_menu_private;
revoke all on schema cafe_menu_private from public;
grant usage on schema cafe_menu_private to authenticated;

create table cafe_menu_private.publishers (
    user_id uuid primary key references auth.users(id) on delete cascade
);
revoke all on table cafe_menu_private.publishers from public, anon, authenticated;

create function cafe_menu_private.can_publish()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1 from cafe_menu_private.publishers where user_id = (select auth.uid())
    );
$$;
revoke all on function cafe_menu_private.can_publish() from public;
grant execute on function cafe_menu_private.can_publish() to authenticated;

create table public.cafe_menu (
    id smallint primary key check (id = 1),
    products jsonb not null check (jsonb_typeof(products) = 'array')
);

alter table public.cafe_menu enable row level security;
revoke all on table public.cafe_menu from public, anon, authenticated;
grant select on table public.cafe_menu to anon, authenticated;
grant insert, update on table public.cafe_menu to authenticated;

create policy "Anyone can read the cafe menu"
    on public.cafe_menu for select to anon, authenticated using (true);

create policy "CafePOS publisher can insert the menu"
    on public.cafe_menu for insert to authenticated
    with check ((select cafe_menu_private.can_publish()));

create policy "CafePOS publisher can replace the menu"
    on public.cafe_menu for update to authenticated
    using ((select cafe_menu_private.can_publish()))
    with check ((select cafe_menu_private.can_publish()));

insert into public.cafe_menu (id, products) values (1, '[]');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cafe-menu-photos', 'cafe-menu-photos', true, 524288, array['image/jpeg']);

create policy "CafePOS publisher can upload immutable menu photos"
    on storage.objects for insert to authenticated
    with check (
        bucket_id = 'cafe-menu-photos'
        and name ~ '^[0-9a-f]{64}[.]jpg$'
        and (select cafe_menu_private.can_publish())
    );

commit;
