"use client";

import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { Stagger, StaggerItem } from "./reveal";

export function SpecialitiesContent() {
  const t = useT();
  return (
    <>
      <PageHero eyebrow={t(dict.specialities.eyebrow)} title={t(dict.specialities.title)} />
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <Stagger className="grid gap-6 sm:grid-cols-2">
            {dict.specialities.items.map((item, i) => (
              <StaggerItem key={i}>
                <div className="group h-full border border-gold/25 bg-ivory p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_50px_rgba(52,69,46,0.12)]">
                  <span aria-hidden className="display text-4xl text-gold/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl text-forest">
                    {t(item.title)}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{t(item.body)}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
