import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validation";
import { getServiceSupabase } from "@/lib/supabase-admin";
import { hasSupabaseConfig } from "@/lib/env";
import { randomBytes } from "crypto";

export const runtime = "nodejs";

function bookingCode(): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const suffix = randomBytes(2).toString("hex").toUpperCase(); // 4 chars
  return `SCC-${ymd}-${suffix}`;
}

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

  const parsed = bookingSchema.safeParse(body);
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

  // Honeypot: silently accept but persist nothing.
  if (data.website) {
    return NextResponse.json({ ok: true, code: bookingCode() });
  }

  const supabase = getServiceSupabase();

  // Upsert customer by phone
  const { data: existing } = await supabase
    .from("customers")
    .select("id")
    .eq("phone", data.phone)
    .maybeSingle();

  let customerId: string | null = existing?.id ?? null;
  if (!customerId) {
    const { data: created, error: custErr } = await supabase
      .from("customers")
      .insert({
        full_name: data.name,
        phone: data.phone,
        email: data.email || null,
      })
      .select("id")
      .single();
    if (custErr) {
      console.error("customer insert failed", custErr.code);
      return NextResponse.json(
        { ok: false, message: "Could not save enquiry" },
        { status: 500 },
      );
    }
    customerId = created.id;
  } else {
    await supabase
      .from("customers")
      .update({ full_name: data.name, email: data.email || null })
      .eq("id", customerId);
  }

  const code = bookingCode();
  const { data: booking, error: bookErr } = await supabase
    .from("bookings")
    .insert({
      booking_code: code,
      customer_id: customerId,
      event_type: data.eventType,
      food_preference: data.foodPreference,
      package_id: data.packageId ?? null,
      event_date: data.eventDate,
      guest_count: data.guestCount,
      venue: data.venue,
      location: data.location || null,
      customer_name: data.name,
      customer_phone: data.phone,
      customer_email: data.email || null,
      additional_requirements: data.requirements || null,
      selected_items: data.customMenu,
      status: "new",
      source: "website",
    })
    .select("id")
    .single();

  if (bookErr) {
    console.error("booking insert failed", bookErr.code);
    return NextResponse.json(
      { ok: false, message: "Could not save enquiry" },
      { status: 500 },
    );
  }

  if (data.customMenu.length > 0) {
    await supabase.from("booking_items").insert(
      data.customMenu.map((label) => ({
        booking_id: booking.id,
        notes: label,
        quantity: 1,
      })),
    );
  }

  return NextResponse.json({ ok: true, code });
}
