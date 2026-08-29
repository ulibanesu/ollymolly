import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";

function heroLogoHeight(vh: number, mobile: boolean) {
  if (mobile) return Math.min(160, Math.max(110, vh * 0.2));
  return Math.min(260, Math.max(140, vh * 0.28));
}

function headerLogoHeight(vh: number, mobile: boolean) {
  if (mobile) return Math.min(56, Math.max(48, vh * 0.068));
  return Math.min(110, Math.max(72, vh * 0.11));
}

export function StickyHomeLogo() {
  const { scrollY } = useScroll();
  const vh = useMotionValue(
    typeof window !== "undefined" ? window.innerHeight : 800,
  );
  const isMobile = useMotionValue(
    typeof window !== "undefined" && window.innerWidth < 1024 ? 1 : 0,
  );
  const safeTop = useMotionValue(0);

  useEffect(() => {
    const sync = () => {
      vh.set(window.innerHeight);
      isMobile.set(window.innerWidth < 1024 ? 1 : 0);
      const probe = document.createElement("div");
      probe.style.cssText =
        "position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top)";
      document.body.appendChild(probe);
      safeTop.set(Number.parseFloat(getComputedStyle(probe).paddingTop) || 0);
      probe.remove();
    };
    sync();
    window.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("resize", sync);
    };
  }, [vh, isMobile, safeTop]);

  const progress = useTransform([scrollY, vh], ([y, height]) => {
    const range = Math.max(1, (height as number) * 0.5);
    return Math.min(1, Math.max(0, (y as number) / range));
  });

  const top = useTransform(
    [progress, vh, isMobile, safeTop],
    ([p, height, m, safe]) => {
      const h = height as number;
      const t = p as number;
      const mob = (m as number) === 1;
      // Leave clear room for the hamburger / notch on phones
      const end = (safe as number) + (mob ? 8 : 40);
      const start = h / 2 - heroLogoHeight(h, mob) / 2;
      return start + (end - start) * t;
    },
  );

  const height = useTransform([progress, vh, isMobile], ([p, h, m]) => {
    const mob = (m as number) === 1;
    const hero = heroLogoHeight(h as number, mob);
    const header = headerLogoHeight(h as number, mob);
    return hero + (header - hero) * (p as number);
  });

  return (
    <motion.div
      className="sticky-home-logo pointer-events-none fixed inset-x-0 z-40 flex justify-center px-12 sm:px-16 lg:px-0"
      style={{ top }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15 }}
    >
      <Link
        to="/"
        className="pointer-events-auto block max-w-[min(72vw,420px)]"
        aria-label="Olly Molly home"
      >
        <motion.div
          style={{ height }}
          className="flex items-center justify-center"
        >
          <Logo className="h-full w-auto max-w-full drop-shadow-[0_8px_32px_rgba(0,0,0,0.45)]" />
        </motion.div>
      </Link>
    </motion.div>
  );
}
