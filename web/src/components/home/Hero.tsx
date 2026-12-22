import { HeroScene } from "@/components/animations/HeroScene";
import { Button } from "@/components/ui/Button";

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="overflow-x-clip">
      <div className="container-page grid items-center gap-x-6 gap-y-4 pt-8 pb-10 min-[1000px]:min-h-[min(calc(94svh-84px),800px)] min-[1000px]:grid-cols-[1.02fr_1fr] min-[1000px]:py-6">
        <div className="relative z-10">
          <h1 className="text-[clamp(2.55rem,5.3vw,4.9rem)] leading-[1.02]">
            <span className="animate-rise block">Сè за вашата канцеларија.</span>
            <span className="animate-rise block text-brand-strong" style={delay(0.1)}>На едно место.</span>
          </h1>
          <p className="animate-rise mt-6 max-w-[33rem] text-lg text-muted lg:text-xl lg:leading-relaxed" style={delay(0.2)}>
            Комплетно решение за канцелариско работење, училишни потреби и професионално опремување на вашиот деловен простор.
          </p>
          <div className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(0.3)}>
            <Button href="/katalozi">ИСТРАЖИ КАТАЛОЗИ</Button>
            <Button href="/kontakt?tip=ponuda" variant="outline">ПОБАРАЈ ПОНУДА</Button>
          </div>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}
