import type { Metadata } from "next";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ContactBand } from "@/components/home/ContactBand";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = { title: "Производи" };

export default function ProductsPage() {
  return (
    <>
      <PageIntro title="Производи" text="Изберете категорија и погледнете ги каталозите во неа." accent="#cfe2ff" objects={["binder", "scissors", "calculator"]} />
      <CategoryGrid heading={false} />
      <ContactBand />
    </>
  );
}
