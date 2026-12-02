import { Suspense } from "react";
import type { Metadata } from "next";
import { MenuPageContent } from "@/components/menu-page-content";
import { getMenu } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the full Sri Chakra Caterers menu — breakfast, starters, main course, rice varieties, breads, sweets, beverages, live counters and more.",
};

export const revalidate = 300;

export default async function MenuPage() {
  const { categories, items } = await getMenu();
  return (
    <Suspense>
      <MenuPageContent categories={categories} items={items} />
    </Suspense>
  );
}
