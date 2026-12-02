import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/gallery-page-content";
import { getGallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Food Gallery",
  description:
    "A glimpse of Sri Chakra Caterers' spreads — banana leaf sadyas, wedding buffets, live counters and festive menus.",
};

export const revalidate = 300;

export default async function GalleryPage() {
  const images = await getGallery();
  return <GalleryPageContent images={images} />;
}
