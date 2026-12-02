import { z } from "zod";

const phoneRegex = /^[+\d][\d\s()-]{7,19}$/;

export const bookingSchema = z.object({
  eventType: z.string().min(2).max(60),
  foodPreference: z.enum(["vegetarian", "non_vegetarian", "both"]),
  packageId: z.string().uuid().nullable().optional(),
  packageSlug: z.string().max(80).nullable().optional(),
  customMenu: z.array(z.string().max(120)).max(60).default([]),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date")
    .refine((d) => {
      const date = new Date(`${d}T00:00:00Z`);
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      return date.getTime() >= today.getTime();
    }, "Event date must be in the future"),
  guestCount: z.coerce.number().int().min(10).max(200000),
  venue: z.string().min(3).max(240),
  location: z.string().max(240).optional().or(z.literal("")),
  name: z.string().min(2).max(120),
  phone: z.string().regex(phoneRegex, "Invalid phone number"),
  email: z.string().email().optional().or(z.literal("")),
  requirements: z.string().max(2000).optional().or(z.literal("")),
  website: z.string().max(200).optional().or(z.literal("")), // honeypot — accepted here, silently dropped in the route
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().regex(phoneRegex, "Invalid phone number"),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(10).max(2000),
  website: z.string().max(200).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Admin entity payloads */
export const menuItemSchema = z.object({
  category_id: z.string().uuid().nullable().optional(),
  slug: z.string().min(2).max(120).regex(/^[a-z0-9-]+$/),
  name: z.record(z.string(), z.string()),
  description: z.record(z.string(), z.string()).default({}),
  price: z.number().nonnegative().nullable().optional(),
  price_unit: z.string().max(40).default("per plate"),
  dietary: z.enum(["veg", "non_veg", "vegan", "jain"]).default("veg"),
  image_url: z.string().max(500).nullable().optional(),
  image_alt: z.record(z.string(), z.string()).default({}),
  image_is_representative: z.boolean().default(true),
  tags: z.array(z.string()).default([]),
  is_published: z.boolean().default(true),
  price_confirmed: z.boolean().default(false),
  sort_order: z.number().int().default(0),
});

export const packageSchema = z.object({
  slug: z.string().min(2).max(120).regex(/^[a-z0-9-]+$/),
  name: z.record(z.string(), z.string()),
  tagline: z.record(z.string(), z.string()).default({}),
  description: z.record(z.string(), z.string()).default({}),
  price_per_plate: z.number().nonnegative().nullable().optional(),
  min_guests: z.number().int().min(1).default(50),
  is_non_veg_available: z.boolean().default(false),
  includes_live_counters: z.boolean().default(false),
  delivery_charge: z.number().nonnegative().default(0),
  serving_charge: z.number().nonnegative().default(0),
  setup_charge: z.number().nonnegative().default(0),
  highlights: z.array(z.record(z.string(), z.string())).default([]),
  is_published: z.boolean().default(true),
  price_confirmed: z.boolean().default(false),
  contents_confirmed: z.boolean().default(false),
  sort_order: z.number().int().default(0),
});

export const bookingUpdateSchema = z.object({
  status: z
    .enum(["new", "contacted", "quoted", "confirmed", "completed", "cancelled"])
    .optional(),
  status_note: z.string().max(500).nullable().optional(),
  estimated_amount: z.number().nonnegative().nullable().optional(),
});

export const testimonialSchema = z.object({
  name: z.string().min(2).max(120),
  rating: z.number().int().min(1).max(5).nullable().optional(),
  quote: z.record(z.string(), z.string()),
  event_type: z.string().max(80).nullable().optional(),
  location: z.string().max(120).nullable().optional(),
  source: z.string().max(60).default("customer"),
  is_approved: z.boolean().default(false),
  is_published: z.boolean().default(false),
});

export const galleryItemSchema = z.object({
  title: z.record(z.string(), z.string()).default({}),
  image_url: z.string().min(1).max(500),
  alt_text: z.record(z.string(), z.string()).default({}),
  kind: z
    .enum(["food", "wedding", "corporate", "birthday", "traditional", "outdoor"])
    .default("food"),
  is_representative: z.boolean().default(true),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});

export const categorySchema = z.object({
  slug: z.string().min(2).max(120).regex(/^[a-z0-9-]+$/),
  name: z.record(z.string(), z.string()),
  description: z.record(z.string(), z.string()).default({}),
  icon: z.string().max(40).nullable().optional(),
  sort_order: z.number().int().default(0),
  is_published: z.boolean().default(true),
});
