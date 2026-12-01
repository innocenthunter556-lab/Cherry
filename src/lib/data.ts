import { createClient } from "@supabase/supabase-js";
import { publicEnv, hasSupabaseConfig } from "./env";
import type {
  GalleryImage,
  MenuCategory,
  MenuItem,
  Package,
  Testimonial,
} from "./types";

/**
 * Public content queries executed server-side with the PUBLISHABLE key.
 * RLS public-read policies (migration 0002) govern access — no service key
 * is needed for public pages, so the site renders even before the
 * service-role key is configured.
 */
function getPublicClient() {
  return createClient(publicEnv.supabaseUrl, publicEnv.supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getMenu(): Promise<{
  categories: MenuCategory[];
  items: MenuItem[];
}> {
  if (!hasSupabaseConfig()) return { categories: [], items: [] };
  try {
    const supabase = getPublicClient();
    const [{ data: categories, error: cErr }, { data: items, error: iErr }] =
      await Promise.all([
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
    if (cErr || iErr) {
      console.error("getMenu failed", cErr?.message, iErr?.message);
      return { categories: [], items: [] };
    }
    return {
      categories: (categories ?? []) as MenuCategory[],
      items: (items ?? []) as MenuItem[],
    };
  } catch (e) {
    console.error("getMenu exception", e);
    return { categories: [], items: [] };
  }
}

export async function getPackages(): Promise<Package[]> {
  if (!hasSupabaseConfig()) return [];
  try {
    const supabase = getPublicClient();
    const { data, error } = await supabase
      .from("packages")
      .select("*, package_items(*, menu_items(*))")
      .eq("is_published", true)
      .order("sort_order");
    if (error) {
      console.error("getPackages failed", error.message);
      return [];
    }
    const packages = (data ?? []) as Package[];
    for (const p of packages) {
      p.package_items = (p.package_items ?? []).sort(
        (a, b) => a.sort_order - b.sort_order,
      );
    }
    return packages;
  } catch (e) {
    console.error("getPackages exception", e);
    return [];
  }
}

export async function getGallery(kind?: string): Promise<GalleryImage[]> {
  if (!hasSupabaseConfig()) return [];
  try {
    const supabase = getPublicClient();
    let query = supabase
      .from("gallery")
      .select("*")
      .eq("is_published", true)
      .order("sort_order");
    if (kind) query = query.eq("kind", kind);
    const { data, error } = await query;
    if (error) {
      console.error("getGallery failed", error.message);
      return [];
    }
    return (data ?? []) as GalleryImage[];
  } catch (e) {
    console.error("getGallery exception", e);
    return [];
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!hasSupabaseConfig()) return [];
  try {
    const supabase = getPublicClient();
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .eq("is_approved", true)
      .order("created_at", { ascending: false });
    if (error) {
      console.error("getTestimonials failed", error.message);
      return [];
    }
    return (data ?? []) as Testimonial[];
  } catch (e) {
    console.error("getTestimonials exception", e);
    return [];
  }
}

export async function getSetting<T = Record<string, unknown>>(
  key: string,
): Promise<T | null> {
  if (!hasSupabaseConfig()) return null;
  try {
    const supabase = getPublicClient();
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", key)
      .single();
    return (data?.value ?? null) as T | null;
  } catch {
    return null;
  }
}
