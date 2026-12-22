import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalogs/CatalogExplorer";
import { PageIntro } from "@/components/ui/PageIntro";
import { getBrands, getCatalogs, getCategories } from "@/lib/content";

export const metadata: Metadata = { title: "Каталози", description: "Сите каталози на Office Express, достапни за преземање во PDF." };

export default function CatalogsPage() {
  return (
    <>
      <PageIntro title="Каталози" text="Пронајдете го каталогот што ви треба и преземете го во PDF." objects={["notebook", "pencils", "sticky"]} />
      <Suspense fallback={<div className="min-h-screen" />}>
        <CatalogExplorer catalogs={getCatalogs()} categories={getCategories()} brands={getBrands()} />
      </Suspense>
    </>
  );
}
