"use client";

import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { PageHero } from "./page-hero";
import { GalleryGrid } from "./gallery-grid";
import type { GalleryImage } from "@/lib/types";

export function GalleryPageContent({ images }: { images: GalleryImage[] }) {
  const t = useT();
  return (
    <>
      <PageHero eyebrow={t(dict.home.galleryEyebrow)} title={t(dict.home.galleryTitle)} />
      <GalleryGrid images={images} />
    </>
  );
}
