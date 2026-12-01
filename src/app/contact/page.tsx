import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact-page-content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sri Chakra Caterers — Nandihills, Kothapet, Hyderabad. Call, WhatsApp or send a message; we respond within one working day.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
