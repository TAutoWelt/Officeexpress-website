import { Reveal } from "@/components/animations/Reveal";
import type { Catalog } from "@/types/content";
import { CatalogCard } from "./CatalogCard";

export function CatalogRow({ title, catalogs }: { title: string; catalogs: Catalog[] }) {
  if (!catalogs.length) return null;
  return (
    <section className="section-space container-page">
      <h2 className="mb-10 text-[clamp(1.8rem,3.4vw,2.9rem)]">{title}</h2>
      <Reveal stagger className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {catalogs.map((c) => <CatalogCard key={c.id} catalog={c} />)}
      </Reveal>
    </section>
  );
}
