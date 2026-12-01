import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

/** Lightweight session check for the admin UI. */
export async function GET(request: Request) {
  const auth = await assertAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }
  return NextResponse.json({ ok: true, userId: auth.userId });
}
