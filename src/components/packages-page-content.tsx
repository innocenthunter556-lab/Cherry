"use client";

import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { PackagesGrid, PackagesNote } from "./packages-grid";
import type { Package } from "@/lib/types";

export function PackagesPageContent({ packages }: { packages: Package[] }) {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t(dict.packagesPage.eyebrow)}
        title={t(dict.packagesPage.title)}
        sub={t(dict.packagesPage.sub)}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <PackagesGrid packages={packages} />
          <PackagesNote />
        </div>
      </section>
    </>
  );
}
