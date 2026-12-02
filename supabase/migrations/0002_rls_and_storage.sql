-- ============================================================================
-- Sri Chakra Caterers — row level security & storage policies
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.packages enable row level security;
alter table public.package_items enable row level security;
alter table public.customers enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_items enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;
alter table public.payments enable row level security;
alter table public.gallery enable row level security;
alter table public.testimonials enable row level security;
alter table public.translations enable row level security;
alter table public.audit_logs enable row level security;

-- profiles: a user may read their own profile; admins may manage all
create policy "profiles_select_own" on public.profiles
for select using (auth.uid() = id);
create policy "profiles_admin_all" on public.profiles
for all using (public.is_admin()) with check (public.is_admin());

-- site_settings: public read, admin write
create policy "settings_public_read" on public.site_settings
for select using (true);
create policy "settings_admin_write" on public.site_settings
for all using (public.is_admin()) with check (public.is_admin());

-- catalogue: public read of published rows, admin write
create policy "categories_public_read" on public.menu_categories
for select using (is_published = true);
create policy "categories_admin_all" on public.menu_categories
for all using (public.is_admin()) with check (public.is_admin());

create policy "items_public_read" on public.menu_items
for select using (is_published = true);
create policy "items_admin_all" on public.menu_items
for all using (public.is_admin()) with check (public.is_admin());

create policy "packages_public_read" on public.packages
for select using (is_published = true);
create policy "packages_admin_all" on public.packages
for all using (public.is_admin()) with check (public.is_admin());

create policy "package_items_public_read" on public.package_items
for select using (true);
create policy "package_items_admin_all" on public.package_items
for all using (public.is_admin()) with check (public.is_admin());

-- private operational data: admins only (writes happen through server routes)
create policy "customers_admin_all" on public.customers
for all using (public.is_admin()) with check (public.is_admin());

create policy "bookings_admin_all" on public.bookings
for all using (public.is_admin()) with check (public.is_admin());

create policy "booking_items_admin_all" on public.booking_items
for all using (public.is_admin()) with check (public.is_admin());

create policy "quotations_admin_all" on public.quotations
for all using (public.is_admin()) with check (public.is_admin());

create policy "quotation_items_admin_all" on public.quotation_items
for all using (public.is_admin()) with check (public.is_admin());

create policy "payments_admin_all" on public.payments
for all using (public.is_admin()) with check (public.is_admin());

create policy "audit_admin_all" on public.audit_logs
for all using (public.is_admin()) with check (public.is_admin());

-- marketing content: public read of approved rows
create policy "gallery_public_read" on public.gallery
for select using (is_published = true);
create policy "gallery_admin_all" on public.gallery
for all using (public.is_admin()) with check (public.is_admin());

create policy "testimonials_public_read" on public.testimonials
for select using (is_published = true and is_approved = true);
create policy "testimonials_admin_all" on public.testimonials
for all using (public.is_admin()) with check (public.is_admin());

create policy "translations_public_read" on public.translations
for select using (true);
create policy "translations_admin_all" on public.translations
for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage bucket: catering-images (public read, admin write)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'catering-images',
  'catering-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

create policy "catering_images_public_read" on storage.objects
for select using (bucket_id = 'catering-images');

create policy "catering_images_admin_insert" on storage.objects
for insert to authenticated
with check (bucket_id = 'catering-images' and public.is_admin());

create policy "catering_images_admin_update" on storage.objects
for update to authenticated
using (bucket_id = 'catering-images' and public.is_admin())
with check (bucket_id = 'catering-images' and public.is_admin());

create policy "catering_images_admin_delete" on storage.objects
for delete to authenticated
using (bucket_id = 'catering-images' and public.is_admin());
