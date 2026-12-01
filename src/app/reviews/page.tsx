import type { Metadata } from "next";
import { ReviewsPageContent } from "@/components/reviews-page-content";
import { getTestimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Genuine reviews from Sri Chakra Caterers customers — published only with their approval.",
};

export const revalidate = 300;

export default async function ReviewsPage() {
  const testimonials = await getTestimonials();
  return <ReviewsPageContent testimonials={testimonials} />;
}
