"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 170, damping: 20, mass: 0.6 };

type Props = {
  children: ReactNode;
  className?: string;
  /** Resting turn in degrees, so the page edges of the catalogue stay visible. */
  rest?: number;
};

/**
 * Tilts its content towards the mouse and settles back when it leaves.
 * Only reacts to a mouse, so touch scrolling is never affected.
 */
export function TiltCard({ children, className, rest = -24 }: Props) {
  const reduced = useReducedMotion();
  const rotateY = useSpring(rest, spring);
  const rotateX = useSpring(4, spring);
  const y = useSpring(0, spring);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reduced) return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width - 0.5;
    const py = (e.clientY - box.top) / box.height - 0.5;
    rotateY.set(rest * 0.75 + px * 16);
    rotateX.set(4 - py * 12);
    y.set(-12);
  };
  const leave = () => {
    rotateY.set(rest);
    rotateX.set(4);
    y.set(0);
  };

  return (
    <div className={className} onPointerMove={move} onPointerLeave={leave}>
      <div className="book-stage">
        <div aria-hidden className="book-shadow" />
        <motion.div style={{ rotateX, rotateY, y, transformStyle: "preserve-3d" }}>{children}</motion.div>
      </div>
    </div>
  );
}
