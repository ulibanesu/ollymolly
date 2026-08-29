import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Soft spotlight that follows the pointer (desktop only). */
export function CursorGlow() {
  const [on, setOn] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setOn(fine.matches);
    sync();
    fine.addEventListener("change", sync);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      fine.removeEventListener("change", sync);
      window.removeEventListener("pointermove", move);
    };
  }, [x, y]);

  if (!on) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, rgba(110,200,255,0.22) 0%, rgba(232,184,154,0.1) 35%, transparent 70%)",
        mixBlendMode: "screen",
      }}
    />
  );
}
