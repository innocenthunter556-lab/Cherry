"use client";

import Image from "next/image";
import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { Reveal, Stagger, StaggerItem } from "./reveal";

export function AboutContent() {
  const t = useT();
  return (
    <>
      <PageHero eyebrow={t(dict.about.eyebrow)} title={t(dict.about.title)} />
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/sadya-spread.jpg"
                alt="Traditional South Indian sadya spread on banana leaves"
                fill
                sizes="(min-width:1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-ink/50">
              {t(dict.common.representative)}
            </p>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal className="prose-editorial text-ink/75">
              <p className="text-lg leading-relaxed">{t(dict.about.body1)}</p>
              <p className="leading-relaxed">{t(dict.about.body2)}</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-beige py-20 sm:py-24">
        <div className="container-x">
          <Reveal className="text-center">
            <h2 className="display text-4xl text-forest sm:text-5xl">{t(dict.about.valuesTitle)}</h2>
            <div className="gold-rule mx-auto mt-5" aria-hidden />
          </Reveal>
          <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
            {dict.about.values.map((v, i) => (
              <StaggerItem key={i} className="text-center">
                <span aria-hidden className="display text-5xl text-gold/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-forest">
                  {t(v.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{t(v.body)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
