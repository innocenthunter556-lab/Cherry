-- ============================================================================
-- Sri Chakra Caterers — initial schema
-- Applied with Supabase migrations. Safe on a fresh project.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enumerated types
-- ---------------------------------------------------------------------------
create type public.app_role as enum ('admin', 'staff');
create type public.booking_status as enum ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled');
create type public.food_preference as enum ('vegetarian', 'non_vegetarian', 'both');
create type public.payment_status as enum ('pending', 'partial', 'paid', 'refunded');
create type public.gallery_kind as enum ('food', 'wedding', 'corporate', 'birthday', 'traditional', 'outdoor');

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role public.app_role not null default 'staff',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(coalesce(new.email, ''), '@', 1)),
    'staff'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- site_settings — single row per key, jsonb payload
-- ---------------------------------------------------------------------------
create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Menu catalogue
-- ---------------------------------------------------------------------------
create table public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name jsonb not null,
  description jsonb not null default '{}'::jsonb,
  icon text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.menu_categories (id) on delete set null,
  slug text not null unique,
  name jsonb not null,
  description jsonb not null default '{}'::jsonb,
  price numeric(10, 2),
  price_unit text not null default 'per plate',
  currency text not null default 'INR',
  dietary text not null default 'veg' check (dietary in ('veg', 'non_veg', 'vegan', 'jain')),
  image_url text,
  image_alt jsonb not null default '{}'::jsonb,
  image_is_representative boolean not null default true,
  tags text[] not null default '{}'::text[],
  is_published boolean not null default true,
  price_confirmed boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Packages
-- ---------------------------------------------------------------------------
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name jsonb not null,
  tagline jsonb not null default '{}'::jsonb,
  description jsonb not null default '{}'::jsonb,
  price_per_plate numeric(10, 2),
  currency text not null default 'INR',
  min_guests integer not null default 50 check (min_guests >= 1),
  is_non_veg_available boolean not null default false,
  includes_live_counters boolean not null default false,
  delivery_charge numeric(10, 2) not null default 0,
  serving_charge numeric(10, 2) not null default 0,
  setup_charge numeric(10, 2) not null default 0,
  highlights jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  price_confirmed boolean not null default false,
  contents_confirmed boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.package_items (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages (id) on delete cascade,
  menu_item_id uuid references public.menu_items (id) on delete set null,
  label text,
  sort_order integer not null default 0
);

-- ---------------------------------------------------------------------------
-- Customers & bookings
-- ---------------------------------------------------------------------------
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique,
  customer_id uuid references public.customers (id) on delete set null,
  event_type text not null,
  food_preference public.food_preference not null,
  package_id uuid references public.packages (id) on delete set null,
  event_date date not null,
  guest_count integer not null check (guest_count between 1 and 200000),
  venue text not null,
  location text,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  additional_requirements text,
  selected_items jsonb not null default '[]'::jsonb,
  estimated_amount numeric(12, 2),
  status public.booking_status not null default 'new',
  status_note text,
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.booking_items (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  menu_item_id uuid references public.menu_items (id) on delete set null,
  quantity integer not null default 1,
  notes text
);

