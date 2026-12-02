import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdmin, getServiceSupabase } from "@/lib/supabase-admin";
import {
  categorySchema,
  galleryItemSchema,
  menuItemSchema,
  packageSchema,
  testimonialSchema,
} from "@/lib/validation";
import { hasSupabaseConfig } from "@/lib/env";

export const runtime = "nodejs";

/**
 * Generic admin CRUD. Every request must carry `Authorization: Bearer <jwt>`
 * for a user whose profile role is 'admin'. Writes go through the service
 * client AFTER the role check; RLS is therefore defense-in-depth, not the
 * primary gate.
 */

const ENTITY_CONFIG: Record<
  string,
  { table: string; schema: z.ZodTypeAny | null; orderBy: string; allowDelete: boolean }
> = {
  "menu-categories": { table: "menu_categories", schema: categorySchema, orderBy: "sort_order", allowDelete: true },
  "menu-items": { table: "menu_items", schema: menuItemSchema, orderBy: "sort_order", allowDelete: true },
  packages: { table: "packages", schema: packageSchema, orderBy: "sort_order", allowDelete: true },
  gallery: { table: "gallery", schema: galleryItemSchema, orderBy: "sort_order", allowDelete: true },
  testimonials: { table: "testimonials", schema: testimonialSchema, orderBy: "created_at", allowDelete: true },
  bookings: { table: "bookings", schema: null, orderBy: "created_at", allowDelete: false },
  customers: { table: "customers", schema: null, orderBy: "created_at", allowDelete: false },
  translations: { table: "translations", schema: null, orderBy: "group_key", allowDelete: true },
  "site-settings": { table: "site_settings", schema: null, orderBy: "key", allowDelete: false },
  quotations: { table: "quotations", schema: null, orderBy: "created_at", allowDelete: true },
  payments: { table: "payments", schema: null, orderBy: "created_at", allowDelete: true },
  "audit-logs": { table: "audit_logs", schema: null, orderBy: "created_at", allowDelete: false },
};

type Ctx = { params: Promise<{ entity: string }> };

async function guard(request: Request, entity: string) {
  if (!hasSupabaseConfig()) {
    return { error: NextResponse.json({ ok: false, message: "Not configured" }, { status: 503 }) };
  }
  const cfg = ENTITY_CONFIG[entity];
  if (!cfg) {
    return { error: NextResponse.json({ ok: false, message: "Unknown entity" }, { status: 404 }) };
  }
  const auth = await assertAdmin(request);
  if (!auth.ok) {
    return { error: NextResponse.json({ ok: false, message: auth.message }, { status: auth.status }) };
  }
  return { cfg, userId: auth.userId };
}

export async function GET(request: Request, ctx: Ctx) {
  const { entity } = await ctx.params;
  const g = await guard(request, entity);
  if ("error" in g) return g.error;

  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from(g.cfg.table)
    .select("*")
    .order(g.cfg.orderBy, { ascending: g.cfg.orderBy !== "created_at" });
  if (error) return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, rows: data });
}

export async function POST(request: Request, ctx: Ctx) {
  const { entity } = await ctx.params;
  const g = await guard(request, entity);
  if ("error" in g) return g.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON" }, { status: 400 });
  }

  let payload: Record<string, unknown>;
  if (g.cfg.schema) {
    const parsed = g.cfg.schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid payload" },
        { status: 422 },
      );
    }
    payload = parsed.data as Record<string, unknown>;
  } else {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ ok: false, message: "Invalid payload" }, { status: 422 });
    }
    payload = body as Record<string, unknown>;
  }

  const supabase = getServiceSupabase();
  const { data, error } = await supabase.from(g.cfg.table).insert(payload).select().single();
  if (error) return NextResponse.json({ ok: false, message: error.message }, { status: 500 });

  await supabase.rpc("log_audit", {
    p_action: `create:${g.cfg.table}`,
    p_entity_type: g.cfg.table,
    p_entity_id: (data as { id?: string }).id ?? null,
    p_payload: null,
  });

  return NextResponse.json({ ok: true, row: data });
}

export async function PATCH(request: Request, ctx: Ctx) {
  const { entity } = await ctx.params;
  const g = await guard(request, entity);
  if ("error" in g) return g.error;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON" }, { status: 400 });
  }

  const id = body.id;
  if (!id || typeof id !== "string") {
    return NextResponse.json({ ok: false, message: "Missing id" }, { status: 400 });
  }
  delete body.id;

  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from(g.cfg.table)
    .update(body)
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ ok: false, message: error.message }, { status: 500 });

  await supabase.rpc("log_audit", {
    p_action: `update:${g.cfg.table}`,
    p_entity_type: g.cfg.table,
    p_entity_id: id,
    p_payload: null,
  });

  return NextResponse.json({ ok: true, row: data });
}

export async function DELETE(request: Request, ctx: Ctx) {
  const { entity } = await ctx.params;
  const g = await guard(request, entity);
  if ("error" in g) return g.error;

  if (!g.cfg.allowDelete) {
    return NextResponse.json(
      { ok: false, message: "Deletes are disabled for this entity" },
      { status: 405 },
    );
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, message: "Missing id" }, { status: 400 });

  const supabase = getServiceSupabase();
  const { error } = await supabase.from(g.cfg.table).delete().eq("id", id);
  if (error) return NextResponse.json({ ok: false, message: error.message }, { status: 500 });

  await supabase.rpc("log_audit", {
    p_action: `delete:${g.cfg.table}`,
    p_entity_type: g.cfg.table,
    p_entity_id: id,
    p_payload: null,
  });

  return NextResponse.json({ ok: true });
}
