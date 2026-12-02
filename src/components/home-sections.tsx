"use client";

import Image from "next/image";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import type { GalleryImage, MenuCategory, Package, Testimonial } from "@/lib/types";
import { pick } from "@/lib/types";
import { formatINR } from "@/lib/site";
import { useLang, useT } from "./providers";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { SectionHeading } from "./section-heading";

/* ------------------------------- Story ---------------------------------- */

export function StorySection() {
  const t = useT();
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/banana-leaf-meal.jpg"
              alt="Traditional South Indian meal served on a fresh banana leaf"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-5 -right-5 -z-10 h-full w-full border border-gold/40"
          />
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ink/50">
            {t(dict.common.representative)}
          </p>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">{t(dict.home.storyEyebrow)}</p>
            <h2 className="display mt-4 text-4xl text-forest sm:text-5xl">
              {t(dict.home.storyTitle)}
            </h2>
            <div className="gold-rule mt-5" aria-hidden />
          </Reveal>
          <Reveal delay={0.15} className="prose-editorial mt-6 text-ink/75">
            <p>{t(dict.home.storyBody1)}</p>
            <p>{t(dict.home.storyBody2)}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <Link href="/about" className="btn btn-forest mt-8">
              {t(dict.common.learnMore)}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Categories -------------------------------- */

export function CategoriesSection({ categories }: { categories: MenuCategory[] }) {
  const { lang } = useLang();
  const t = useT();
  return (
    <section className="bg-beige py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t(dict.home.categoriesEyebrow)}
          title={t(dict.home.categoriesTitle)}
        />
        <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.slice(0, 12).map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/menu?category=${cat.slug}`}
                className="group block border border-gold/25 bg-ivory p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_rgba(52,69,46,0.12)]"
              >
                <span aria-hidden className="mx-auto grid size-12 place-items-center rounded-full bg-leaf/10 text-leaf transition-colors duration-500 group-hover:bg-gold/15 group-hover:text-gold">
                  <LeafIcon />
                </span>
                <span className="mt-4 block font-[family-name:var(--font-display)] text-xl text-forest">
                  {pick(cat.name, lang)}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-6">
      <path d="M12 3c4 3.5 6 8 6 12.5S15 21 12 21s-6-2-6-5.5S8 6.5 12 3Z" />
      <path d="M12 3v18" />
    </svg>
  );
}

/* ------------------------------ Services --------------------------------- */

export function ServicesSection() {
  const t = useT();
  const { lang } = useLang();
  void lang;
  const services = [
    { href: "/wedding-catering", key: "wedding" as const },
    { href: "/corporate-catering", key: "corporate" as const },
    { href: "/birthday-catering", key: "birthday" as const },
    { href: "/traditional-functions", key: "traditional" as const },
    { href: "/outdoor-catering", key: "outdoor" as const },
  ];
  return (
    <section className="bg-forest py-24 text-ivory sm:py-28">
      <div className="container-x">
        <SectionHeading
          dark
          eyebrow={t(dict.home.servicesEyebrow)}
          title={t(dict.home.servicesTitle)}
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <StaggerItem key={s.href} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <Link
                href={s.href}
                className="group flex h-full flex-col border border-ivory/15 p-7 transition-all duration-500 hover:border-gold/50 hover:bg-forest-deep"
              >
                <span className="display text-2xl text-gold-light transition-colors group-hover:text-gold">
                  {t(dict.services[s.key].title)}
                </span>
                <span className="mt-3 flex-1 text-sm leading-relaxed text-ivory/65">
                  {t(dict.services[s.key].body)}
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {t(dict.common.learnMore)}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------- Promise --------------------------------- */

export function PromiseSection() {
  const t = useT();
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t(dict.home.promiseEyebrow)}
          title={t(dict.home.promiseTitle)}
        />
        <Stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.home.promiseItems.map((item, i) => (
            <StaggerItem key={i} className="text-center">
              <span aria-hidden className="display mx-auto block text-5xl text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-forest">
                {t(item.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{t(item.body)}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------- Packages -------------------------------- */

export function PackagesSection({ packages }: { packages: Package[] }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <section className="bg-beige py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t(dict.home.packagesEyebrow)}
          title={t(dict.home.packagesTitle)}
          sub={t(dict.home.packagesSub)}
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {packages.slice(0, 4).map((pkg) => (
            <StaggerItem key={pkg.id}>
              <div className="group flex h-full flex-col border border-gold/25 bg-ivory p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(52,69,46,0.14)]">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-forest">
                  {pick(pkg.name, lang)}
                </h3>
                <p className="mt-2 text-sm italic text-earth/80">{pick(pkg.tagline, lang)}</p>
                <p className="mt-4 text-3xl text-gold">
                  {pkg.price_confirmed && pkg.price_per_plate !== null ? (
                    <>
                      {formatINR(pkg.price_per_plate)}
                      <span className="ml-1 text-sm text-ink/50">{t(dict.common.perPlate)}</span>
                    </>
                  ) : (
                    <span className="text-lg">{t(dict.common.priceOnRequest)}</span>
                  )}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink/50">
                  {t(dict.common.minGuests)}: {pkg.min_guests}
                </p>
                <div className="mt-auto pt-6">
                  <Link
                    href={`/book?package=${pkg.slug}`}
                    className="btn btn-outline w-full !border-forest/30 !text-forest hover:!bg-forest hover:!text-ivory"
                  >
                    {t(dict.packagesPage.enquirePackage)}
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Link href="/packages" className="btn btn-forest">
            {t(dict.common.viewAll)}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- Gallery --------------------------------- */

export function GallerySection({ images }: { images: GalleryImage[] }) {
  const t = useT();
  const { lang } = useLang();
  if (images.length === 0) return null;
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t(dict.home.galleryEyebrow)}
          title={t(dict.home.galleryTitle)}
        />
        <Stagger className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.slice(0, 8).map((img) => (
            <StaggerItem key={img.id}>
              <figure className="group relative aspect-square overflow-hidden">
                <Image
                  src={img.image_url}
                  alt={pick(img.alt_text, lang) || pick(img.title, lang)}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/85 to-transparent p-3 text-xs text-ivory/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {pick(img.title, lang)}
                  {img.is_representative && (
                    <span className="block text-[0.6rem] uppercase tracking-wider text-ivory/60">
                      {t(dict.common.representative)}
                    </span>
                  )}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Link href="/gallery" className="btn btn-outline !border-forest/30 !text-forest hover:!bg-forest hover:!text-ivory">
            {t(dict.common.viewAll)}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <section className="bg-forest py-24 text-ivory sm:py-28">
      <div className="container-x">
        <SectionHeading
          dark
          eyebrow={t(dict.home.reviewsEyebrow)}
          title={t(dict.home.reviewsTitle)}
        />
        {testimonials.length === 0 ? (
          <Reveal className="mx-auto mt-12 max-w-xl text-center text-ivory/70">
            <p>{t(dict.reviewsPage.noneYet)}</p>
            <Link href="/reviews" className="btn btn-outline mt-6 !border-ivory/40 !text-ivory">
              {t(dict.nav.reviews)}
            </Link>
          </Reveal>
        ) : (
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((r) => (
              <StaggerItem key={r.id}>
                <blockquote className="flex h-full flex-col border border-ivory/15 bg-forest-deep/50 p-7">
                  {r.rating && (
                    <div className="flex gap-1 text-gold" aria-label={`${r.rating}/5`}>
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <span key={i} aria-hidden>★</span>
                      ))}
                    </div>
                  )}
                  <p className="mt-4 flex-1 font-[family-name:var(--font-display)] text-xl italic leading-relaxed text-ivory/90">
                    “{pick(r.quote, lang)}”
                  </p>
                  <footer className="mt-5 text-sm text-gold-light">
                    — {r.name}
                    {r.location && <span className="text-ivory/50"> · {r.location}</span>}
                  </footer>
                </blockquote>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}

/* ------------------------------ Booking CTA ------------------------------- */

export function BookingCta() {
  const t = useT();
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 20% 20%, rgba(184,149,82,0.12), transparent), radial-gradient(ellipse 50% 70% at 85% 80%, rgba(100,119,71,0.14), transparent)",
        }}
      />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow">{t(dict.home.bookingEyebrow)}</p>
          <h2 className="display mx-auto mt-4 max-w-2xl text-4xl text-forest sm:text-6xl">
            {t(dict.home.bookingTitle)}
          </h2>
          <div className="gold-rule mx-auto mt-6" aria-hidden />
          <p className="mx-auto mt-6 max-w-xl text-ink/70">{t(dict.home.bookingSub)}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn btn-gold">
              {t(dict.common.planEvent)}
            </Link>
            <Link href="/custom-menu" className="btn btn-outline !border-forest/30 !text-forest hover:!bg-forest hover:!text-ivory">
              {t(dict.nav.customMenu)}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
