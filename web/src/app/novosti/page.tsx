import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { Book } from "@/components/catalogs/Book";
import { PageIntro } from "@/components/ui/PageIntro";
import { getCatalog, getNews } from "@/lib/content";
import { formatMonth } from "@/lib/format";

export const metadata: Metadata = { title: "Новости" };

export default function NewsPage() {
  const items = getNews();
  return (
    <>
      <PageIntro title="Новости" text="Нови каталози, брендови и идеи за работниот простор." accent="#dfd2ff" objects={["plane", "pushpin", "sticky"]} />
      <Reveal stagger className="container-page grid gap-x-6 gap-y-12 pt-12 pb-[clamp(72px,9.5vw,136px)] md:grid-cols-6 lg:pt-16">
        {items.map((n, i) => {
          const catalog = getCatalog(n.catalogSlug)!;
          const lead = i < 2;
          return (
            <article key={n.id} className={`group/card relative ${lead ? "md:col-span-3" : "md:col-span-2"}`}>
              <div className={`grid place-items-center overflow-hidden rounded-card ${lead ? "aspect-[16/11]" : "aspect-[4/3]"}`} style={{ background: catalog.tint }}>
                <TiltCard className={`${lead ? "w-[34%]" : "w-[38%]"} translate-y-[14%]`}><Book cover={catalog.coverImage} title={catalog.title} /></TiltCard>
              </div>
              <p className="mt-5 text-[0.95rem] text-muted">{n.category}, {formatMonth(n.publishedAt)}</p>
              <h2 className={`mt-2 leading-snug ${lead ? "text-[clamp(1.5rem,2.4vw,2.1rem)]" : "text-xl"}`}>
                <Link href={`/katalozi/${n.catalogSlug}`} className="after:absolute after:inset-0">{n.title}</Link>
              </h2>
              <p className="mt-2.5 text-muted">{n.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-2 font-semibold">
                Кон каталогот <ArrowRight aria-hidden className="size-4.5 transition-transform duration-300 group-hover/card:translate-x-1.5" />
              </span>
            </article>
          );
        })}
      </Reveal>
    </>
  );
}
