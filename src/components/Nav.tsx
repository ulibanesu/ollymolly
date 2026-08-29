import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../data/content";
import { useCart } from "../lib/cart";
import { ease } from "../lib/fx";
import { useRadio } from "../lib/radio";
import { lockBodyScroll } from "../lib/scrollLock";
import { Logo } from "./Logo";
import { StickyHomeLogo } from "./StickyHomeLogo";

export function Nav() {
  const radio = useRadio();
  const cart = useCart();
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const home = location.pathname === "/";

  useEffect(() => {
    setMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menu);
    if (!menu) {
      // Ensure unlock if a previous lock got stuck
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      return () => document.body.classList.remove("menu-open");
    }
    const unlock = lockBodyScroll();
    return () => {
      document.body.classList.remove("menu-open");
      unlock();
    };
  }, [menu]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="pointer-events-auto flex items-center justify-between gap-3 px-4 pb-3 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 md:px-8">
          {!home && (
            <Link to="/" className="lg:hidden" aria-label="Olly Molly home">
              <Logo className="h-12 w-auto max-w-[38vw] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:h-14" />
            </Link>
          )}
          {home && <span className="lg:hidden" aria-hidden />}

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center gap-3 mix-blend-difference text-paper md:flex">
              <button
                type="button"
                onClick={() => radio.setOpen(true)}
                className="nav-link min-h-11 px-2 text-[14px] uppercase tracking-[0.16em]"
              >
                {radio.playing ? "Radio ●" : "Radio"}
              </button>
              <button
                type="button"
                onClick={() => cart.setOpen(true)}
                className="nav-link min-h-11 px-2 text-[14px] uppercase tracking-[0.16em]"
              >
                Bag{cart.count > 0 ? ` (${cart.count})` : ""}
              </button>
            </div>
            <button
              type="button"
              className={`relative z-[80] flex h-11 w-11 flex-col items-end justify-center gap-1.5 lg:hidden ${
                menu ? "text-ink" : "mix-blend-difference text-paper"
              }`}
              onClick={() => setMenu((v) => !v)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
            >
              <span
                className={`h-px w-6 bg-current transition ${menu ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px bg-current transition ${menu ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"}`}
              />
            </button>
          </div>
        </div>
      </header>

      {home ? (
        <StickyHomeLogo />
      ) : (
        <div className="pointer-events-none fixed inset-x-0 top-10 z-40 hidden justify-center pt-2 lg:flex">
          <Link to="/" className="pointer-events-auto">
            <Logo className="h-[132px] w-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]" />
          </Link>
        </div>
      )}

      <nav
        className="pointer-events-none fixed left-[max(0.75rem,3vw)] top-1/2 z-40 hidden max-w-[28vw] -translate-y-1/2 flex-col gap-3 mix-blend-difference text-paper lg:flex xl:max-w-none xl:gap-3.5"
        aria-label="Primary"
      >
        {nav.map((item) => (
          <NavLink
            key={`side-${item.to}`}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `nav-link pointer-events-auto text-[15px] uppercase tracking-[0.12em] xl:text-[17px] 2xl:text-[18px] ${
                isActive ? "is-active" : ""
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] bg-paper px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(5.75rem,calc(env(safe-area-inset-top)+4.5rem))] text-ink sm:px-5 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="mx-auto flex w-full max-w-lg flex-col gap-3 sm:gap-4">
              <Link to="/" onClick={() => setMenu(false)} className="w-fit">
                <Logo className="mb-1 h-20 w-auto max-w-[60vw] sm:h-24" />
              </Link>
              {nav.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * idx, duration: 0.6, ease }}
                >
                  <Link
                    to={item.to}
                    className="nav-link wordmark block w-fit max-w-full text-[clamp(2.35rem,11vw,3.75rem)] leading-[0.9] transition-transform duration-300 active:translate-x-2"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 flex flex-wrap gap-3 border-t border-ink/10 pt-6 sm:mt-6 sm:pt-8">
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    radio.setOpen(true);
                  }}
                  className="min-h-12 flex-1 border border-ink px-5 text-[11px] uppercase tracking-[0.22em] sm:flex-none"
                >
                  {radio.playing ? "Radio ●" : "Radio"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    cart.setOpen(true);
                  }}
                  className="min-h-12 flex-1 border border-ink px-5 text-[11px] uppercase tracking-[0.22em] sm:flex-none"
                >
                  Bag{cart.count > 0 ? ` (${cart.count})` : ""}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
