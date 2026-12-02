import { Suspense } from "react";
import type { Metadata } from "next";
import { BookPageContent } from "@/components/book-page-content";
import { getMenu, getPackages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book Catering",
  description:
    "Book Sri Chakra Caterers for your event — 8 quick steps. Our team reviews every enquiry and confirms personally.",
};

export const revalidate = 300;

export default async function BookPage() {
  const [packages, { categories, items }] = await Promise.all([
    getPackages(),
    getMenu(),
  ]);
  return (
    <Suspense>
      <BookPageContent packages={packages} categories={categories} items={items} />
    </Suspense>
  );
}
