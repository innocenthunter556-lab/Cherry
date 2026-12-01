# Supabase Manual Setup — Sri Chakra Caterers

Follow these steps **in order**. Two of them are sequencing rules that prevent
the errors we already hit once.

## 1. Create the project

- Dashboard → **New project**
- Name: `sri-chakra-caterers`
- Region: **ap-south-1 (Mumbai)** — closest to Hyderabad
- Plan: Free
- Database password: generate a strong one and **save it somewhere safe**
  (you only need it for direct DB access; the app never uses it)
- Wait until the project status is **Active / Healthy** before continuing.

## 2. Collect the four values the app needs

Project Settings → **API Keys**:

| App variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL (`https://<ref>.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | "Publishable key" (`sb_publishable_…`) — safe for browser |
| `SUPABASE_SERVICE_ROLE_KEY` | "Secret" / legacy `service_role` key — **server only, never in the browser, never committed** |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` for now; change to the Vercel URL at deploy |

Put them in `.env.local` (already git-ignored). Do not paste the service-role
key into chat, screenshots, or the repo.

## 3. Run the migrations — ORDER MATTERS

SQL Editor → New query, then:

1. Paste the **entire** contents of `supabase/migrations/0001_initial_schema.sql`
   and run it. (Creates 16 tables, enums, functions, triggers, indexes.)
2. Only after it succeeds, paste the **entire** contents of
   `supabase/migrations/0002_rls_and_storage.sql` and run it.
   (RLS policies + `catering-images` bucket.)

Rules:
- Run each file **as one complete script** — never line-by-line or partial.
- **0001 must run before 0002** — 0002 references the tables.
- Inside 0001 the functions are already placed after the tables; do not
  reorder anything. (Reordering caused the real error
  `42P01: relation "public.profiles" does not exist` the first time.)
- If you see `relation … already exists`, that file already ran — skip it,
  don't re-run, don't drop anything.
- If any other error appears: **stop, copy the exact error text, and send it
  to me.** Do not retry blindly.

## 4. Create the admin user — AFTER the migrations

Sequencing rule: the migrations install a trigger (`handle_new_user`) that
auto-creates a `profiles` row when an auth user is created. If you create the
user **before** running 0001, no profile row is created and step 5 fails.

1. Authentication → **Users** → **Add user** → email + password.
2. Tick **"Auto Confirm User"** (free-tier email is rate-limited; this avoids
   needing SMTP).
3. Authentication → **Sign In / Up** → turn **OFF** "Allow new users to sign up".
   This is an admin-only site; public signup must stay disabled.

## 5. Promote that user to admin

SQL Editor → run (replace the email):

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'YOUR-ADMIN-EMAIL');
```

Expected result: `1 row updated`. If it says `0 rows`, the user was created
before the migrations — tell me and I'll give you the fix.

## 5b. Seed the menu, packages & gallery

SQL Editor → paste the **entire** contents of
`supabase/migrations/0003_seed_data.sql` and run it. It inserts:

- 10 menu categories and ~48 menu items with EN/TE/HI names and descriptions
- 3 packages (Classic Veg Feast, Premium Veg Celebration, Grand Non-Veg
  Spread) wired to menu items
- 1 `business` site-settings row and 2 gallery rows (AI placeholder images,
  marked representative)

All prices are intentionally **NULL** (`price_confirmed = false`), so the site
shows "Price on request" until you enter real prices in the admin dashboard.
The script is idempotent — re-running it skips everything that already exists.

Expected result: `Success. No rows returned` (or an insert count). If you see
an error, stop and send me the exact text.

## 6. Verify

- **Table Editor** shows 16 tables: profiles, site_settings, menu_categories,
  menu_items, packages, package_items, customers, bookings, booking_items,
  quotations, quotation_items, payments, gallery, testimonials, translations,
  audit_logs.
- **Storage** shows bucket `catering-images` (public).
- Authentication → Users shows your admin user as Confirmed.

Then tell me the new **project URL + publishable key** (those two are safe to
share) and keep the service-role key in `.env.local`. I'll wire everything up
and run the full verification from the app side.
