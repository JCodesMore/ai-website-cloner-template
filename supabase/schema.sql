-- Show Lanka website + admin panel schema.
-- Run once in Supabase Dashboard → SQL Editor → New query → paste → Run.
-- Safe to run again: everything is "create if not exists" / "create or replace".
--
-- Security model
--   * Row Level Security is on for every table.
--   * Visitors (anon key) can only READ published tours/news, SEO overrides and image overrides,
--     and can only WRITE through the submit_enquiry / record_pageview functions below.
--   * Admins are Supabase Auth users listed in public.admin_users; they can read and write everything.

-- ---------------------------------------------------------------- admins

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;

drop policy if exists "admins see their own row" on public.admin_users;
create policy "admins see their own row" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------- enquiries

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'contacted', 'booked', 'closed')),
  name text not null,
  email text not null,
  telephone text not null default '',
  country text not null default '',
  arrival text not null default '',
  departure text not null default '',
  adults text not null default '',
  children text not null default '',
  hotel text not null default '',
  message text not null default '',
  page text not null default '',
  visitor_id text,
  source text not null default '',
  referrer text not null default '',
  landing_page text not null default '',
  email_sent boolean not null default false
);
create index if not exists enquiries_created on public.enquiries (created_at desc);
alter table public.enquiries enable row level security;

drop policy if exists "admins manage enquiries" on public.enquiries;
create policy "admins manage enquiries" on public.enquiries
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------- pageviews (cookieless analytics)

create table if not exists public.pageviews (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visitor_id text not null,
  session_id text not null,
  path text not null,
  referrer_host text not null default '',
  source text not null,
  utm_source text not null default '',
  utm_medium text not null default '',
  utm_campaign text not null default '',
  country text not null default '',
  device text not null default '',
  browser text not null default '',
  is_entry boolean not null default false
);
create index if not exists pageviews_created on public.pageviews (created_at);
create index if not exists pageviews_visitor on public.pageviews (visitor_id, created_at desc);
alter table public.pageviews enable row level security;

drop policy if exists "admins read pageviews" on public.pageviews;
create policy "admins read pageviews" on public.pageviews
  for select to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------- tours and news
-- A row whose slug matches a tour/post built into the site code overrides it;
-- published = false hides it from the website.

