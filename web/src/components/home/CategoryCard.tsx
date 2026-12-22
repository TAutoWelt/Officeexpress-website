import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ObjectImage } from "@/components/ui/ObjectImage";
import type { Category } from "@/types/content";

/** Decorative object group of a category, positioned in a square box. */
export function CategoryScene({ category }: { category: Category }) {
  return (
    <div aria-hidden className="relative aspect-square w-full">
      {category.objects.map((o) => (
        <div
          key={o.name}
          className="drift absolute"
          style={{ left: `${o.x}%`, top: `${o.y}%`, width: `${o.width}%`, "--r": `${o.rotate ?? 0}deg`, "--dx": `${o.drift?.[0] ?? 0}px`, "--dy": `${o.drift?.[1] ?? 0}px` } as React.CSSProperties}
        >
          <ObjectImage name={o.name} sizes="260px" />
        </div>
      ))}
    </div>
  );
}

export function CategoryCard({ category, wide = false }: { category: Category; wide?: boolean }) {
  return (
    <Link
      href={`/proizvodi/${category.slug}`}
      className={`group/card relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-card p-6 sm:p-8 lg:min-h-[420px] ${wide ? "lg:flex-row lg:items-end lg:justify-between lg:p-10" : ""}`}
      style={{ background: category.accent }}
    >
      <div className={`relative z-10 ${wide ? "lg:flex lg:h-full lg:max-w-[48%] lg:flex-col" : ""}`}>
        <h3 className="text-[clamp(1.6rem,2.5vw,2.25rem)]">{category.name}</h3>
        <p className="mt-3 max-w-[24rem] text-ink/80">{category.description}</p>
        <span className={`mt-4 inline-flex items-center gap-2 font-semibold ${wide ? "lg:mt-auto" : ""}`}>
          Погледни
          <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover/card:translate-x-1.5" />
        </span>
      </div>
      <div className={`mt-6 -mb-2 ml-auto w-[min(82%,300px)] ${wide ? "lg:mt-0 lg:w-[min(50%,390px)] lg:self-center" : ""}`}>
        <CategoryScene category={category} />
      </div>
    </Link>
  );
}
