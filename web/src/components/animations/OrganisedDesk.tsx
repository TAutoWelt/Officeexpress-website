"use client";

import { useRef, type CSSProperties } from "react";
import { ObjectImage } from "@/components/ui/ObjectImage";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Item = {
  name: string;
  /** x, y, width on a 1202 x 330 board. */
  desktop: [number, number, number];
  /** x, y, width on a 340 x 505 board; omitted items are hidden on phones. */
  mobile?: [number, number, number];
  /** Starting offset (% of own size is too uneven, so px) and turn of the untidy state. */
  mess: [number, number, number];
};

const items: Item[] = [
  { name: "flat-notebook", desktop: [0, 0, 228], mobile: [0, 0, 155], mess: [90, 70, -24] },
  { name: "flat-pencil", desktop: [255, 0, 14], mobile: [180, 0, 9], mess: [-160, 40, 68] },
  { name: "flat-pen", desktop: [296, 0, 26], mobile: [209, 0, 18], mess: [190, -50, -52] },
  { name: "flat-brush", desktop: [349, 0, 34], mobile: [242, 0, 23], mess: [120, 80, 74] },
  { name: "flat-marker", desktop: [410, 0, 88], mobile: [280, 0, 60], mess: [-90, 90, 38] },
  { name: "flat-sticky", desktop: [525, 0, 160], mobile: [210, 264, 130], mess: [150, 60, 28] },
  { name: "flat-eraser", desktop: [545, 180, 39], mobile: [229, 404, 26], mess: [-190, -60, -70] },
  { name: "flat-clip", desktop: [622, 180, 43], mobile: [292, 404, 29], mess: [70, 50, 110] },
  { name: "flat-scissors", desktop: [712, 0, 122], mobile: [18, 264, 89], mess: [-120, 30, 62] },
  { name: "flat-ruler", desktop: [861, 0, 34], mobile: [146, 264, 25], mess: [60, 40, -74] },
  { name: "flat-calculator", desktop: [924, 0, 278], mess: [-110, 60, 21] },
];

const pct = ([x, y, w]: [number, number, number], bw: number, bh: number) => [`${(x / bw) * 100}%`, `${(y / bh) * 100}%`, `${(w / bw) * 100}%`];

/** A messy desk that sorts itself into neat rows as the visitor scrolls. The tidy state is the default. */
export function OrganisedDesk() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const k = Math.min(1, root.current!.clientWidth / 1100);
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 92%", end: "center 52%", scrub: 0.8 } });
        gsap.utils.toArray<HTMLElement>("[data-item]").forEach((el, i) => {
          const [x, y, rotation] = items[Number(el.dataset.item)].mess;
          tl.from(el, { x: x * k, y: y * k, rotation, ease: "power2.inOut", duration: 1 }, i * 0.05);
        });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} aria-hidden className="desk relative w-full">
      {items.map((it, i) => {
        const [x, y, w] = pct(it.desktop, 1202, 330);
        const [mx, my, mw] = it.mobile ? pct(it.mobile, 340, 505) : ["0", "0", "0"];
        return (
          <div key={it.name} data-item={i} className={`absolute will-change-transform ${it.mobile ? "" : "max-md:hidden"}`} style={{ "--x": x, "--y": y, "--w": w, "--mx": mx, "--my": my, "--mw": mw } as CSSProperties}>
            <ObjectImage name={it.name} sizes="(min-width: 768px) 240px, 45vw" className="drop-shadow-[0_10px_8px_rgb(16_40_80/0.28)]" />
          </div>
        );
      })}
    </div>
  );
}
