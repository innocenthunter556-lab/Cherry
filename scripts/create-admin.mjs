#!/usr/bin/env node
/**
 * create-admin.mjs — create (or promote) the Sri Chakra Caterers admin user.
 *
 * Reads NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from
 * .env.local (git-ignored). Run AFTER migrations 0001 + 0002:
 *
 *   node scripts/create-admin.mjs <email> <password>
 *
 * Idempotent: if the user already exists, it just ensures their
 * profiles.role = 'admin'. Prints nothing sensitive.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const [, , email, password] = process.argv;
if (!email || !password) {
  console.error("Usage: node scripts/create-admin.mjs <email> <password>");
  process.exit(1);
}

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split("\n")
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);

const url = env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey || serviceKey.includes("PASTE_")) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local",
  );
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// 1. Create the auth user (or find the existing one).
let userId = null;
const { data: created, error: createErr } = await admin.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
});
if (createErr) {
  if (!/already|exists|duplicate/i.test(createErr.message)) {
    console.error("Could not create user:", createErr.message);
    process.exit(1);
  }
  // Already registered — look the id up.
  const { data: list, error: listErr } = await admin.auth.admin.listUsers();
  if (listErr) {
    console.error("Could not list users:", listErr.message);
    process.exit(1);
  }
  userId = list.users.find((u) => u.email === email)?.id ?? null;
  if (!userId) {
    console.error("User exists per error message but was not found in list.");
    process.exit(1);
  }
  console.log("User already existed — promoting.");
} else {
  userId = created.user.id;
  console.log("User created:", userId);
}

// 2. Upsert the profile row as admin (the handle_new_user trigger may have
//    already inserted a 'staff' row — on conflict we promote it).
const { error: upsertErr } = await admin
  .from("profiles")
  .upsert({ id: userId, role: "admin" }, { onConflict: "id" });
if (upsertErr) {
  console.error("Could not promote profile:", upsertErr.message);
  process.exit(1);
}

// 3. Verify.
const { data: profile, error: readErr } = await admin
  .from("profiles")
  .select("role")
  .eq("id", userId)
  .single();
if (readErr || profile?.role !== "admin") {
  console.error("Verification failed:", readErr?.message ?? profile);
  process.exit(1);
}
console.log(`OK — ${email} is now an admin. Log in at /admin/login.`);
