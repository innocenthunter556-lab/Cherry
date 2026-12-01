import { getServiceSupabase } from "./supabase-admin";
import { hasSupabaseConfig } from "./env";
import type {
  GalleryImage,
  MenuCategory,
  MenuItem,
  Package,
  Testimonial,
} from "./types";

/**
 * Public content queries executed server-side.
 * The service client is used so public pages render even when anonymous
 * Supabase reads are rate-limited; only published rows are ever selected.
 */

export async function getMenu(): Promise<{
  categories: MenuCategory[];
  items: MenuItem[];
}> {
  if (!hasSupabaseConfig()) return { categories: [], items: [] };
  const supabase = getServiceSupabase();
  const [{ data: categories }, { data: items }] = await Promise.all([
    supabase
      .from("menu_categories")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),
    supabase
      .from("menu_items")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),
  ]);
  return {
    categories: (categories ?? []) as MenuCategory[],
    items: (items ?? []) as MenuItem[],
  };
}

export async function getPackages(): Promise<Package[]> {
  if (!hasSupabaseConfig()) return [];
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from("packages")
    .select("*, package_items(*, menu_items(*))")
    .eq("is_published", true)
    .order("sort_order");
  const packages = (data ?? []) as Package[];
  for (const p of packages) {
    p.package_items = (p.package_items ?? []).sort(
      (a, b) => a.sort_order - b.sort_order,
    );
  }
  return packages;
}

export async function getGallery(kind?: string): Promise<GalleryImage[]> {
  if (!hasSupabaseConfig()) return [];
  const supabase = getServiceSupabase();
  let query = supabase
    .from("gallery")
    .select("*")
    .eq("is_published", true)
    .order("sort_order");
  if (kind) query = query.eq("kind", kind);
  const { data } = await query;
  return (data ?? []) as GalleryImage[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!hasSupabaseConfig()) return [];
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_published", true)
    .eq("is_approved", true)
    .order("created_at", { ascending: false });
  return (data ?? []) as Testimonial[];
}

export async function getSetting<T = Record<string, unknown>>(
  key: string,
): Promise<T | null> {
  if (!hasSupabaseConfig()) return null;
  const supabase = getServiceSupabase();
  const { data } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .single();
  return (data?.value ?? null) as T | null;
}
