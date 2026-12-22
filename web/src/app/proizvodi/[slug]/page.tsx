import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogRow } from "@/components/catalogs/CatalogRow";
import { CategoryScene } from "@/components/home/CategoryCard";
import { ContactBand } from "@/components/home/ContactBand";
import { Button } from "@/components/ui/Button";
import { getCatalogsByCategory, getCategories, getCategory } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getCategories().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return { title: category?.name, description: category?.description };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  return (
    <>
      <section className="container-page pt-4">
        <div className="group/card grid items-center gap-8 overflow-hidden rounded-card px-6 py-12 sm:px-10 md:grid-cols-[1.3fr_1fr] lg:px-16" style={{ background: category.accent }}>
          <div>
            <h1 className="animate-rise text-[clamp(2.3rem,5.4vw,4.6rem)]">{category.name}</h1>
            <p className="animate-rise mt-5 max-w-lg text-lg text-ink/80">{category.description}</p>
            <div className="mt-8"><Button href="/kontakt?tip=ponuda" variant="dark">Побарај понуда</Button></div>
          </div>
          <div className="animate-rise mx-auto w-full max-w-[400px]"><CategoryScene category={category} /></div>
        </div>
      </section>
      <CatalogRow title="Каталози во оваа категорија" catalogs={getCatalogsByCategory(category.slug)} />
      <ContactBand />
    </>
  );
}
