"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { dict } from "@/lib/i18n";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { pick } from "@/lib/types";
import { formatINR } from "@/lib/site";
import { useLang, useT } from "./providers";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function MenuBrowser({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const { lang } = useLang();
  const t = useT();
  const params = useSearchParams();
  const initial = params.get("category") ?? "all";
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (active !== "all" && item.category_id !== categories.find((c) => c.slug === active)?.id) {
        return false;
      }
      if (!q) return true;
      const hay = [item.name.en, item.name.te, item.name.hi, ...(item.tags ?? [])]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, active, query, categories]);

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of filtered) {
      const key = item.category_id ?? "uncategorised";
      map.set(key, [...(map.get(key) ?? []), item]);
    }
    return map;
  }, [filtered]);

  const visibleCategories =
    active === "all" ? categories : categories.filter((c) => c.slug === active);

  return (
    <div>
      {/* filter bar */}
      <div className="sticky top-20 z-30 border-b border-gold/20 bg-ivory/90 py-4 backdrop-blur">
        <div className="container-x flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            <FilterChip
              active={active === "all"}
              onClick={() => setActive("all")}
              label={t(dict.menuPage.all)}
            />
            {categories.map((c) => (
              <FilterChip
                key={c.id}
                active={active === c.slug}
                onClick={() => setActive(c.slug)}
                label={pick(c.name, lang)}
              />
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(dict.menuPage.searchPlaceholder)}
            className="field !w-full max-w-xs !py-2.5"
            aria-label={t(dict.menuPage.searchPlaceholder)}
          />
        </div>
      </div>

      <div className="container-x py-14">
        {visibleCategories.map((cat) => {
          const list = grouped.get(cat.id) ?? [];
          if (list.length === 0) return null;
          return (
            <section key={cat.id} className="mb-16 last:mb-0" aria-labelledby={`cat-${cat.slug}`}>
              <Reveal>
                <h2
                  id={`cat-${cat.slug}`}
                  className="display flex items-baseline gap-4 text-3xl text-forest sm:text-4xl"
                >
                  {pick(cat.name, lang)}
                  <span className="gold-rule hidden flex-1 sm:block" aria-hidden />
                </h2>
                {pick(cat.description, lang) && (
                  <p className="mt-2 max-w-2xl text-sm text-ink/60">{pick(cat.description, lang)}</p>
                )}
              </Reveal>
              <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
                {list.map((item) => (
                  <Reveal key={item.id} y={14}>
                    <article className="group flex items-start justify-between gap-4 border-b border-dashed border-gold/30 pb-5">
                      <div className="flex min-w-0 items-start gap-4">
                        {item.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image_url}
                            alt={pick(item.image_alt, lang) || pick(item.name, lang)}
                            loading="lazy"
                            className="mt-1 size-16 shrink-0 rounded-xl border border-gold/25 object-cover shadow-sm transition-transform duration-300 group-hover:scale-[1.04] sm:size-20"
                          />
                        ) : null}
                        <div className="min-w-0">
                          <h3 className="font-[family-name:var(--font-display)] text-xl text-ink transition-colors group-hover:text-forest">
                            {pick(item.name, lang)}
                            {item.dietary === "veg" ? (
                              <DietMark veg />
                            ) : item.dietary === "non_veg" ? (
                              <DietMark />
                            ) : null}
                          </h3>
                          {pick(item.description, lang) && (
                            <p className="mt-1 text-sm text-ink/60">{pick(item.description, lang)}</p>
                          )}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        {item.price_confirmed && item.price !== null ? (
                          <p className="font-semibold text-earth">{formatINR(item.price)}</p>
                        ) : (
                          <p className="text-xs uppercase tracking-wider text-ink/45">
                            {t(dict.common.priceOnRequest)}
                          </p>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-20 text-center text-ink/50">{t(dict.menuPage.empty)}</p>
        )}
        <p className="mt-12 border-t border-gold/20 pt-6 text-center text-xs uppercase tracking-[0.18em] text-ink/45">
          {t(dict.menuPage.priceNote)}
        </p>
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "shrink-0 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300",
        active
          ? "border-gold bg-forest text-ivory"
          : "border-forest/20 text-forest/80 hover:border-gold/60 hover:text-forest",
      )}
    >
      {label}
    </button>
  );
}

export function DietMark({ veg = false }: { veg?: boolean }) {
  return (
    <span
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "ml-2 inline-grid size-4 place-items-center border align-middle",
        veg ? "border-leaf" : "border-earth",
      )}
    >
      <span className={cn("size-1.5 rounded-full", veg ? "bg-leaf" : "bg-earth")} />
    </span>
  );
}
