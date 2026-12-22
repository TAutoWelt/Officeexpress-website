import Link from "next/link";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { Book } from "@/components/catalogs/Book";
import { Button } from "@/components/ui/Button";
import { ObjectImage } from "@/components/ui/ObjectImage";
import { getCatalog } from "@/lib/content";

function SmallCampaign({ slug, background, text }: { slug: string; background: string; text: string }) {
  const c = getCatalog(slug)!;
  return (
    <Link href={`/katalozi/${slug}`} className="group/card relative grid min-h-[260px] grid-cols-[1.15fr_1fr] items-center gap-4 overflow-hidden rounded-card p-6 sm:p-8" style={{ background }}>
      <div>
        <h3 className="text-[clamp(1.5rem,2.1vw,2rem)]">{text}</h3>
        <p className="mt-3 text-ink/80">{c.title}</p>
      </div>
      <Parallax distance={18} className="mx-auto w-[min(100%,170px)]">
        <TiltCard><Book cover={c.coverImage} title={c.title} sizes="170px" /></TiltCard>
      </Parallax>
    </Link>
  );
}

export function Promotions() {
  const lead = getCatalog("promo-2027")!;
  return (
    <section className="section-space container-page">
      <Reveal className="mb-10 max-w-3xl lg:mb-14">
        <h2 className="text-title">Добри идеи. Уште подобри понуди.</h2>
      </Reveal>
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Reveal className="lg:col-span-8">
          <div className="group/card relative grid h-full overflow-hidden rounded-card bg-[#5fbdb6] sm:grid-cols-[1.1fr_1fr]">
            <div className="relative z-10 flex flex-col items-start p-6 pb-0 sm:justify-center sm:p-10 lg:p-12">
              <h3 className="text-[clamp(2.2rem,4.2vw,3.75rem)]">ПРОМО Каталог 2027</h3>
              <p className="mt-4 max-w-sm text-lg">Промотивни производи и корпоративни подароци за вашите клиенти, партнери и вработени.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={lead.pdfUrl} variant="dark" icon="download">Преземи PDF</Button>
                <Button href={`/katalozi/${lead.slug}`} variant="light">Повеќе</Button>
              </div>
            </div>
            <div className="relative grid place-items-center px-8 py-12 sm:py-14">
              <div aria-hidden className="absolute top-1/2 left-1/2 aspect-square w-[118%] -translate-1/2 rounded-full bg-[#8ed6cf]" />
              <Parallax distance={26} className="relative w-[min(66%,280px)] sm:w-[min(80%,300px)]">
                <TiltCard><Book cover={lead.coverImage} title={lead.title} sizes="300px" /></TiltCard>
              </Parallax>
              <Parallax distance={90} rotate={10} className="absolute right-[4%] bottom-[10%] w-[34%] max-w-40"><ObjectImage name="gift" /></Parallax>
              <Parallax distance={60} rotate={-14} className="absolute top-[12%] left-[4%] w-[20%] max-w-24"><ObjectImage name="pen" /></Parallax>
            </div>
          </div>
        </Reveal>
        <Reveal stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-5">
          <SmallCampaign slug="school-collection-2025" background="#ffd15c" text="Подготвени за училиште" />
          <SmallCampaign slug="gift-2024" background="#ffb3a7" text="Подарете со стил" />
        </Reveal>
      </div>
    </section>
  );
}
