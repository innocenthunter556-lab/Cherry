"use client";

import Link from "next/link";
import { dict, navLinks, serviceLinks } from "@/lib/i18n";
import { SITE, telLink, whatsappLink } from "@/lib/site";
import { useT } from "./providers";

export function Footer() {
  const t = useT();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-leaf/20 blur-3xl"
      />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="display text-3xl text-gold-light">Sri Chakra Caterers</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
            {t(dict.footer.tagline)}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={whatsappLink("Hello Sri Chakra Caterers! I would like to enquire about catering.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline !border-ivory/30 !px-4 !py-2"
            >
              {t(dict.common.whatsapp)}
            </a>
          </div>
        </div>
        <div>
          <p className="eyebrow">{t(dict.footer.explore)}</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ivory/75 transition-colors hover:text-gold-light">
                  {t(dict.nav[l.key])}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/custom-menu" className="text-ivory/75 transition-colors hover:text-gold-light">
                {t(dict.nav.customMenu)}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">{t(dict.footer.servicesHeading)}</p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {serviceLinks.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-ivory/75 transition-colors hover:text-gold-light">
                  {t(dict.services[s.key].title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">{t(dict.footer.contactHeading)}</p>
          <address className="mt-5 space-y-3 text-sm not-italic text-ivory/75">
            <p>
              {SITE.address.street},<br />
              {SITE.address.city}, {SITE.address.region}
            </p>
            <p>
              <a href={telLink()} className="transition-colors hover:text-gold-light">
                {SITE.phone}
              </a>
            </p>
            <p className="text-ivory/50">{t(dict.contact.hoursValue)}</p>
          </address>
        </div>
      </div>
      <div className="hairline-t" />
      <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/50 sm:flex-row">
        <p>
          © {year} {SITE.name}. {t(dict.footer.rights)}
        </p>
        <p>{t(dict.footer.crafted)}</p>
      </div>
    </footer>
  );
}
