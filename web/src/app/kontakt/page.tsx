import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ui/ContactForm";
import { PageIntro } from "@/components/ui/PageIntro";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "Контакт" };

export default function ContactPage() {
  const rows = [
    { label: "Телефон", value: company.phone, href: company.phoneHref },
    { label: "Е-пошта", value: company.email, href: `mailto:${company.email}` },
    { label: "Адреса", value: `${company.street}, ${company.city}`, href: company.mapsUrl },
  ];
  return (
    <>
      <PageIntro title="Контакт" text="Прашајте, побарајте понуда или договорете деловна соработка." accent="#ffd3b3" objects={["plane", "notebook-blue", "pen"]} />
      <section className="container-page grid gap-10 pt-12 pb-[clamp(72px,9.5vw,136px)] lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:pt-16">
        <dl className="grid content-start gap-8">
          {rows.map((r) => (
            <div key={r.label}>
              <dt className="text-muted">{r.label}</dt>
              <dd className="mt-1 font-display text-xl font-bold tracking-tight [overflow-wrap:anywhere] sm:text-2xl">
                <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="underline decoration-ink/20 decoration-2 underline-offset-6 transition-colors hover:text-brand-strong hover:decoration-brand">{r.value}</a>
              </dd>
            </div>
          ))}
        </dl>
        <Suspense fallback={<div className="min-h-[640px]" />}><ContactForm /></Suspense>
      </section>
    </>
  );
}
