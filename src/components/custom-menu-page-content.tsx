"use client";

import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { CustomMenuBuilder } from "./custom-menu-builder";
import type { MenuCategory, MenuItem } from "@/lib/types";

export function CustomMenuPageContent({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t(dict.customMenuPage.eyebrow)}
        title={t(dict.customMenuPage.title)}
        sub={t(dict.customMenuPage.sub)}
      />
      <CustomMenuBuilder categories={categories} items={items} />
    </>
  );
}
