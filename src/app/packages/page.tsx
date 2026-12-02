import type { Metadata } from "next";
import { PackagesPageContent } from "@/components/packages-page-content";
import { getPackages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Catering packages — Silver Feast, Gold Celebration, Platinum Experience, Royal Wedding Experience. Fully customisable, priced on enquiry.",
};

export const revalidate = 300;

export default async function PackagesPage() {
  const packages = await getPackages();
  return <PackagesPageContent packages={packages} />;
}
