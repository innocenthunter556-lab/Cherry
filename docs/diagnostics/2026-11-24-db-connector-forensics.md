# Database Diagnostic Report — Sri Chakra Caterers

**Date:** 2026-11-24 · **Mode:** READ-ONLY (no DDL/DML/migrations executed)
**Project ref:** `jdoicbkyxkpowhcvlaih` (ap-south-1, Postgres 17.12, ACTIVE_HEALTHY)

---

## 1. Executive summary

Two questions were investigated:

1. **Did migrations 0001 + 0002 persist?** → **UNVERIFIED.** Both `create_migration`
   calls returned `isError: false` / `status: success`, but live confirmation queries
   cannot currently execute (see §2). The success responses carried an anomaly:
   `"version": null` instead of a migration version string.
2. **Can parameterized read-only operations run?** → **NO, currently blocked.**
   The Arena → Supabase connector rejects every tool call that carries a non-empty
   `input` object, while empty-input calls succeed. Evidence below.

No database object was created, altered, or dropped during this diagnostic.

---

## 2. Connector failure forensics

### Controlled probe matrix (this session, in order)

| # | Tool | Input payload | Result |
|---|------|---------------|--------|
| 1 | `list_migrations` | `{"input": {"project_ref": "jdoicbkyxkpowhcvlaih"}}` | ❌ `invalid_request`: "input does not have required property project_ref" |
| 2 | `execute_query` (6 variants) | `{"input": {"project_ref": …, "query": "SELECT …"}}` | ❌ same schema error |
| 3 | `get_project` | `{"input": {"project_ref": …}}` | ❌ same schema error |
| 4 | `get_project_health` | `{"input": {"project_ref": …, "services": […]}}` | ❌ same schema error |
| 5 | `list_api_keys` | `{"input": {"project_ref": …}}` | ❌ same schema error |
| 6 | `list_projects` | `{"input": {}}` | ✅ SUCCESS — project listed, ACTIVE_HEALTHY |
| 7 | `validate_credential` | `{"input": {}}` | ✅ SUCCESS — "Credentials are valid" |
| 8 | `get_project_health` (retry, fresh turn) | full payload | ❌ same schema error |
| 9 | `list_migrations` (retry, fresh turn) | full payload | ❌ same schema error |

### Analysis

- The validator error is always **"input: instance does not have required property
  `project_ref`"** — i.e. the harness delivers an `input` object with its **contents
  stripped**. The `input` wrapper arrives; its properties do not.
- The argument **shape is proven correct**: earlier this same session, identically
  shaped calls succeeded — `create_project`, `create_api_key` (×2), `get_api_key`,
  `list_api_keys`, and `create_migration` (×2, including a ~15 KB SQL payload).
  The regression began mid-session and persists across turns.
- Failure is **input-size independent** (tiny `list_migrations` payload fails;
  huge `create_migration` payload succeeded earlier) and **tool independent**
  (every parameterized tool fails; every zero-parameter tool succeeds).
- Conclusion: the fault is in the **Arena connector harness argument-serialization
  layer**, not in Supabase (credentials validate; project healthy), not in the
  argument schema, and not in the SQL.

### Alternate channels — checked and unavailable

| Channel | Status |
|---|---|
| Direct Postgres (`db.jdoicbkyxkpowhcvlaih.supabase.co:5432`) | ❌ sandbox egress firewall allows only github/npm/pypi hosts; also DB password was stored in `/tmp/sb_db_pass.txt`, which did not persist across sandbox restore |
| PostgREST via `curl` from sandbox | ❌ `curl` to `…supabase.co/rest/v1/` returns `000` (egress blocked) |
| Supabase Management API from sandbox | ❌ same egress restriction |
| Arena connector, parameterized calls | ❌ harness argument-stripping bug (above) |
| Arena connector, zero-parameter calls | ✅ works — but no read-only DB introspection tool is zero-parameter |

**Net effect: there is currently NO working channel to read the live database.
Schema-vs-migration comparison is blocked until the connector is restored.**

---

## 3. What is verified vs. unverified

### Verified (local / zero-parameter evidence)

- Project exists, ACTIVE_HEALTHY, Postgres 17.12, ap-south-1.
- Connector credentials are valid.
- `.env.local`: all 4 required vars present (values held, not printed);
  git-ignored (`git check-ignore` confirmed), untracked by git.
- Source tree contains **no** key material (grep for JWT/`sb_secret_` clean).
- Service-role key referenced only in `src/lib/env.ts` (server-only);
  admin client not imported by any UI component.
- Migration files `0001_initial_schema.sql` + `0002_rls_and_storage.sql`
  present in repo, internally consistent (function-after-table ordering fixed;
  RLS split into 0002).
- TypeScript: `tsc --noEmit` → **0 errors** across all 20 source files.
- Legacy boutique files at repo root intact (App.jsx, main.jsx, index.html,
  index.css, vite.config.js, zip) — untouched.
