import { NextResponse } from "next/server";
import { assertAdmin, getServiceSupabase } from "@/lib/supabase-admin";
import { hasSupabaseConfig, publicEnv } from "@/lib/env";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024; // matches bucket limit
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const FOLDERS = new Set(["food", "menu", "wedding", "corporate", "birthday", "gallery", "branding"]);

export async function POST(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json({ ok: false, message: "Not configured" }, { status: 503 });
  }
  const auth = await assertAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "Expected multipart form data" }, { status: 400 });
  }

  const file = form.get("file");
  const folder = String(form.get("folder") ?? "gallery");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, message: "Missing file" }, { status: 400 });
  }
  if (!FOLDERS.has(folder)) {
    return NextResponse.json({ ok: false, message: "Invalid folder" }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ ok: false, message: "Only JPEG/PNG/WebP/AVIF images" }, { status: 422 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ ok: false, message: "File exceeds 5 MB" }, { status: 422 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const supabase = getServiceSupabase();
  const { error } = await supabase.storage
    .from("catering-images")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  const url = `${publicEnv.supabaseUrl}/storage/v1/object/public/catering-images/${path}`;
  return NextResponse.json({ ok: true, url, path });
}

export async function DELETE(request: Request) {
  if (!hasSupabaseConfig()) {
    return NextResponse.json({ ok: false, message: "Not configured" }, { status: 503 });
  }
  const auth = await assertAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  const url = new URL(request.url);
  const path = url.searchParams.get("path");
  if (!path || path.includes("..")) {
    return NextResponse.json({ ok: false, message: "Invalid path" }, { status: 400 });
  }

  const supabase = getServiceSupabase();
  const { error } = await supabase.storage.from("catering-images").remove([path]);
  if (error) return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
