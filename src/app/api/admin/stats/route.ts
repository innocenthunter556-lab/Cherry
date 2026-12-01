import { NextResponse } from "next/server";
import { assertAdmin, getServiceSupabase } from "@/lib/supabase-admin";
import { hasSupabaseConfig } from "@/lib/env";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json({ ok: false, message: "Not configured" }, { status: 503 });
  }
  const auth = await assertAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  const supabase = getServiceSupabase();
  const count = async (table: string, filter?: Record<string, string>) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (filter) for (const [k, v] of Object.entries(filter)) q = q.eq(k, v);
    const { count: c } = await q;
    return c ?? 0;
  };

  const [bookings, newBookings, customers, menuItems, packages, gallery, testimonials, pendingTestimonials] =
    await Promise.all([
      count("bookings"),
      count("bookings", { status: "new" }),
      count("customers"),
      count("menu_items"),
      count("packages"),
      count("gallery"),
      count("testimonials"),
      count("testimonials", { is_approved: "false" }),
    ]);

  const { data: recent } = await supabase
    .from("bookings")
    .select("id, booking_code, customer_name, event_type, event_date, guest_count, status, created_at")
    .order("created_at", { ascending: false })
    .limit(8);

  return NextResponse.json({
    ok: true,
    stats: { bookings, newBookings, customers, menuItems, packages, gallery, testimonials, pendingTestimonials },
    recentBookings: recent ?? [],
  });
}
