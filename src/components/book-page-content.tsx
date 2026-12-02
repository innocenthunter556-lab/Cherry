"use client";

import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { BookingForm } from "./booking-form";
import type { MenuCategory, MenuItem, Package } from "@/lib/types";

export function BookPageContent({
  packages,
  categories,
  items,
}: {
  packages: Package[];
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t(dict.nav.book)}
        title={t(dict.booking.title)}
        sub={t(dict.booking.sub)}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <BookingForm packages={packages} categories={categories} items={items} />
        </div>
      </section>
    </>
  );
}
