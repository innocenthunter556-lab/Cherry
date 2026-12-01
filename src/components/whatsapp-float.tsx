"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { useT } from "./providers";
import { dict } from "@/lib/i18n";

/** Floating WhatsApp button — click-to-chat with the business number. */
export function WhatsAppFloat() {
  const t = useT();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink("Hello Sri Chakra Caterers! I would like to enquire about catering for my event.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(dict.common.whatsapp)}
      className={`fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-leaf text-ivory shadow-[0_12px_32px_rgba(52,69,46,0.45)] transition-all duration-500 hover:bg-forest ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.2L2 22l4.9-1.55A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.95 1.35-.5.05-1.12.07-1.8-.11a13.6 13.6 0 0 1-1.64-.6c-2.88-1.25-4.76-4.16-4.9-4.35-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.57-.36.76-.36h.55c.18 0 .42-.06.65.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.19-.14.3-.29.47-.14.16-.3.36-.43.49-.14.14-.3.3-.13.58.17.29.75 1.2 1.6 1.95 1.1.98 2.03 1.28 2.32 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.09 1.66.78 1.95.92.29.14.48.22.55.34.07.12.07.68-.17 1.35Z" />
      </svg>
    </a>
  );
}
