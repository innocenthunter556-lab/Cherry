"use client";

import Image from "next/image";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { Reveal, Stagger, StaggerItem } from "./reveal";

interface ServicePageProps {
  serviceKey: keyof typeof dict.services;
  image: string;
  features: Array<{ title: Record<string, string>; body: Record<string, string> }>;
}

export function ServicePageLayout({ serviceKey, image, features }: ServicePageProps) {
  const t = useT();
  const service = dict.services[serviceKey];
  return (
    <>
      <PageHero eyebrow={t(dict.nav.services)} title={t(service.title)} sub={t(service.body)} />
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={image}
                alt={t(service.title)}
                fill
                sizes="(min-width:1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-ink/50">
              {t(dict.common.representative)}
            </p>
          </Reveal>
          <Stagger className="space-y-8">
            {features.map((f, i) => (
              <StaggerItem key={i}>
                <div className="flex gap-5">
                  <span aria-hidden className="display shrink-0 text-3xl text-gold/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl text-forest">
                      {t(f.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65">{t(f.body)}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="bg-forest py-16 text-center text-ivory">
        <Reveal>
          <h2 className="display mx-auto max-w-xl text-3xl sm:text-4xl">
            {t(dict.home.bookingTitle)}
          </h2>
          <Link href="/book" className="btn btn-gold mt-8">
            {t(dict.common.planEvent)}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
