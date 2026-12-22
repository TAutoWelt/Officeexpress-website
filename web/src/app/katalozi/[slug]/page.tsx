import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TiltCard } from "@/components/animations/TiltCard";
import { Book } from "@/components/catalogs/Book";
import { CatalogRow } from "@/components/catalogs/CatalogRow";
import { Button } from "@/components/ui/Button";
import { getCatalog, getCatalogs, getCategory, getRelatedCatalogs } from "@/lib/content";
import { formatMonth } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getCatalogs().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const catalog = getCatalog((await params).slug);
  return { title: catalog?.title, description: catalog?.description };
}

export default async function CatalogPage({ params }: Props) {
  const catalog = getCatalog((await params).slug);
  if (!catalog) notFound();

  return (
    <>
      <section className="container-page pt-4">
        <div className="group/card relative grid overflow-hidden rounded-card md:grid-cols-2" style={{ background: `linear-gradient(165deg, color-mix(in oklab, ${catalog.tint} 45%, white), ${catalog.tint})` }}>
          <div className="animate-rise grid place-items-center px-8 py-12 md:py-20">
            <TiltCard className="w-[min(72%,360px)]"><Book cover={catalog.coverImage} title={catalog.title} sizes="380px" eager /></TiltCard>
          </div>
          <div className="flex flex-col items-start justify-center px-6 pb-12 sm:px-10 md:py-16 md:pl-4 lg:pr-16">
            <Link href="/katalozi" className="mb-6 inline-flex min-h-11 items-center gap-2 font-medium text-ink/80 hover:text-ink">
              <ArrowLeft aria-hidden className="size-5" /> Сите каталози
            </Link>
            <h1 className="text-[clamp(2.3rem,4.8vw,4.2rem)] [overflow-wrap:anywhere]">{catalog.title}</h1>
            {catalog.description && <p className="mt-5 max-w-md text-lg">{catalog.description}</p>}
            <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt className="text-ink/75">Категорија</dt>
              <dd className="font-semibold">{catalog.categorySlugs.map((s) => getCategory(s)?.name).join(", ")}</dd>
              {catalog.publishedAt && (
                <>
                  <dt className="text-ink/75">Објавен</dt>
                  <dd className="font-semibold">{formatMonth(catalog.publishedAt)}</dd>
                </>
              )}
              {catalog.status === "archived" && (
                <>
                  <dt className="text-ink/75">Статус</dt>
                  <dd className="font-semibold">Архива</dd>
                </>
              )}
            </dl>
            <div className="mt-9 flex flex-col gap-3 self-stretch sm:flex-row">
              <Button href={catalog.pdfUrl} icon="download">Преземи PDF</Button>
              <Button href="/kontakt?tip=ponuda" variant="light">Побарај понуда</Button>
            </div>
          </div>
        </div>
      </section>
      <CatalogRow title="Слични каталози" catalogs={getRelatedCatalogs(catalog)} />
    </>
  );
}
