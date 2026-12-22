"use client";

import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { Brand, Catalog, Category } from "@/types/content";
import { searchable } from "@/lib/format";
import { CatalogCard } from "./CatalogCard";

type Props = { catalogs: Catalog[]; categories: Category[]; brands: Brand[] };

const grid = "grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4";

export function CatalogExplorer({ catalogs, categories, brands }: Props) {
  const params = useSearchParams();
  const [filter, setFilter] = useState(params.get("kategorija") ?? (params.get("brend") ? "brend" : "site"));
  const [query, setQuery] = useState(brands.find((b) => b.slug === params.get("brend"))?.name ?? "");

  const filters = [
    { id: "site", label: "Сите" },
    ...categories.filter((c) => catalogs.some((k) => k.categorySlugs.includes(c.slug))).map((c) => ({ id: c.slug, label: c.name })),
    { id: "brend", label: "Бренд каталози" },
  ];

  const found = useMemo(() => {
    const q = searchable(query.trim());
    return catalogs.filter((c) => {
      const inFilter = filter === "site" || (filter === "brend" ? Boolean(c.brandSlug) : c.categorySlugs.includes(filter));
      const names = categories.filter((k) => c.categorySlugs.includes(k.slug)).map((k) => k.name);
      return inFilter && (!q || searchable([c.title, c.description, ...names].join(" ")).includes(q));
    });
  }, [catalogs, categories, filter, query]);

  const current = found.filter((c) => c.status === "current");
  const archived = found.filter((c) => c.status === "archived");

  const list = (items: Catalog[]) => (
    <ul className={grid}>
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((c) => (
          <motion.li key={c.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}>
            <CatalogCard catalog={c} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );

  return (
    <section className="container-page pt-8 pb-[clamp(72px,9.5vw,136px)]">
      <div className="mb-10 flex flex-col gap-5">
        <div className="relative max-w-xl">
          <Search aria-hidden className="absolute top-1/2 left-4.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Пребарај каталози"
            placeholder="Пребарај каталог"
            className="h-14 w-full rounded-xl bg-surface pr-12 pl-13 text-lg ring-[1.5px] ring-ink/15 ring-inset placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-lg hover:bg-ink/5">
              <span className="sr-only">Исчисти пребарување</span>
              <X aria-hidden className="size-5" />
            </button>
          )}
        </div>
        <div role="group" aria-label="Филтрирај по категорија" className="-mx-5 flex gap-1 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className="relative min-h-11 shrink-0 rounded-xl px-3 text-[0.9rem] whitespace-nowrap font-medium transition-colors hover:bg-ink/5 aria-pressed:text-white">
              {filter === f.id && <motion.span layoutId="filter" className="absolute inset-0 rounded-xl bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="sr-only">Пронајдени каталози: {found.length}</p>
      {found.length === 0 && (
        <div className="rounded-card bg-surface px-6 py-16 text-center ring-1 ring-line">
          <p className="font-display text-2xl font-bold">Нема каталог што одговара.</p>
          <button type="button" onClick={() => { setQuery(""); setFilter("site"); }} className="mt-4 min-h-11 font-semibold text-brand-strong underline underline-offset-4">Прикажи ги сите каталози</button>
        </div>
      )}
      {current.length > 0 && <h2 className="sr-only">Актуелни каталози</h2>}
      {current.length > 0 && list(current)}
      {archived.length > 0 && (
        <div className="mt-20">
          <h2 className="mb-8 text-3xl sm:text-4xl">Архива</h2>
          {list(archived)}
        </div>
      )}
    </section>
  );
}
