/**
 * Centralised access to environment variables.
 * Server-only values must never be imported into client components.
 */

/**
 * Returns a trimmed, validated URL. Empty strings and malformed values
 * (e.g. missing https://) fall back instead of crashing the build —
 * `new URL("")` at module scope was fatal during page-data collection.
 */
function safeUrl(raw: string | undefined, fallback: string): string {
  const v = raw?.trim();
  if (!v) return fallback;
  try {
    new URL(v);
    return v;
  } catch {
    return fallback;
  }
}

export const publicEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "",
  supabasePublishableKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "",
  siteUrl: safeUrl(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000"),
} as const;

export function hasSupabaseConfig(): boolean {
  return Boolean(publicEnv.supabaseUrl && publicEnv.supabasePublishableKey);
}

/** Server-only. Never import from client components. */
export function serviceRoleKey(): string {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured");
  return key;
}
