import { Link, useLocation } from "react-router-dom";
import { Seo } from "../components/Seo";

export function NotFound() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center bg-paper px-5 py-28 text-center text-ink">
      <Seo
        title="Page not found"
        description="This Olly Molly page does not exist. Head home for releases, shop, dates, and radio."
        path={pathname || "/404"}
        noindex
      />
      <p className="text-[11px] uppercase tracking-[0.32em] text-sunset">404</p>
      <h1 className="wordmark mt-4 text-5xl sm:text-7xl">Lost the drop</h1>
      <p className="serif mt-6 max-w-md text-xl italic text-muted">
        This page is not on the floor. Try releases, shop, or dates.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="min-h-12 bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.28em] text-paper"
        >
          Home
        </Link>
        <Link
          to="/releases"
          className="min-h-12 border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.28em]"
        >
          Releases
        </Link>
        <Link
          to="/shop"
          className="min-h-12 border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.28em]"
        >
          Shop
        </Link>
      </div>
    </div>
  );
}
