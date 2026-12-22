import type { Metadata } from "next";
import { BrandGrid } from "@/components/home/BrandShowcase";
import { ContactBand } from "@/components/home/ContactBand";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Брендови" };

export default function BrandsPage() {
  return (
    <>
      <PageIntro title="Брендови" text="Изберете бренд и погледнете ги неговите каталози." accent="#ffcfd8" objects={["marker", "brush-red", "felt-pens"]} />
      <div className="container-page py-12 lg:pt-16 lg:pb-28"><BrandGrid /></div>
      <ContactBand />
    </>
  );
}
