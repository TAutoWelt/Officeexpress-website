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
  { name: "flat-notebook", desktop: [0, 0, 213], mobile: [0, 0, 155], mess: [90, 70, -24] },
  { name: "flat-pencil", desktop: [240, 0, 35], mobile: [173, 0, 26], mess: [-160, 40, 68] },
  { name: "flat-pen", desktop: [302, 0, 35], mobile: [215, 0, 25], mess: [190, -50, -52] },
  { name: "flat-marker", desktop: [364, 0, 86], mobile: [262, 0, 63], mess: [-90, 90, 38] },
  { name: "flat-sticky", desktop: [477, 0, 167], mobile: [220, 264, 120], mess: [150, 60, 28] },
  { name: "flat-eraser", desktop: [477, 179, 90], mobile: [220, 404, 60], mess: [-190, -60, -70] },
  { name: "flat-clip", desktop: [587, 179, 57], mobile: [301, 404, 39], mess: [70, 50, 110] },
  { name: "flat-scissors", desktop: [664, 0, 201], mobile: [0, 264, 146], mess: [-120, 30, 62] },
  { name: "flat-ruler", desktop: [892, 0, 52], mobile: [163, 264, 38], mess: [60, 40, -74] },
  { name: "flat-calculator", desktop: [971, 0, 231], mess: [-110, 60, 21] },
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
