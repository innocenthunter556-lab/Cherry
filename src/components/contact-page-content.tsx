"use client";

import { dict } from "@/lib/i18n";
import { SITE, telLink, whatsappLink } from "@/lib/site";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { ContactForm } from "./contact-form";
import { Reveal } from "./reveal";

export function ContactPageContent() {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t(dict.contact.eyebrow)}
        title={t(dict.contact.title)}
        sub={t(dict.contact.sub)}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="eyebrow">{t(dict.contact.addressLabel)}</p>
                <address className="mt-3 not-italic leading-relaxed text-ink/75">
                  {SITE.address.street},<br />
                  {SITE.address.city}, {SITE.address.region}, India
                </address>
              </div>
              <div>
                <p className="eyebrow">{t(dict.contact.phoneLabel)}</p>
                <p className="mt-3">
                  <a href={telLink()} className="display text-3xl text-forest transition-colors hover:text-gold">
                    {SITE.phone}
                  </a>
                </p>
              </div>
              <div>
                <p className="eyebrow">{t(dict.contact.hoursLabel)}</p>
                <p className="mt-3 text-ink/75">{t(dict.contact.hoursValue)}</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappLink("Hello Sri Chakra Caterers! I would like to enquire about catering.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  {t(dict.common.whatsapp)}
                </a>
                <a href={telLink()} className="btn btn-outline !border-forest/30 !text-forest">
                  {t(dict.common.callUs)}
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
