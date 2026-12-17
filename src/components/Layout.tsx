import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { forceUnlockBodyScroll } from "../lib/scrollLock";
import { Cart } from "./Cart";
import { CursorGlow } from "./CursorGlow";
import { Footer } from "./Footer";
import { Loader } from "./Loader";
import { Nav } from "./Nav";
import { PageWipe } from "./PageWipe";
import { Radio } from "./Radio";
import { ScrollToTop } from "./ScrollToTop";
import { SmoothScroll } from "./SmoothScroll";

export function Layout() {
  const location = useLocation();
  const home = location.pathname === "/";

  // Clear any stuck scroll lock (menu/drawer / HMR leftovers)
  useEffect(() => {
    forceUnlockBodyScroll();
  }, [location.pathname]);

  return (
    <div className={`min-h-dvh ${home ? "bg-white" : "bg-paper"}`}>
      {!home && <div className="grain" />}
      <CursorGlow />
      <SmoothScroll />
      <ScrollToTop />
      <Loader />
      <PageWipe />
      <Nav />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Radio />
      <Cart />
      <main id="main" key={location.pathname} className="page-in overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
