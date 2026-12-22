import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/animations/TiltCard";
import { getCategory } from "@/lib/content";
import { formatMonth } from "@/lib/format";
import type { Catalog } from "@/types/content";
import { Book } from "./Book";

/** The one catalogue card used everywhere on the site. */
export function CatalogCard({ catalog, badge }: { catalog: Catalog; badge?: string }) {
  const { title, slug, tint, coverImage, pdfUrl, categorySlugs, publishedAt } = catalog;
  return (
    <article className="group/card relative flex h-full flex-col">
      <div className="relative rounded-card transition-[filter] duration-500" style={{ background: `linear-gradient(170deg, color-mix(in oklab, ${tint} 55%, white), ${tint})` }}>
        {badge && <span className="absolute top-4 left-4 z-10 rounded-lg bg-brand-strong px-2.5 py-1 text-sm font-semibold text-white">{badge}</span>}
        <TiltCard className="grid place-items-center px-[21%] pt-[17%] pb-[15%] *:w-full">
          <Book cover={coverImage} title={title} />
        </TiltCard>
      </div>
      <div className="flex grow flex-col pt-5">
        <h3 className="text-xl leading-snug tracking-[-0.02em]">
          <Link href={`/katalozi/${slug}`} className="after:absolute after:inset-0 after:z-10 after:rounded-card">
            {title}
          </Link>
        </h3>
        <p className="mt-1.5 mb-4 text-[0.95rem] leading-snug text-muted">
          {getCategory(categorySlugs[0])?.name}
          {publishedAt && <span className="block">{formatMonth(publishedAt)}</span>}
        </p>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener"
          aria-label={`Преземи PDF: ${title}`}
          className="relative z-20 mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-white px-4 text-[0.95rem] font-semibold ring-[1.5px] ring-ink/15 transition-colors duration-300 ring-inset group-hover/card:bg-brand-strong group-hover/card:text-white group-hover/card:ring-brand-strong hover:!bg-ink hover:!ring-ink"
        >
          Преземи PDF
          <ArrowDown aria-hidden className="size-4 transition-transform duration-300 group-hover/card:translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}
