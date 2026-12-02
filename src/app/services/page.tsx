import type { Metadata } from "next";
import { ServicesOverview } from "@/components/services-overview";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Wedding, corporate, birthday, traditional function and outdoor catering services in Hyderabad by Sri Chakra Caterers.",
};

export default function ServicesPage() {
  return <ServicesOverview />;
}
