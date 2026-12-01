"use client";

import { dict } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { pick, type Testimonial } from "@/lib/types";
import { useLang, useT } from "./providers";
import { PageHero } from "./page-hero";
import { Reveal, Stagger, StaggerItem } from "./reveal";

export function ReviewsPageContent({ testimonials }: { testimonials: Testimonial[] }) {
  const t = useT();
  const { lang } = useLang();

  return (
    <>
      <PageHero
        eyebrow={t(dict.reviewsPage.eyebrow)}
        title={t(dict.reviewsPage.title)}
        sub={t(dict.reviewsPage.sub)}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          {testimonials.length === 0 ? (
            <Reveal className="mx-auto max-w-xl border border-gold/25 bg-beige p-10 text-center">
              <p className="display text-2xl text-forest">{t(dict.reviewsPage.noneYet)}</p>
              {SITE.googleBusinessUrl && (
                <a
                  href={SITE.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-forest mt-6"
                >
                  {t(dict.reviewsPage.googleCta)}
                </a>
              )}
            </Reveal>
          ) : (
            <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((r) => (
                <StaggerItem key={r.id}>
                  <blockquote className="flex h-full flex-col border border-gold/25 bg-ivory p-7">
                    {r.rating && (
                      <div className="flex gap-1 text-gold" aria-label={`${r.rating} out of 5 stars`}>
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <span key={i} aria-hidden>★</span>
                        ))}
                      </div>
                    )}
                    <p className="mt-4 flex-1 font-[family-name:var(--font-display)] text-xl italic leading-relaxed text-ink/85">
                      “{pick(r.quote, lang)}”
                    </p>
                    <footer className="mt-5 text-sm font-semibold text-forest">
                      — {r.name}
                      {r.location && (
                        <span className="font-normal text-ink/50"> · {r.location}</span>
                      )}
                      {r.event_type && (
                        <span className="mt-1 block text-xs uppercase tracking-wider text-gold">
                          {r.event_type}
                        </span>
                      )}
                    </footer>
                  </blockquote>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>
    </>
  );
}
