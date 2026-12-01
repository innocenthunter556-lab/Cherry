import { createClient } from "@supabase/supabase-js";
import { publicEnv, serviceRoleKey } from "./env";

/**
 * Service-role client — bypasses RLS. SERVER ONLY.
 * Never import into client components; never expose the key to the browser.
 * Used by trusted server routes (booking intake, admin CRUD after role check).
 */
export function getServiceSupabase() {
  return createClient(publicEnv.supabaseUrl, serviceRoleKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Verify the caller's JWT and confirm they hold the admin role. */
export async function assertAdmin(request: Request): Promise<
  | { ok: true; userId: string }
  | { ok: false; status: number; message: string }
> {
  const authHeader = request.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return { ok: false, status: 401, message: "Missing session" };

  const supabase = getServiceSupabase();
  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData.user) {
    return { ok: false, status: 401, message: "Invalid session" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    return { ok: false, status: 403, message: "Administrator access required" };
  }
  return { ok: true, userId: userData.user.id };
}
