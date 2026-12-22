"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Drifts its content vertically by `distance` px (and optionally turns it) while the section passes by. */
export function Parallax({ children, className, distance = 60, rotate = 0 }: { children: ReactNode; className?: string; distance?: number; rotate?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { y: distance, rotation: -rotate },
        { y: -distance, rotation: rotate, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 } },
      );
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
