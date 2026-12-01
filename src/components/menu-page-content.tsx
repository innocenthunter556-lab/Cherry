"use client";

import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { MenuBrowser } from "./menu-browser";
import type { MenuCategory, MenuItem } from "@/lib/types";

export function MenuPageContent({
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
        eyebrow={t(dict.menuPage.eyebrow)}
        title={t(dict.menuPage.title)}
        sub={t(dict.menuPage.sub)}
      />
      <MenuBrowser categories={categories} items={items} />
    </>
  );
}
