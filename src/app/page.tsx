import { Intro } from "@/components/intro";
import { Hero } from "@/components/hero";
import {
  BookingCta,
  CategoriesSection,
  GallerySection,
  PackagesSection,
  PromiseSection,
  ServicesSection,
  StorySection,
  TestimonialsSection,
} from "@/components/home-sections";
import { getGallery, getMenu, getPackages, getTestimonials } from "@/lib/data";

export const revalidate = 300; // ISR: refresh public content every 5 minutes

export default async function HomePage() {
  const [{ categories }, packages, gallery, testimonials] = await Promise.all([
    getMenu(),
    getPackages(),
    getGallery(),
    getTestimonials(),
  ]);

  return (
    <>
      <Intro />
      <Hero />
      <StorySection />
      <CategoriesSection categories={categories} />
      <ServicesSection />
      <PromiseSection />
      <PackagesSection packages={packages} />
      <GallerySection images={gallery} />
      <TestimonialsSection testimonials={testimonials} />
      <BookingCta />
    </>
  );
}
