"use client";

import { useRef, type CSSProperties } from "react";
import { ObjectImage } from "@/components/ui/ObjectImage";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Layer = {
  name: string;
  /** Position and width in % of the square scene. */
  x: number;
  y: number;
  w: number;
  /** 0 = far away, 1 = closest. Drives parallax speed. */
  depth: number;
  /** Direction (px) in which the object leaves when the visitor scrolls. */
  exit: [number, number, number];
  z: number;
};

// Objects below z 2 stand behind the red ring, the rest in front of it.
const ring = { x: 7, y: 7, w: 86 };
const layers: Layer[] = [
  { name: "paper", x: 9, y: 4, w: 27, depth: 0.2, exit: [-90, -150, -16], z: 1 },
  { name: "chair", x: 62, y: 5, w: 32, depth: 0.28, exit: [150, -120, 10], z: 1 },
  { name: "notebook", x: 4, y: 23, w: 34, depth: 0.45, exit: [-150, -70, -14], z: 1 },
  { name: "backpack", x: 31, y: 17, w: 41, depth: 0.5, exit: [0, -90, -5], z: 3 },
  { name: "pencils", x: 2, y: 54, w: 40, depth: 0.75, exit: [-190, 70, -26], z: 5 },
  { name: "calculator", x: 54, y: 57, w: 37, depth: 0.68, exit: [170, 80, 18], z: 5 },
  { name: "eraser", x: 37, y: 84, w: 21, depth: 0.9, exit: [-40, 130, -30], z: 6 },
  { name: "marker", x: 80, y: 47, w: 20, depth: 0.95, exit: [220, -40, 34], z: 6 },
  { name: "pen", x: -1, y: 40, w: 17, depth: 0.95, exit: [-220, -30, -40], z: 6 },
  { name: "clip-red", x: 91, y: 27, w: 7, depth: 1, exit: [200, -120, 50], z: 6 },
  { name: "plane", x: 35, y: -2, w: 33, depth: 1, exit: [420, -330, 12], z: 6 },
];

const at = (l: { x: number; y: number; w: number }, z: number): CSSProperties => ({ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, zIndex: z });

/**
 * Layered hero composition. Every object has three nested boxes so the motions never fight:
 * scroll and pointer (GSAP), entrance (CSS), idle floating (CSS).
 * Without JavaScript or with reduced motion it is a complete static picture.
 */
export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const trigger = { trigger: root.current, start: "top top+=84", end: "bottom top", scrub: 0.7 };
        gsap.utils.toArray<HTMLElement>("[data-layer]").forEach((el) => {
          const [x, y, r] = layers[Number(el.dataset.layer)].exit;
          gsap.to(el, { x, y, rotation: r, ease: "none", scrollTrigger: trigger });
        });
        gsap.to("[data-ring]", { scale: 1.12, rotation: 26, y: 50, ease: "none", scrollTrigger: trigger });
      });

      mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
        const movers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => {
          const depth = Number(el.dataset.depth);
          const o = { duration: 1.1, ease: "power3.out" };
          return { depth, x: gsap.quickTo(el, "x", o), y: gsap.quickTo(el, "y", o), r: gsap.quickTo(el, "rotation", o) };
        });
        const move = (e: PointerEvent) => {
          const px = e.clientX / window.innerWidth - 0.5;
          const py = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(-px * 64 * m.depth);
            m.y(-py * 46 * m.depth);
            m.r(px * 7 * m.depth);
          });
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="relative mx-auto aspect-square w-full max-w-[700px] min-[1000px]:max-w-[min(700px,calc(100svh-110px))]">
      <div className="absolute inset-[7%] rounded-full bg-[#ffe38a]" />
      <div className="absolute right-[1%] bottom-[5%] size-[33%] rounded-full bg-[#cfe2ff]" />
      <div data-ring className="absolute" style={at(ring, 2)}>
        <div data-depth={0.22}>
          <svg viewBox="0 0 100 100" className="scene-ring block w-full overflow-visible text-brand">
            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="6.5" />
          </svg>
        </div>
      </div>
      {layers.map((l, i) => (
        <div key={l.name} data-layer={i} className="absolute will-change-transform" style={at(l, l.z)}>
          <div data-depth={l.depth}>
            <div
              className="scene-in"
              style={{ "--from-x": `${(50 - l.x - l.w / 2) * 4}px`, "--from-y": `${(50 - l.y - l.w / 2) * 4}px`, "--delay": `${0.15 + i * 0.055}s` } as CSSProperties}
            >
              <div
                className="scene-float"
                style={{ "--bob": `${4 + l.depth * 7}px`, "--sway": `${1 + l.depth * 2}deg`, "--duration": `${4.6 + ((i * 7) % 5) * 0.7}s`, "--phase": `${-i * 1.3}s` } as CSSProperties}
              >
                <ObjectImage name={l.name} sizes={`(min-width: 1024px) ${Math.round(l.w * 7)}px, ${l.w}vw`} eager />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
