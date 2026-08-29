import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ease } from "../lib/fx";

export function Loader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(100, Math.floor(((now - start) / 1600) * 100));
      setN(p);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t = window.setTimeout(() => setShow(false), 2100);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.div
            className="absolute inset-0 bg-sunset/20"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{ transformOrigin: "left" }}
            transition={{ duration: 1.6, ease }}
          />
          <motion.div
            className="relative"
            initial={{ y: 40, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease }}
          >
            <img
              src="/images/brand/logo-water.png"
              alt="Olly Molly"
              className="h-[28vw] max-h-56 w-auto sm:h-56"
            />
          </motion.div>
          <motion.p
            className="relative mt-8 text-[11px] uppercase tracking-[0.42em] text-peach"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Make Great Music Again
          </motion.p>
          <p className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-4 font-display text-4xl tabular-nums text-paper/40 sm:bottom-8 sm:right-8 sm:text-5xl">
            {String(n).padStart(3, "0")}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
