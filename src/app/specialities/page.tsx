import type { Metadata } from "next";
import { SpecialitiesContent } from "@/components/specialities-content";

export const metadata: Metadata = {
  title: "Specialities",
  description:
    "What makes Sri Chakra Caterers different — banana leaf sadya, live counters, festival menus and fully custom menus.",
};

export default function SpecialitiesPage() {
  return <SpecialitiesContent />;
}
