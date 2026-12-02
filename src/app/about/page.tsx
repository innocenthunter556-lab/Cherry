import type { Metadata } from "next";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Sri Chakra Caterers — a family-run catering house from Nandihills, Kothapet, Hyderabad, serving weddings, corporate events and traditional functions.",
};

export default function AboutPage() {
  return <AboutContent />;
}
