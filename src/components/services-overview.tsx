"use client";

import Link from "next/link";
import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { Reveal, Stagger, StaggerItem } from "./reveal";

const SERVICES = [
  { key: "wedding" as const, href: "/wedding-catering", num: "01" },
  { key: "corporate" as const, href: "/corporate-catering", num: "02" },
  { key: "birthday" as const, href: "/birthday-catering", num: "03" },
  { key: "traditional" as const, href: "/traditional-functions", num: "04" },
  { key: "outdoor" as const, href: "/outdoor-catering", num: "05" },
];

export function ServicesOverview() {
  const t = useT();
  return (
    <>
      <PageHero eyebrow={t(dict.nav.services)} title={t(dict.home.servicesTitle)} />
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <Stagger className="divide-y divide-gold/20 border-y border-gold/20">
            {SERVICES.map((s) => (
              <StaggerItem key={s.key}>
                <Link
                  href={s.href}
                  className="group grid items-center gap-4 py-8 transition-colors hover:bg-beige/60 sm:grid-cols-[80px_1fr_auto] sm:gap-8"
                >
                  <span aria-hidden className="display text-4xl text-gold/50 transition-colors group-hover:text-gold">
                    {s.num}
                  </span>
                  <span>
                    <span className="display block text-3xl text-forest transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">
                      {t(dict.services[s.key].title)}
                    </span>
                    <span className="mt-2 block max-w-2xl text-sm text-ink/60">
                      {t(dict.services[s.key].body)}
                    </span>
                  </span>
                  <span aria-hidden className="hidden text-2xl text-gold transition-transform duration-500 group-hover:translate-x-2 sm:block">
                    →
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-14 text-center">
            <Link href="/book" className="btn btn-gold">
              {t(dict.common.planEvent)}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
