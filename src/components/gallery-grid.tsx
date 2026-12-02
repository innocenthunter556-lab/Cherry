"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { dict } from "@/lib/i18n";
import type { GalleryImage } from "@/lib/types";
import { pick } from "@/lib/types";
import { useLang, useT } from "./providers";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

const KINDS = ["all", "food", "wedding", "corporate", "birthday", "traditional", "outdoor"] as const;

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const { lang } = useLang();
  const t = useT();
  const [kind, setKind] = useState<(typeof KINDS)[number]>("all");
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  const filtered = kind === "all" ? images : images.filter((i) => i.kind === kind);

  return (
    <div className="container-x py-14">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
        {KINDS.map((k) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            className={cn(
              "shrink-0 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all",
              kind === k
                ? "border-gold bg-forest text-ivory"
                : "border-forest/20 text-forest/80 hover:border-gold/60",
            )}
          >
            {k === "all" ? t(dict.menuPage.all) : k.charAt(0).toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-ink/50">{t(dict.menuPage.empty)}</p>
      ) : (
        <div className="mt-10 columns-2 gap-3 sm:columns-3 lg:columns-4 [&>*]:mb-3">
          {filtered.map((img) => (
            <Reveal key={img.id} y={16} className="break-inside-avoid">
              <button
                onClick={() => setSelected(img)}
                className="group relative block w-full overflow-hidden text-left"
              >
                <Image
                  src={img.image_url}
                  alt={pick(img.alt_text, lang) || pick(img.title, lang)}
                  width={800}
                  height={1000}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/85 to-transparent p-3 text-xs text-ivory/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {pick(img.title, lang)}
                  {img.is_representative && (
                    <span className="block text-[0.6rem] uppercase tracking-wider text-ivory/60">
                      {t(dict.common.representative)}
                    </span>
                  )}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-forest-deep/95 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.figure
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selected.image_url}
                alt={pick(selected.alt_text, lang) || pick(selected.title, lang)}
                width={1200}
                height={900}
                className="max-h-[75vh] w-auto object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-ivory/80">
                {pick(selected.title, lang)}
                {selected.is_representative && (
                  <span className="block text-xs uppercase tracking-wider text-ivory/50">
                    {t(dict.common.representative)}
                  </span>
                )}
              </figcaption>
            </motion.figure>
            <button
              onClick={() => setSelected(null)}
              className="absolute right-6 top-6 grid size-11 place-items-center border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-forest"
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
