"use client";

import Link from "next/link";
import { dict } from "@/lib/i18n";
import type { Package } from "@/lib/types";
import { pick } from "@/lib/types";
import { formatINR } from "@/lib/site";
import { useLang, useT } from "./providers";
import { Reveal, Stagger, StaggerItem } from "./reveal";

export function PackagesGrid({ packages }: { packages: Package[] }) {
  const { lang } = useLang();
  const t = useT();

  return (
    <Stagger className="grid gap-8 lg:grid-cols-2">
      {packages.map((pkg, idx) => (
        <StaggerItem key={pkg.id}>
          <article
            className={`flex h-full flex-col border p-8 sm:p-10 ${
              idx === 1
                ? "border-gold/60 bg-forest text-ivory shadow-[0_30px_70px_rgba(38,51,31,0.35)]"
                : "border-gold/25 bg-ivory"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  className={`display text-3xl sm:text-4xl ${
                    idx === 1 ? "text-gold-light" : "text-forest"
                  }`}
                >
                  {pick(pkg.name, lang)}
                </h3>
                <p
                  className={`mt-2 text-sm italic ${
                    idx === 1 ? "text-ivory/70" : "text-earth/80"
                  }`}
                >
                  {pick(pkg.tagline, lang)}
                </p>
              </div>
              <span
                aria-hidden
                className={`display text-5xl ${idx === 1 ? "text-gold/50" : "text-gold/35"}`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <p className="mt-6 text-4xl text-gold">
              {pkg.price_confirmed && pkg.price_per_plate !== null ? (
                <>
                  {formatINR(pkg.price_per_plate)}
                  <span className={`ml-2 text-sm ${idx === 1 ? "text-ivory/60" : "text-ink/50"}`}>
                    {t(dict.common.perPlate)}
                  </span>
                </>
              ) : (
                <span className="text-xl">{t(dict.common.priceOnRequest)}</span>
              )}
            </p>

            <ul
              className={`mt-6 space-y-2 text-sm ${
                idx === 1 ? "text-ivory/75" : "text-ink/70"
              }`}
            >
              <li>
                {t(dict.common.minGuests)}: <strong>{pkg.min_guests}</strong>
              </li>
              <li>
                {pkg.is_non_veg_available ? t(dict.common.both) : t(dict.common.veg)}
              </li>
              {pkg.includes_live_counters && <li>{t(dict.packagesPage.liveCounters)}</li>}
              <li>{t(dict.packagesPage.customisable)}</li>
            </ul>

            {Array.isArray(pkg.highlights) && pkg.highlights.length > 0 && (
              <div className="mt-6">
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                    idx === 1 ? "text-gold-light" : "text-forest"
                  }`}
                >
                  {t(dict.packagesPage.includes)}
                </p>
                <ul
                  className={`mt-3 space-y-1.5 text-sm ${
                    idx === 1 ? "text-ivory/80" : "text-ink/70"
                  }`}
                >
                  {(pkg.highlights as Array<Record<string, string>>)
                    .slice(0, 6)
                    .map((h, i) => (
                      <li key={i} className="flex gap-2">
                        <span aria-hidden className="text-gold">✦</span>
                        {pick(h, lang)}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-8">
              <Link
                href={`/book?package=${pkg.slug}`}
                className={idx === 1 ? "btn btn-gold w-full" : "btn btn-forest w-full"}
              >
                {t(dict.packagesPage.enquirePackage)}
              </Link>
            </div>
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function PackagesNote() {
  const t = useT();
  return (
    <Reveal className="mt-12 border border-gold/25 bg-beige p-6 text-center text-sm text-ink/70">
      {t(dict.packagesPage.sub)}
    </Reveal>
  );
}
