"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { dict } from "@/lib/i18n";
import type { MenuCategory, MenuItem, Package } from "@/lib/types";
import { pick } from "@/lib/types";
import { whatsappLink } from "@/lib/site";
import { useLang, useT } from "./providers";
import { cn } from "@/lib/utils";

type FoodPref = "vegetarian" | "non_vegetarian" | "both";

interface BookingState {
  eventType: string;
  foodPreference: FoodPref | "";
  packageId: string | null;
  packageSlug: string | null;
  custom: boolean;
  customMenu: string[];
  eventDate: string;
  guestCount: number;
  venue: string;
  location: string;
  name: string;
  phone: string;
  email: string;
  requirements: string;
  website: string; // honeypot
}

const EVENT_TYPES = ["wedding", "corporate", "birthday", "traditional", "outdoor", "other"] as const;

export function BookingForm({
  packages,
  categories,
  items,
}: {
  packages: Package[];
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const t = useT();
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const params = useSearchParams();
  const router = useRouter();

  const preselectSlug = params.get("package");
  const preselectCustom = params.get("custom") === "1";
  const preselected = preselectSlug
    ? packages.find((p) => p.slug === preselectSlug)
    : null;

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enquiryId, setEnquiryId] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState<BookingState>({
    eventType: "",
    foodPreference: "",
    packageId: preselected?.id ?? null,
    packageSlug: preselected?.slug ?? null,
    custom: preselectCustom,
    customMenu: [],
    eventDate: "",
    guestCount: 100,
    venue: "",
    location: "",
    name: "",
    phone: "",
    email: "",
    requirements: "",
    website: "",
  });

  const totalSteps = 8;
  const stepTitles = dict.booking.steps;

  const update = <K extends keyof BookingState>(key: K, value: BookingState[K]) =>
    setState((s) => ({ ...s, [key]: value }));

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  function stepValid(): boolean {
    switch (step) {
      case 0:
        return state.eventType !== "";
      case 1:
        return state.foodPreference !== "";
      case 2:
        return state.custom || state.packageId !== null;
      case 3:
        return state.eventDate !== "" && state.eventDate >= today;
      case 4:
        return state.guestCount >= 10;
      case 5:
        return state.venue.trim().length >= 3;
      case 6:
        return (
          state.name.trim().length >= 2 &&
          /^[+\d][\d\s()-]{7,19}$/.test(state.phone.trim()) &&
          (state.email.trim() === "" || /^\S+@\S+\.\S+$/.test(state.email.trim()))
        );
      default:
        return true;
    }
  }

  function next() {
    setTouched(true);
    if (!stepValid()) return;
    setTouched(false);
    setStep((s) => Math.min(s + 1, totalSteps - 1));
  }

  function back() {
    setTouched(false);
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: state.eventType,
          foodPreference: state.foodPreference,
          packageId: state.custom ? null : state.packageId,
          packageSlug: state.custom ? null : state.packageSlug,
          customMenu: state.customMenu,
          eventDate: state.eventDate,
          guestCount: state.guestCount,
          venue: state.venue,
          location: state.location,
          name: state.name,
          phone: state.phone,
          email: state.email,
          requirements: state.requirements,
          website: state.website,
        }),
      });
      const json = (await res.json()) as { ok: boolean; code?: string; message?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.message || "failed");
      }
      setEnquiryId(json.code ?? null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError(t(dict.booking.error));
    } finally {
      setSubmitting(false);
    }
  }

  /* ------------------------------ success ------------------------------ */
  if (enquiryId) {
    return (
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-xl border border-gold/30 bg-ivory p-10 text-center"
      >
        <span aria-hidden className="mx-auto grid size-16 place-items-center rounded-full bg-leaf/15 text-leaf">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-8">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h2 className="display mt-6 text-4xl text-forest">{t(dict.booking.successTitle)}</h2>
        <p className="mt-4 text-ink/70">{t(dict.booking.successBody)}</p>
        <p className="mt-6 inline-block border border-dashed border-gold/50 bg-beige px-6 py-3">
          <span className="text-xs uppercase tracking-[0.2em] text-ink/50">
            {t(dict.booking.enquiryId)}
          </span>
          <span className="display block text-2xl text-forest">{enquiryId}</span>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(
              `Hello Sri Chakra Caterers! I just submitted enquiry ${enquiryId}.`,
              lang,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            {t(dict.booking.continueWhatsapp)}
          </a>
          <button onClick={() => router.push("/")} className="btn btn-outline !border-forest/30 !text-forest">
            {t(dict.nav.home)}
          </button>
        </div>
      </motion.div>
    );
  }

  /* ------------------------------- wizard ------------------------------- */
  return (
    <div className="mx-auto max-w-3xl">
      {/* progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2 sm:grid-cols-8" aria-label="Progress">
        {stepTitles.map((s, i) => (
          <li key={i} className="text-center">
            <div
              className={cn(
                "h-1 transition-colors duration-500",
                i < step ? "bg-gold" : i === step ? "bg-leaf" : "bg-forest/15",
              )}
            />
            <span
              className={cn(
                "mt-2 hidden text-[0.6rem] font-semibold uppercase tracking-wider sm:block",
                i === step ? "text-forest" : "text-ink/40",
              )}
            >
              {t(s)}
            </span>
          </li>
        ))}
      </ol>

      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        {t(dict.common.step)} {step + 1} {t(dict.common.of)} {totalSteps} — {t(stepTitles[step])}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={reduce ? undefined : { opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -32 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="border border-gold/25 bg-ivory p-7 shadow-[0_20px_60px_rgba(52,69,46,0.08)] sm:p-10"
        >
          {step === 0 && (
            <ChoiceGrid
              options={EVENT_TYPES.map((e) => ({
                value: e,
                label: t(dict.booking.eventTypes[e]),
              }))}
              value={state.eventType}
              onChange={(v) => update("eventType", v)}
            />
          )}

          {step === 1 && (
            <ChoiceGrid
              options={[
                { value: "vegetarian", label: t(dict.common.veg) },
                { value: "non_vegetarian", label: t(dict.common.nonVeg) },
                { value: "both", label: t(dict.common.both) },
              ]}
              value={state.foodPreference}
              onChange={(v) => update("foodPreference", v as FoodPref)}
            />
          )}

          {step === 2 && (
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {packages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => {
                      update("packageId", pkg.id);
                      update("packageSlug", pkg.slug);
                      update("custom", false);
                    }}
                    className={cn(
                      "border p-5 text-left transition-all",
                      !state.custom && state.packageId === pkg.id
                        ? "border-gold bg-beige"
                        : "border-forest/15 hover:border-gold/50",
                    )}
                  >
                    <span className="display text-xl text-forest">{pick(pkg.name, lang)}</span>
                    <span className="mt-1 block text-xs text-ink/55">
                      {t(dict.common.minGuests)}: {pkg.min_guests}
                    </span>
                  </button>
                ))}
                <button
                  onClick={() => {
                    update("custom", true);
                    update("packageId", null);
                    update("packageSlug", null);
                  }}
                  className={cn(
                    "border border-dashed p-5 text-left transition-all sm:col-span-2",
                    state.custom ? "border-gold bg-beige" : "border-forest/25 hover:border-gold/50",
                  )}
                >
                  <span className="display text-xl text-forest">
                    {t(dict.booking.customMenuOption)}
                  </span>
                </button>
              </div>

              {state.custom && (
                <div className="mt-8">
                  <p className="eyebrow mb-4 !text-forest">{t(dict.booking.selectDishes)}</p>
                  <div className="max-h-72 space-y-4 overflow-y-auto pr-2">
                    {categories.map((cat) => {
                      const catItems = items.filter((i) => i.category_id === cat.id);
                      if (catItems.length === 0) return null;
                      return (
                        <div key={cat.id}>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
                            {pick(cat.name, lang)}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {catItems.map((item) => {
                              const active = state.customMenu.includes(pick(item.name, "en"));
                              return (
                                <button
                                  key={item.id}
                                  onClick={() =>
                                    update(
                                      "customMenu",
                                      active
                                        ? state.customMenu.filter((x) => x !== pick(item.name, "en"))
                                        : [...state.customMenu, pick(item.name, "en")],
                                    )
                                  }
                                  className={cn(
                                    "border px-3 py-1.5 text-sm transition-all",
                                    active
                                      ? "border-gold bg-forest text-ivory"
                                      : "border-forest/20 text-ink/75 hover:border-gold/60",
                                  )}
                                >
                                  {pick(item.name, lang)}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <label className="block text-sm font-semibold text-forest" htmlFor="bk-date">
                {t(dict.booking.fields.date)}
              </label>
              <input
                id="bk-date"
                type="date"
                min={today}
                value={state.eventDate}
                onChange={(e) => update("eventDate", e.target.value)}
                className="field mt-2"
              />
              {touched && !stepValid() && (
                <FieldError>{t(dict.booking.validation.date)}</FieldError>
              )}
            </div>
          )}

          {step === 4 && (
            <div>
              <label className="block text-sm font-semibold text-forest" htmlFor="bk-guests">
                {t(dict.booking.fields.guests)}
              </label>
              <input
                id="bk-guests"
                type="number"
                min={10}
                max={200000}
                value={state.guestCount}
                onChange={(e) => update("guestCount", Number(e.target.value))}
                className="field mt-2"
              />
              <p className="mt-2 text-xs text-ink/50">{t(dict.booking.fields.guestsHint)}</p>
              {touched && !stepValid() && (
                <FieldError>{t(dict.booking.validation.guests)}</FieldError>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-forest" htmlFor="bk-venue">
                  {t(dict.booking.fields.venue)} *
                </label>
                <input
                  id="bk-venue"
                  type="text"
                  value={state.venue}
                  onChange={(e) => update("venue", e.target.value)}
                  className="field mt-2"
                  placeholder="e.g. Function hall name, area"
                />
                {touched && state.venue.trim().length < 3 && (
                  <FieldError>{t(dict.booking.validation.required)}</FieldError>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-forest" htmlFor="bk-location">
                  {t(dict.booking.fields.location)}
                </label>
                <input
                  id="bk-location"
                  type="text"
                  value={state.location}
                  onChange={(e) => update("location", e.target.value)}
                  className="field mt-2"
                  placeholder="Kothapet, Hyderabad"
                />
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-forest" htmlFor="bk-name">
                  {t(dict.booking.fields.name)} *
                </label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  value={state.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="field mt-2"
                />
                {touched && state.name.trim().length < 2 && (
                  <FieldError>{t(dict.booking.validation.required)}</FieldError>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-forest" htmlFor="bk-phone">
                  {t(dict.booking.fields.phone)} *
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  autoComplete="tel"
                  value={state.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="field mt-2"
                  placeholder="+91 …"
                />
                {touched && !/^[+\d][\d\s()-]{7,19}$/.test(state.phone.trim()) && (
                  <FieldError>{t(dict.booking.validation.phone)}</FieldError>
                )}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-forest" htmlFor="bk-email">
                  {t(dict.booking.fields.email)}
                </label>
                <input
                  id="bk-email"
                  type="email"
                  autoComplete="email"
                  value={state.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="field mt-2"
                />
                {touched && state.email.trim() !== "" && !/^\S+@\S+\.\S+$/.test(state.email.trim()) && (
                  <FieldError>{t(dict.booking.validation.email)}</FieldError>
                )}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-forest" htmlFor="bk-req">
                  {t(dict.booking.fields.requirements)}
                </label>
                <textarea
                  id="bk-req"
                  rows={4}
                  value={state.requirements}
                  onChange={(e) => update("requirements", e.target.value)}
                  className="field mt-2"
                />
              </div>
              {/* honeypot — hidden from humans */}
              <input
                type="text"
                value={state.website}
                onChange={(e) => update("website", e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
            </div>
          )}

          {step === 7 && (
            <div>
              <h3 className="display text-2xl text-forest">{t(dict.booking.reviewTitle)}</h3>
              <dl className="mt-6 space-y-3 text-sm">
                <ReviewRow label={t(dict.booking.steps[0])} value={state.eventType ? t(dict.booking.eventTypes[state.eventType as keyof typeof dict.booking.eventTypes]) : "—"} />
                <ReviewRow
                  label={t(dict.booking.steps[1])}
                  value={
                    state.foodPreference === "vegetarian"
                      ? t(dict.common.veg)
                      : state.foodPreference === "non_vegetarian"
                        ? t(dict.common.nonVeg)
                        : state.foodPreference === "both"
                          ? t(dict.common.both)
                          : "—"
                  }
                />
                <ReviewRow
                  label={t(dict.booking.steps[2])}
                  value={
                    state.custom
                      ? `${t(dict.booking.customMenuOption)} (${state.customMenu.length})`
                      : (pick(packages.find((p) => p.id === state.packageId)?.name, lang) || "—")
                  }
                />
                <ReviewRow label={t(dict.booking.steps[3])} value={state.eventDate || "—"} />
                <ReviewRow label={t(dict.booking.steps[4])} value={String(state.guestCount)} />
                <ReviewRow label={t(dict.booking.steps[5])} value={[state.venue, state.location].filter(Boolean).join(", ") || "—"} />
                <ReviewRow label={t(dict.booking.fields.name)} value={state.name} />
                <ReviewRow label={t(dict.booking.fields.phone)} value={state.phone} />
                {state.email && <ReviewRow label={t(dict.booking.fields.email)} value={state.email} />}
                {state.requirements && (
                  <ReviewRow label={t(dict.booking.fields.requirements)} value={state.requirements} />
                )}
              </dl>
              <p className="mt-6 border border-gold/30 bg-beige p-4 text-sm text-ink/70">
                {t(dict.booking.reviewNote)}
              </p>
              {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* controls */}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          className="btn btn-outline !border-forest/30 !text-forest disabled:opacity-30"
        >
          {t(dict.common.back)}
        </button>
        {step < totalSteps - 1 ? (
          <button onClick={next} className="btn btn-forest">
            {t(dict.common.next)}
          </button>
        ) : (
          <button onClick={submit} disabled={submitting} className="btn btn-gold disabled:opacity-50">
            {submitting ? t(dict.booking.submitting) : t(dict.booking.submitEnquiry)}
          </button>
        )}
      </div>
    </div>
  );
}

function ChoiceGrid({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            "border p-6 text-center transition-all duration-300",
            value === opt.value
              ? "border-gold bg-forest text-ivory"
              : "border-forest/15 text-forest hover:border-gold/60 hover:bg-beige",
          )}
        >
          <span className="display text-2xl">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-dashed border-gold/25 pb-2">
      <dt className="text-ink/55">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-xs font-medium text-red-700">{children}</p>;
}
