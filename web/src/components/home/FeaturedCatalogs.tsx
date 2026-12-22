import { Reveal } from "@/components/animations/Reveal";
import { CatalogCard } from "@/components/catalogs/CatalogCard";
import { Button } from "@/components/ui/Button";
import { getFeaturedCatalogs } from "@/lib/content";

export function FeaturedCatalogs() {
  return (
    <section className="section-space container-page">
      <Reveal className="mb-10 max-w-3xl lg:mb-14">
        <h2 className="text-title">Откријте што е ново.</h2>
        <p className="mt-4 text-lg text-muted">Најнови каталози, производи и понуди од Office Express.</p>
      </Reveal>
      <Reveal stagger className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {getFeaturedCatalogs().slice(0, 4).map((c, i) => (
          <CatalogCard key={c.id} catalog={c} badge={i === 0 ? "Ново" : undefined} />
        ))}
      </Reveal>
      <Reveal className="mt-12 flex lg:mt-16">
        <Button href="/katalozi" variant="dark">ПОГЛЕДНЕТЕ ГИ СИТЕ КАТАЛОЗИ</Button>
      </Reveal>
    </section>
  );
}
