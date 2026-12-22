"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { ObjectImage } from "@/components/ui/ObjectImage";
import { company } from "@/data/company";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Closing call to action. The paper plane crosses the band while it scrolls into view. */
export function ContactBand() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-plane]", { xPercent: -210, yPercent: 95, rotation: 16, ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "center 55%", scrub: 0.9 } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="container-page pb-[clamp(72px,9.5vw,120px)]">
      <div className="relative overflow-hidden rounded-card bg-brand-strong px-6 pt-12 pb-56 text-white sm:px-10 md:py-20 lg:px-16 lg:py-24">
        <div aria-hidden className="absolute -right-[12%] -bottom-[70%] aspect-square w-[60%] rounded-full bg-brand max-md:-right-1/4 max-md:-bottom-1/4 max-md:w-full" />
        <div className="relative z-10 md:max-w-[56%]">
          <h2 className="text-title">Ви треба понуда за вашата фирма?</h2>
          <p className="mt-5 max-w-lg text-lg text-white/90">Пишете ни што ви треба или јавете се на {company.phone}.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/kontakt?tip=ponuda" variant="light">ПОБАРАЈ ПОНУДА</Button>
            <Button href={company.phoneHref} variant="dark">Јавете се</Button>
          </div>
        </div>
        <div data-plane aria-hidden className="absolute right-[7%] bottom-8 w-[52%] max-w-[220px] md:bottom-[24%] md:w-[27%] md:max-w-[340px]">
          <ObjectImage name="plane" sizes="340px" />
        </div>
      </div>
    </section>
  );
}
