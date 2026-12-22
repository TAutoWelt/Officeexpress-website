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

// The red ring is drawn in two halves so objects can pass through it.
const ring = { x: 8, y: 8, w: 84 };
const layers: Layer[] = [
  { name: "sphere-blue", x: 70, y: 2, w: 17, depth: 0.12, exit: [60, -120, 0], z: 1 },
  { name: "binder", x: 58, y: 13, w: 30, depth: 0.3, exit: [150, -160, 14], z: 1 },
  { name: "notebook-purple", x: 29, y: 24, w: 38, depth: 0.5, exit: [-30, -110, -10], z: 3 },
  { name: "calculator", x: 54, y: 45, w: 29, depth: 0.42, exit: [130, 40, 16], z: 3 },
  { name: "pencil", x: 15, y: 47, w: 32, depth: 0.8, exit: [-190, 60, -26], z: 5 },
  { name: "sticky", x: 71, y: 64, w: 25, depth: 0.72, exit: [180, 90, 22], z: 5 },
  { name: "marker", x: 2, y: 24, w: 18, depth: 0.66, exit: [-180, -60, -30], z: 5 },
  { name: "clip-red", x: 87, y: 38, w: 10, depth: 0.95, exit: [220, -80, 40], z: 6 },
  { name: "clip", x: 40, y: 85, w: 9, depth: 0.95, exit: [-60, 130, -50], z: 6 },
  { name: "plane", x: 10, y: -1, w: 37, depth: 1, exit: [420, -330, 12], z: 6 },
  { name: "sphere-yellow", x: 1, y: 76, w: 10, depth: 0.85, exit: [-120, 60, 0], z: 4 },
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

  const half = (side: "back" | "front", z: number) => (
    <div data-ring className="absolute" style={at(ring, z)}>
      <div data-depth={0.22}>
        <div className="scene-ring">
          <ObjectImage name={`ring-${side}`} sizes="(min-width: 1024px) 540px, 80vw" eager />
        </div>
      </div>
    </div>
  );

  return (
    <div ref={root} aria-hidden className="relative mx-auto aspect-square w-full max-w-[700px] min-[1000px]:max-w-[min(700px,calc(100svh-110px))]">
      <div className="absolute inset-[7%] rounded-full bg-[#ffe38a]" />
      <div className="absolute right-[1%] bottom-[5%] size-[33%] rounded-full bg-[#cfe2ff]" />
      {half("back", 2)}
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
      {half("front", 4)}
    </div>
  );
}
