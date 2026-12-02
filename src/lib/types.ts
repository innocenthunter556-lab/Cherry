/** Database row types (mirrors supabase/migrations). */

export type LangCode = "en" | "te" | "hi";

/** Tri-lingual payload: { en, te, hi } — any may be absent; fall back to en. */
export type LText = Partial<Record<LangCode, string>>;

export interface MenuCategory {
  id: string;
  slug: string;
  name: LText;
  description: LText;
  icon: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface MenuItem {
  id: string;
  category_id: string | null;
  slug: string;
  name: LText;
  description: LText;
  price: number | string | null;
  price_unit: string;
  currency: string;
  dietary: "veg" | "non_veg" | "vegan" | "jain";
  image_url: string | null;
  image_alt: LText;
  image_is_representative: boolean;
  tags: string[];
  is_published: boolean;
  price_confirmed: boolean;
  sort_order: number;
}

export interface Package {
  id: string;
  slug: string;
  name: LText;
  tagline: LText;
  description: LText;
  price_per_plate: number | string | null;
  currency: string;
  min_guests: number;
  is_non_veg_available: boolean;
  includes_live_counters: boolean;
  delivery_charge: number | string;
  serving_charge: number | string;
  setup_charge: number | string;
  highlights: LText[] | unknown;
  is_published: boolean;
  price_confirmed: boolean;
  contents_confirmed: boolean;
  sort_order: number;
  package_items?: PackageItem[];
}

export interface PackageItem {
  id: string;
  package_id: string;
  menu_item_id: string | null;
  label: string | null;
  sort_order: number;
  menu_items?: MenuItem | null;
}

export interface GalleryImage {
  id: string;
  title: LText;
  image_url: string;
  alt_text: LText;
  kind: "food" | "wedding" | "corporate" | "birthday" | "traditional" | "outdoor";
  is_representative: boolean;
  is_published: boolean;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number | null;
  quote: LText;
  event_type: string | null;
  location: string | null;
  source: string;
  is_approved: boolean;
  is_published: boolean;
}

export type BookingStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Booking {
  id: string;
  booking_code: string;
  customer_id: string | null;
  event_type: string;
  food_preference: "vegetarian" | "non_vegetarian" | "both";
  package_id: string | null;
  event_date: string;
  guest_count: number;
  venue: string;
  location: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  additional_requirements: string | null;
  selected_items: unknown;
  estimated_amount: number | string | null;
  status: BookingStatus;
  status_note: string | null;
  source: string;
  created_at: string;
  updated_at: string;
}

export interface SiteSettingRow {
  key: string;
  value: Record<string, unknown>;
  updated_at: string;
}

/** Pick the best translation for a locale with graceful fallback. */
export function pick(text: LText | null | undefined, lang: LangCode): string {
  if (!text) return "";
  return text[lang] || text.en || text.te || text.hi || "";
}
