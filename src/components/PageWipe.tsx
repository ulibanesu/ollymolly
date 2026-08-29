import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ease } from "../lib/fx";

export function PageWipe() {
  const { pathname } = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className="pointer-events-none fixed inset-0 z-[96] flex items-center justify-center overflow-hidden bg-ink"
        initial={{ clipPath: "inset(0 0 0 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        exit={{ clipPath: "inset(0 0 0 0)" }}
        transition={{ duration: 0.85, ease }}
      >
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "linear-gradient(115deg, transparent 30%, rgba(110,200,255,0.35) 50%, transparent 70%)",
          }}
          initial={{ x: "-40%" }}
          animate={{ x: "40%" }}
          transition={{ duration: 0.85, ease }}
        />
        <motion.img
          src="/images/brand/logo-water.png"
          alt="Olly Molly"
          className="relative h-20 w-auto max-w-[55vw] sm:h-28"
          initial={{ scale: 0.86, opacity: 0, filter: "blur(8px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
