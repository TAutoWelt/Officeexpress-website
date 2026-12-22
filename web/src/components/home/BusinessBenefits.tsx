import { OrganisedDesk } from "@/components/animations/OrganisedDesk";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";

const benefits = [
  { title: "Широк асортиман на производи", text: "Канцелариски материјали, училишен прибор, мебел и подароци од едно место." },
  { title: "Решенија за секојдневно работење", text: "Сè што на канцеларијата ѝ треба од ден во ден, прегледно подредено во каталози." },
  { title: "Канцелариски мебел и опремување", text: "Од една столица до опремување на цел деловен простор." },
  { title: "Професионална поддршка и деловна соработка", text: "Кажете ни што ви треба и побарајте понуда за вашата фирма или институција." },
];

export function BusinessBenefits() {
  return (
    <section className="section-space overflow-x-clip bg-[#bcd8ff]">
      <div className="container-page">
        <Reveal>
          <h2 className="text-title max-w-[17ch]">Вашиот партнер за подобро организирана канцеларија.</h2>
        </Reveal>
        <div className="py-14 lg:py-20">
          <OrganisedDesk />
        </div>
        <Reveal stagger className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title}>
              <h3 className="text-xl leading-snug tracking-[-0.02em]">{b.title}</h3>
              <p className="mt-2.5 text-ink/80">{b.text}</p>
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-12 flex">
          <Button href="/kontakt?tip=sorabotka" variant="dark">КОНТАКТИРАЈТЕ НÈ ЗА ДЕЛОВНА СОРАБОТКА</Button>
        </Reveal>
      </div>
    </section>
  );
}
