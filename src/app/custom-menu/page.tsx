import type { Metadata } from "next";
import { CustomMenuPageContent } from "@/components/custom-menu-page-content";
import { getMenu } from "@/lib/data";

export const metadata: Metadata = {
  title: "Custom Menu",
  description:
    "Design your own feast — pick dishes from the Sri Chakra Caterers catalogue and get a tailored quotation.",
};

export const revalidate = 300;

export default async function CustomMenuPage() {
  const { categories, items } = await getMenu();
  return <CustomMenuPageContent categories={categories} items={items} />;
}
