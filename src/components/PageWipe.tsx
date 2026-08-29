import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ease } from "../lib/fx";

export function PageWipe() {
  const { pathname } = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className="pointer-events-none fixed inset-0 z-[96] flex items-center justify-center bg-ink"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        exit={{ y: "0%" }}
        transition={{ duration: 0.7, ease }}
      >
        <img
          src="/images/brand/logo-water.png"
          alt="Olly Molly"
          className="h-20 w-auto max-w-[55vw] sm:h-28"
        />
      </motion.div>
    </AnimatePresence>
  );
}