create table if not exists public.tours (
  slug text primary key,
  data jsonb not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.news (
  slug text primary key,
  data jsonb not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.tours enable row level security;
alter table public.news enable row level security;

drop policy if exists "public reads published tours" on public.tours;
create policy "public reads published tours" on public.tours for select to anon, authenticated using (published);
drop policy if exists "admins manage tours" on public.tours;
create policy "admins manage tours" on public.tours
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "public reads published news" on public.news;
create policy "public reads published news" on public.news for select to anon, authenticated using (published);
drop policy if exists "admins manage news" on public.news;
create policy "admins manage news" on public.news
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Slugs hidden in the admin, so the website can also hide built-in tours/posts without
-- exposing the content of unpublished drafts.
create or replace function public.hidden_slugs()
returns table (kind text, slug text)
language sql
stable
security definer
set search_path = ''
as $$
  select 'tour', slug from public.tours where not published
  union all
  select 'news', slug from public.news where not published;
$$;

-- ---------------------------------------------------------------- SEO (meta title + description per page)

create table if not exists public.page_seo (
  path text primary key,           -- "/", "/about", "/<tour-or-news-slug>"
  title text not null default '',  -- empty = use the built-in title
  description text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.page_seo enable row level security;

drop policy if exists "public reads seo" on public.page_seo;
create policy "public reads seo" on public.page_seo for select to anon, authenticated using (true);
drop policy if exists "admins manage seo" on public.page_seo;
create policy "admins manage seo" on public.page_seo
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------- images (replacement + alt text)

create table if not exists public.media (
  path text primary key,  -- original image URL on the site, e.g. /sites/showlanka/uploads/2024/07/x.jpg
  src text,               -- replacement image URL (null = keep the original)
  alt text,               -- alt text (null = use the built-in alt)
  updated_at timestamptz not null default now()
);
alter table public.media enable row level security;

drop policy if exists "public reads media" on public.media;
create policy "public reads media" on public.media for select to anon, authenticated using (true);
drop policy if exists "admins manage media" on public.media;
create policy "admins manage media" on public.media
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------- public write functions
-- Visitors never get table access; the website server calls these instead.

create or replace function public.record_pageview(
  p_visitor text, p_path text, p_referrer_host text, p_source text,
  p_utm_source text, p_utm_medium text, p_utm_campaign text,
  p_country text, p_device text, p_browser text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  last_session text;
  last_at timestamptz;
  entry boolean;
begin
  select session_id, created_at into last_session, last_at
  from public.pageviews where visitor_id = p_visitor order by created_at desc limit 1;
  entry := last_at is null or now() - last_at > interval '30 minutes';
  insert into public.pageviews (visitor_id, session_id, path, referrer_host, source, utm_source, utm_medium,
                                utm_campaign, country, device, browser, is_entry)
  values (
    left(p_visitor, 64),
    case when entry then left(md5(p_visitor || clock_timestamp()::text), 24) else last_session end,
    left(p_path, 300), left(p_referrer_host, 200), left(p_source, 60), left(p_utm_source, 100),
    left(p_utm_medium, 100), left(p_utm_campaign, 100), upper(left(p_country, 2)), left(p_device, 20),
    left(p_browser, 40), entry
  );
end;
$$;

-- Where a visitor's current visit began, to show "how they found us" on an enquiry.
create or replace function public.session_origin(p_visitor text)
returns table (source text, referrer_host text, path text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.source, p.referrer_host, p.path from public.pageviews p
  where p.session_id = (select session_id from public.pageviews where visitor_id = p_visitor order by created_at desc limit 1)
  order by p.created_at asc limit 1;
$$;

create or replace function public.submit_enquiry(e jsonb)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id bigint;
begin
  if coalesce(e->>'name', '') = '' or coalesce(e->>'email', '') !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' then
    raise exception 'name and a valid email are required';
  end if;
  insert into public.enquiries (name, email, telephone, country, arrival, departure, adults, children, hotel,
                                message, page, visitor_id, source, referrer, landing_page)
  values (
    left(e->>'name', 120), left(e->>'email', 200), left(coalesce(e->>'telephone', ''), 60),
    left(coalesce(e->>'country', ''), 80), left(coalesce(e->>'arrival', ''), 40), left(coalesce(e->>'departure', ''), 40),
    left(coalesce(e->>'adults', ''), 20), left(coalesce(e->>'children', ''), 120), left(coalesce(e->>'hotel', ''), 80),
    left(coalesce(e->>'message', ''), 2000), left(coalesce(e->>'page', ''), 300), left(e->>'visitor_id', 64),
    left(coalesce(e->>'source', ''), 100), left(coalesce(e->>'referrer', ''), 200), left(coalesce(e->>'landing_page', ''), 300)
  )
  returning id into new_id;
  return new_id;
end;
$$;

create or replace function public.mark_enquiry_emailed(p_id bigint)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.enquiries set email_sent = true where id = p_id;
$$;

-- ---------------------------------------------------------------- admin analytics (run as the admin, so RLS applies)

create or replace function public.analytics_totals(p_from timestamptz, p_to timestamptz)
returns table (views bigint, visitors bigint, sessions bigint, single_sessions bigint, enquiries bigint)
language sql
stable
set search_path = ''
as $$
  with v as (select * from public.pageviews where created_at >= p_from and created_at < p_to)
  select
    (select count(*) from v),
    (select count(distinct visitor_id) from v),
    (select count(distinct session_id) from v),
    (select count(*) from (select session_id from v group by session_id having count(*) = 1) s),
    (select count(*) from public.enquiries where created_at >= p_from and created_at < p_to);
$$;

create or replace function public.analytics_daily(p_from timestamptz, p_tz text)
returns table (day text, views bigint, visitors bigint)
language sql
stable
set search_path = ''
as $$
  select to_char(created_at at time zone p_tz, 'YYYY-MM-DD'), count(*), count(distinct visitor_id)
  from public.pageviews where created_at >= p_from
  group by 1 order by 1;
$$;

create or replace function public.analytics_top(p_dimension text, p_from timestamptz, p_limit int)
returns table (label text, value bigint)
language sql
stable
set search_path = ''
as $$
  select
    case p_dimension
      when 'path' then path when 'source' then source when 'country' then country
      when 'device' then device when 'browser' then browser
    end as label,
    count(*) as value
  from public.pageviews
  where created_at >= p_from and (p_dimension <> 'source' or is_entry)
  group by 1 order by 2 desc limit p_limit;
$$;

-- ---------------------------------------------------------------- grants

grant usage on schema public to anon, authenticated;
grant select on public.tours, public.news, public.page_seo, public.media to anon;
grant select, insert, update, delete on public.tours, public.news, public.page_seo, public.media, public.enquiries to authenticated;
grant select on public.pageviews, public.admin_users to authenticated;

revoke execute on function public.record_pageview(text, text, text, text, text, text, text, text, text, text) from public;
revoke execute on function public.session_origin(text) from public;
revoke execute on function public.submit_enquiry(jsonb) from public;
revoke execute on function public.mark_enquiry_emailed(bigint) from public;
revoke execute on function public.analytics_totals(timestamptz, timestamptz) from public;
revoke execute on function public.analytics_daily(timestamptz, text) from public;
revoke execute on function public.analytics_top(text, timestamptz, int) from public;

grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.hidden_slugs() to anon, authenticated;
grant execute on function public.record_pageview(text, text, text, text, text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.session_origin(text) to anon, authenticated;
grant execute on function public.submit_enquiry(jsonb) to anon, authenticated;
grant execute on function public.mark_enquiry_emailed(bigint) to anon, authenticated;
grant execute on function public.analytics_totals(timestamptz, timestamptz) to authenticated;
grant execute on function public.analytics_daily(timestamptz, text) to authenticated;
grant execute on function public.analytics_top(text, timestamptz, int) to authenticated;

-- ---------------------------------------------------------------- image uploads (Storage bucket "media", public read)

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins upload media" on storage.objects;
create policy "admins upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admins update media" on storage.objects;
create policy "admins update media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "admins delete media" on storage.objects;
create policy "admins delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));
