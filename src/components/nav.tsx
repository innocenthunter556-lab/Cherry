"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { dict, navLinks, serviceLinks } from "@/lib/i18n";
import { LANGUAGES, SITE, whatsappLink, type Lang } from "@/lib/site";
import { useLang, useT } from "./providers";
import { cn } from "@/lib/utils";

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Sri Chakra Caterers — home">
      <span
        aria-hidden
        className="grid size-10 place-items-center rounded-full border border-gold/50 text-gold transition-transform duration-500 group-hover:rotate-[20deg]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-5">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18M6.2 6.2l11.6 11.6M17.8 6.2 6.2 17.8" opacity="0.7" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="display block text-xl text-ivory">Sri Chakra</span>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">
            Caterers
          </span>
        </span>
      )}
    </Link>
  );
}

function LanguageSelector() {
  const { lang, setLang } = useLang();
  const t = useT();
  return (
    <label className="relative inline-flex items-center gap-1.5 text-ivory/80">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
      </svg>
      <span className="sr-only">{t(dict.common.language)}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="cursor-pointer appearance-none bg-transparent text-xs font-semibold uppercase tracking-wider outline-none"
        aria-label={t(dict.common.language)}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} className="bg-forest text-ivory">
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Nav() {
  const pathname = usePathname();
  const t = useT();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-forest-deep/95 shadow-[0_10px_40px_rgba(20,28,17,0.35)] backdrop-blur"
            : "bg-gradient-to-b from-forest-deep/80 to-transparent",
        )}
      >
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <Wordmark />
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {navLinks.slice(0, 6).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                  pathname === link.href ? "text-gold" : "text-ivory/80 hover:text-ivory",
                )}
              >
                {t(dict.nav[link.key])}
              </Link>
            ))}
            <div className="group relative">
              <button
                className="flex items-center gap-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:text-ivory"
                aria-haspopup="true"
              >
                {t(dict.nav.services)}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3" aria-hidden>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                <div className="border border-gold/25 bg-forest-deep p-3 shadow-2xl">
                  {serviceLinks.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="block px-3 py-2 text-sm text-ivory/85 transition-colors hover:bg-forest hover:text-gold-light"
                    >
                      {t(dict.services[s.key].title)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <Link href="/book" className="btn btn-gold hidden !px-5 !py-2.5 md:inline-flex">
              {t(dict.nav.book)}
            </Link>
            <button
              className="grid size-10 place-items-center text-ivory lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Menu"
            >
              <span className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-0.5 w-full bg-current transition-transform duration-300",
                    open && "translate-y-[5.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-0.5 w-full bg-current transition-transform duration-300",
                    open && "-translate-y-[5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-forest-deep lg:hidden"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex h-20 items-center justify-between">
              <Wordmark />
              <button
                className="grid size-10 place-items-center text-ivory"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-6">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="container-x flex flex-1 flex-col gap-1 overflow-y-auto pb-10 pt-6" aria-label="Mobile">
              {[...navLinks, { href: "/custom-menu", key: "customMenu" as const }, { href: "/book", key: "book" as const }].map(
                (link, i) => (
                  <motion.div
                    key={link.href}
                    initial={reduce ? undefined : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "display block py-2 text-3xl transition-colors",
                        pathname === link.href ? "text-gold" : "text-ivory hover:text-gold-light",
                      )}
                    >
                      {t(dict.nav[link.key])}
                    </Link>
                  </motion.div>
                ),
              )}
              <div className="mt-6 flex gap-3">
                <a href={whatsappLink("Hello Sri Chakra Caterers!")} className="btn btn-outline flex-1" target="_blank" rel="noopener noreferrer">
                  {t(dict.common.whatsapp)}
                </a>
                <Link href="/book" className="btn btn-gold flex-1">
                  {t(dict.nav.book)}
                </Link>
              </div>
              <p className="mt-8 text-xs uppercase tracking-[0.25em] text-ivory/50">
                {SITE.address.street}, {SITE.address.city}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