-- ---------------------------------------------------------------------------
-- Quotations & payments
-- ---------------------------------------------------------------------------
create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  quotation_code text not null unique,
  booking_id uuid references public.bookings (id) on delete cascade,
  customer_id uuid references public.customers (id) on delete set null,
  subtotal numeric(12, 2) not null default 0,
  delivery_charge numeric(12, 2) not null default 0,
  serving_charge numeric(12, 2) not null default 0,
  setup_charge numeric(12, 2) not null default 0,
  tax_amount numeric(12, 2) not null default 0,
  total_amount numeric(12, 2) not null default 0,
  currency text not null default 'INR',
  notes text,
  valid_until date,
  status text not null default 'draft' check (status in ('draft', 'sent', 'accepted', 'rejected', 'expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations (id) on delete cascade,
  description text not null,
  quantity numeric(10, 2) not null default 1,
  unit_price numeric(12, 2) not null default 0,
  amount numeric(12, 2) not null default 0
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references public.bookings (id) on delete set null,
  quotation_id uuid references public.quotations (id) on delete set null,
  amount numeric(12, 2) not null check (amount > 0),
  currency text not null default 'INR',
  method text not null check (method in ('cash', 'upi', 'bank_transfer', 'card', 'cheque', 'other')),
  status public.payment_status not null default 'pending',
  reference text,
  paid_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Marketing content
-- ---------------------------------------------------------------------------
create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null default '{}'::jsonb,
  image_url text not null,
  alt_text jsonb not null default '{}'::jsonb,
  kind public.gallery_kind not null default 'food',
  is_representative boolean not null default true,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating integer check (rating between 1 and 5),
  quote jsonb not null,
  event_type text,
  location text,
  source text not null default 'customer',
  is_approved boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.translations (
  id uuid primary key default gen_random_uuid(),
  group_key text not null,
  item_key text not null,
  lang text not null check (lang in ('en', 'te', 'hi')),
  value text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (group_key, item_key, lang)
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity_type text,
  entity_id text,
  payload jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

create or replace function public.log_audit(
  p_action text,
  p_entity_type text default null,
  p_entity_id text default null,
  p_payload jsonb default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.is_admin() then
    insert into public.audit_logs (actor_id, action, entity_type, entity_id, payload)
    values (auth.uid(), p_action, p_entity_type, p_entity_id, p_payload);
  else
    raise exception 'not authorised to write audit logs';
  end if;
end;
$$;

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index menu_items_category_idx on public.menu_items (category_id);
create index menu_items_published_idx on public.menu_items (is_published, sort_order);
create index menu_categories_sort_idx on public.menu_categories (sort_order);
create index packages_published_idx on public.packages (is_published, sort_order);
create index package_items_package_idx on public.package_items (package_id);
create index customers_phone_idx on public.customers (phone);
create index bookings_status_idx on public.bookings (status);
create index bookings_event_date_idx on public.bookings (event_date);
create index bookings_customer_idx on public.bookings (customer_id);
create index bookings_created_idx on public.bookings (created_at desc);
create index booking_items_booking_idx on public.booking_items (booking_id);
create index quotations_booking_idx on public.quotations (booking_id);
create index quotation_items_quotation_idx on public.quotation_items (quotation_id);
create index payments_booking_idx on public.payments (booking_id);
create index gallery_published_idx on public.gallery (is_published, kind, sort_order);
create index testimonials_published_idx on public.testimonials (is_published);
create index translations_lookup_idx on public.translations (group_key, lang);
create index audit_logs_created_idx on public.audit_logs (created_at desc);

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------
create trigger profiles_touch before update on public.profiles
for each row execute function public.touch_updated_at();
create trigger site_settings_touch before update on public.site_settings
for each row execute function public.touch_updated_at();
create trigger menu_categories_touch before update on public.menu_categories
for each row execute function public.touch_updated_at();
create trigger menu_items_touch before update on public.menu_items
for each row execute function public.touch_updated_at();
create trigger packages_touch before update on public.packages
for each row execute function public.touch_updated_at();
create trigger customers_touch before update on public.customers
for each row execute function public.touch_updated_at();
create trigger bookings_touch before update on public.bookings
for each row execute function public.touch_updated_at();
create trigger quotations_touch before update on public.quotations
for each row execute function public.touch_updated_at();
create trigger payments_touch before update on public.payments
for each row execute function public.touch_updated_at();
create trigger gallery_touch before update on public.gallery
for each row execute function public.touch_updated_at();
create trigger testimonials_touch before update on public.testimonials
for each row execute function public.touch_updated_at();
create trigger translations_touch before update on public.translations
for each row execute function public.touch_updated_at();
