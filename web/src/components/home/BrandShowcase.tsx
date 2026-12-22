import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Book } from "@/components/catalogs/Book";
import { asset } from "@/lib/asset";
import { getBrands, getCatalogsByBrand } from "@/lib/content";

export function BrandGrid() {
  return (
    <Reveal stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
      {getBrands().map((b) => {
        const catalog = getCatalogsByBrand(b.slug)[0];
        return (
          <Link key={b.id} href={`/katalozi?brend=${b.slug}`} className="group/card relative block aspect-[4/5] overflow-hidden rounded-card bg-surface p-5 ring-1 ring-line sm:p-7">
            <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-(--ease-out) group-hover/card:scale-y-100" style={{ background: b.accent }} />
            <span className="relative block">
              {b.logo ? (
                <Image src={asset(b.logo)} alt={b.name} width={160} height={56} className="h-10 w-auto object-contain" />
              ) : (
                <span className="block font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-none font-extrabold tracking-[-0.04em]">{b.name}</span>
              )}
              <span className="mt-2.5 block text-[0.95rem] leading-snug text-ink/75">{b.description}</span>
            </span>
            {catalog && (
              <span aria-hidden className="absolute top-[64%] sm:top-[56%] left-1/2 block w-[56%] -translate-x-1/2 transition-[translate] duration-600 ease-(--ease-out) group-hover/card:-translate-y-[14%]">
                <span className="book-stage block -rotate-6"><span className="book-shadow" /><Book cover={catalog.coverImage} title={catalog.title} sizes="170px" /></span>
              </span>
            )}
          </Link>
        );
      })}
    </Reveal>
  );
}

export function BrandShowcase() {
  return (
    <section className="container-page pb-[clamp(72px,9.5vw,136px)]">
      <Reveal className="mb-10 lg:mb-14">
        <h2 className="text-title">Брендови што инспирираат.</h2>
      </Reveal>
      <BrandGrid />
    </section>
  );
}
