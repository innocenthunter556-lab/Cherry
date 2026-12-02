/**
 * Verified business details for Sri Chakra Caterers.
 * Anything not yet confirmed is kept as an editable placeholder and is
 * manageable from the admin dashboard (site_settings) without code edits.
 */

export const SITE = {
  name: "Sri Chakra Caterers",
  legalName: "Sri Chakra Caterers",
  tagline: "Where Tradition Meets the Art of Hospitality.",
  description:
    "Premium catering from Nandihills, Kothapet, Hyderabad — weddings, corporate events, birthdays and traditional functions served with authentic South Indian hospitality.",
  address: {
    street: "Nandihills, Kothapet",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "",
    country: "IN",
  },
  geo: { lat: 17.3577, lng: 78.5539 }, // Kothapet, Hyderabad (approximate)
  phone: "+91 90002 26809", // pending owner confirmation
  phoneConfirmed: false,
  whatsapp: "+91 90002 26809", // pending owner confirmation
  whatsappConfirmed: false,
  email: "", // to be supplied by the business
  googleBusinessUrl: "", // configure with the verified Google Business Profile link
  serviceAreas: ["Hyderabad", "Secunderabad", "Telangana"],
  hours: "09:00–21:00",
} as const;

export const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

export const DEFAULT_LANG: Lang = "en";

export function whatsappLink(message: string, lang: Lang = "en"): string {
  const num = SITE.whatsapp.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}&lang=${lang}`;
}

export function telLink(): string {
  return `tel:${SITE.phone.replace(/[^\d+]/g, "")}`;
}

export function formatINR(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined || amount === "") return "";
  const n = typeof amount === "string" ? Number(amount) : amount;
  if (Number.isNaN(n)) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}
