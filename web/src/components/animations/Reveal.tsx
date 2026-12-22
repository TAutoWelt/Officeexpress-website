"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode; className?: string; /** Animate the direct children one after another. */ stagger?: boolean; y?: number };

/** Moves content into place as it enters the viewport. Without JavaScript the content is simply visible. */
export function Reveal({ children, className, stagger = false, y = 36 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      gsap.matchMedia().add(MOTION_OK, () => {
        // Anything already on screen stays as it is, so nothing blinks after hydration.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.from(stagger ? Array.from(el.children) : el, {
          y,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
