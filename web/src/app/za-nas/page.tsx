import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { OfficeCorner } from "@/components/home/AboutPreview";
import { ContactBand } from "@/components/home/ContactBand";
import { PageIntro } from "@/components/ui/PageIntro";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "За нас" };

// DRAFT: only facts visible on the current site and logo are used. Office Express should review and extend this text.
const blocks = [
  { title: "Што нудиме", text: "Канцелариски материјали, училишен прибор, канцелариска опрема и мебел, креативни материјали и подароци." },
  { title: "За кого работиме", text: "За фирми, канцеларии, институции и организации на кои им треба сигурен избор на едно место." },
  { title: "Каде сме", text: `${company.street}, ${company.city}.` },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="За нас" text="Office Express е дел од EUROCOM групацијата, со седиште во Кочани." accent="#cdebd4" objects={["chair", "lamp", "stapler"]} />
      <section className="section-space container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-title">Повеќе од канцелариски материјали.</h2>
          <p className="mt-6 w-fit rounded-lg bg-[#ffe38a] px-3 py-1.5 text-sm font-medium">Работен текст, за проверка од Office Express</p>
          <dl className="mt-8 grid gap-7">
            {blocks.map((b) => (
              <div key={b.title}>
                <dt className="font-display text-xl font-bold">{b.title}</dt>
                <dd className="mt-1.5 max-w-[34rem] text-lg text-muted">{b.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal><OfficeCorner /></Reveal>
      </section>
      <ContactBand />
    </>
  );
}