- First (rejected) migration attempt failed with real Postgres error
  `42P01 relation "public.profiles" does not exist` and **rolled back
  atomically** — root cause was function-defined-before-table ordering;
  fixed before resubmission.

### Unverified (blocked by §2)

- Whether 0001/0002 actually persisted (migration history, tables, enums,
  functions, triggers, indexes, RLS flags, 25 policies, storage bucket +
  4 storage policies).
- Whether the database is empty or contains data (row counts).
- Whether the `catering-images` bucket exists.
- `"version": null` anomaly in the two `create_migration` success responses.

### Ready to run when the channel is restored

A single read-only verification bundle (SELECTs only) covering:
`supabase_migrations.schema_migrations`; `information_schema.tables`/`columns`;
`pg_type` enum labels; `pg_proc`; `pg_trigger`; `pg_class.relrowsecurity`;
`pg_policies`; `pg_indexes`; `storage.buckets`; storage policies.

---

## 4. Application inventory (local, verified)

### Routes

| Route | Status |
|---|---|
| `/` (home) | ✅ present |
| `/about` | ✅ present |
| `/services`, `/wedding-catering`, `/corporate-catering`, `/birthday-catering`, `/traditional-functions`, `/outdoor-catering` | ❌ missing (5 service pages; `ServicePageLayout` component exists and is unused) |
| `/menu`, `/packages`, `/gallery`, `/specialities`, `/custom-menu`, `/reviews`, `/contact` | ❌ missing (components `MenuBrowser`, `PackagesGrid`, `GalleryGrid`, `CustomMenuBuilder`, `ContactForm` exist and are unused) |
| `/book` | ❌ missing (`BookingForm` exists; posts to `/api/bookings`) |
| `/admin/login`, `/admin/dashboard` | ❌ missing |
| `/api/bookings` | ❌ missing — **production blocker**: booking form submits here |
| `/api/contact` | ❌ missing — contact form submits here |
| `sitemap.ts`, `robots.ts`, `not-found.tsx`, `error.tsx` | ❌ missing |
| `src/middleware.ts` (session refresh) | ❌ missing (supabase-server cookie `setAll` relies on it) |
| `public/images/*` | ❌ missing (hero/story/about reference `banana-leaf-meal.jpg`, `sadya-spread.jpg`; OG image references them too) |
| `scripts/create-admin.mjs` | ❌ missing (package.json script references it) |

### Dependencies

`npm ci` clean (81 packages, lockfile v3). `node_modules` is snapshot-excluded
and had to be reinstalled after sandbox restore — noted for future turns.

---

## 5. Booking API implementation plan (prepared, NOT implemented)

**Target:** `src/app/api/bookings/route.ts` — `POST` only.

Contract expected by `src/components/booking-form.tsx`:
request JSON per `bookingSchema` (`src/lib/validation.ts`);
response `{ ok: true, code: string }` or `{ ok: false, message: string }`.

Planned flow (all server-side, service-role client from `src/lib/supabase-admin.ts`):

1. Reject non-POST. Parse JSON; on parse failure → 400.
2. `bookingSchema.safeParse` (honeypot `website` must be empty; date must be
   future; 10 ≤ guests ≤ 200000; phone regex) → 422 with first issue message.
3. Honeypot filled → return `{ ok: true, code: "SCC-…" }` **without inserting**
   (silent bot drop).
4. Generate booking code `SCC-YYYYMMDD-XXXX` (crypto-random suffix).
5. Insert/upsert `customers` row (match on phone) → get `customer_id`.
6. Insert `bookings` row (status `new`, source `website`, `selected_items`
   = custom menu array, `package_id` when a package was chosen).
7. Insert `booking_items` rows when custom dishes were selected.
8. Return `{ ok: true, code }`; on any DB error → 500 `{ ok: false }`,
   log server-side only (no internals to client).

Security: service key never leaves the server; no anonymous INSERT policy on
`bookings` exists by design (0002); RLS untouched; no new tables/columns needed
— the route uses only tables defined in migration 0001.

**Precondition:** items 6–8 require `bookings`, `customers`, `booking_items`
to actually exist in the live DB — currently UNVERIFIED (§3). The route can be
coded and type-checked without the DB, but cannot be integration-tested until
the connector is restored.

Same pattern applies to `/api/contact` (simpler: validate → insert into a
`customers`/enquiry-style row or forward to WhatsApp deep link; table choice
depends on DB verification).

---

## 6. Recommended next actions (awaiting approval)

1. **Restore the connector** (re-toggle the Supabase app in Arena, or wait and
   retry). Success test: `list_migrations` with `project_ref` returns data.
2. Run the §3 verification bundle (read-only).
3. Decide: keep `profiles.role='admin'` design (recommended) vs. adding
   `admin_users`; confirm `package_category_rules` not required.
4. Approve booking/contact API implementation (code only, no DB change).
5. Approve seed plan (separate proposal; requires DB write approval).

*Report generated read-only. No database modification was made.*
