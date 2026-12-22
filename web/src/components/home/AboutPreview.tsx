import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { ObjectImage } from "@/components/ui/ObjectImage";

/** Illustrated office corner. Decorative on purpose: it does not pretend to be a photo of the company. */
export function OfficeCorner() {
  return (
    <div aria-hidden className="relative aspect-[5/4] overflow-hidden rounded-card bg-[#cdebd4]">
      <div className="absolute inset-x-0 bottom-0 h-[26%] bg-[#a9d9b5]" />
      <div className="absolute top-[12%] left-[9%] h-[34%] w-[30%] rounded-xl bg-white/70" />
      <Parallax distance={16} className="absolute bottom-[8%] left-[38%] w-[37%]"><ObjectImage name="chair" sizes="260px" /></Parallax>
      <Parallax distance={30} className="absolute bottom-[14%] left-[7%] w-[27%]"><ObjectImage name="lamp" sizes="200px" /></Parallax>
      <Parallax distance={24} className="absolute right-[5%] bottom-[11%] w-[27%]"><ObjectImage name="binders" sizes="180px" /></Parallax>
      <Parallax distance={70} rotate={8} className="absolute top-[9%] right-[8%] w-[25%]"><ObjectImage name="plane" sizes="180px" /></Parallax>
    </div>
  );
}

export function AboutPreview() {
  return (
    <section className="container-page grid items-center gap-10 pb-[clamp(72px,9.5vw,136px)] lg:grid-cols-2 lg:gap-16">
      <Reveal><OfficeCorner /></Reveal>
      <Reveal>
        <h2 className="text-title">Повеќе од канцелариски материјали.</h2>
        <p className="mt-6 max-w-[34rem] text-lg text-muted">
          Office Express од Кочани нуди канцелариски материјали, училишен прибор, мебел и подароци за фирми, институции и организации. Дел сме од EUROCOM групацијата.
        </p>
        <div className="mt-8"><Button href="/za-nas" variant="outline">Повеќе за нас</Button></div>
      </Reveal>
    </section>
  );
}
