"use client";

import { createBrowserClient } from "@supabase/ssr";
import { publicEnv } from "./env";

export function getBrowserSupabase() {
  return createBrowserClient(
    publicEnv.supabaseUrl,
    publicEnv.supabasePublishableKey,
  );
}
