"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { dict } from "@/lib/i18n";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { pick } from "@/lib/types";
import { useLang, useT } from "./providers";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function CustomMenuBuilder({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const { lang } = useLang();
  const t = useT();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (name: string) =>
    setSelected((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));

  const query = useMemo(() => {
    const params = new URLSearchParams({ custom: "1" });
    return `/book?${params.toString()}`;
  }, []);

  return (
    <div className="container-x py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-12">
          {categories.map((cat) => {
            const list = items.filter((i) => i.category_id === cat.id);
            if (list.length === 0) return null;
            return (
              <Reveal key={cat.id}>
                <h2 className="display text-3xl text-forest">{pick(cat.name, lang)}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {list.map((item) => {
                    const name = pick(item.name, "en");
                    const active = selected.includes(name);
                    return (
                      <button
                        key={item.id}
                        onClick={() => toggle(name)}
                        aria-pressed={active}
                        className={cn(
                          "border px-4 py-2 text-sm transition-all duration-300",
                          active
                            ? "border-gold bg-forest text-ivory"
                            : "border-forest/20 text-ink/75 hover:border-gold/60",
                        )}
                      >
                        {pick(item.name, lang)}
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            );
          })}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-gold/30 bg-beige p-6">
            <p className="eyebrow !text-forest">{t(dict.customMenuPage.selected)}</p>
            <p className="display mt-2 text-4xl text-forest">{selected.length}</p>
            {selected.length > 0 && (
              <ul className="mt-4 max-h-48 space-y-1 overflow-y-auto text-sm text-ink/75">
                {selected.map((s) => (
                  <li key={s} className="flex items-center justify-between gap-2">
                    <span>{s}</span>
                    <button
                      onClick={() => toggle(s)}
                      aria-label={`Remove ${s}`}
                      className="text-earth hover:text-forest"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 space-y-2">
              <Link
                href={query}
                className={cn(
                  "btn btn-gold w-full",
                  selected.length === 0 && "pointer-events-none opacity-40",
                )}
              >
                {t(dict.customMenuPage.proceed)}
              </Link>
              {selected.length > 0 && (
                <button onClick={() => setSelected([])} className="btn btn-outline w-full !border-forest/30 !text-forest">
                  {t(dict.customMenuPage.clear)}
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
