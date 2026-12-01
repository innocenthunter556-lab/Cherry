import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { getServiceSupabase } from "@/lib/supabase-admin";
import { hasSupabaseConfig } from "@/lib/env";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json(
      { ok: false, message: "Service temporarily unavailable" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body" },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid submission",
      },
      { status: 422 },
    );
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true }); // honeypot
  }

  const supabase = getServiceSupabase();

  // Store as a customer note so it surfaces in the admin dashboard.
  const { data: existing } = await supabase
    .from("customers")
    .select("id, notes")
    .eq("phone", data.phone)
    .maybeSingle();

  const stamped = `[${new Date().toISOString()}] ${data.message}`;
  if (existing) {
    await supabase
      .from("customers")
      .update({
        full_name: data.name,
        email: data.email || null,
        notes: existing.notes ? `${existing.notes}\n\n${stamped}` : stamped,
      })
      .eq("id", existing.id);
  } else {
    await supabase.from("customers").insert({
      full_name: data.name,
      phone: data.phone,
      email: data.email || null,
      notes: stamped,
    });
  }

  return NextResponse.json({ ok: true });
}
