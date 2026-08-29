import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { artist } from "../data/content";
import { Logo } from "./Logo";

export function Footer() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <footer
      className="bg-ink px-4 py-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-paper sm:px-6 sm:py-10 md:px-10"
      role="contentinfo"
      aria-label="Site footer"
    >
      <Link to="/" className="mb-6 inline-block">
        <Logo className="h-12 w-auto max-w-[45vw] sm:h-14" />
      </Link>

      <div className="grid gap-6 text-[13px] sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
        <div>
          <h4 className="mb-2 text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Pages
          </h4>
          <ul className="space-y-1.5">
            <li>
              <Link to="/about" className="inline-flex min-h-8 items-center">
                About
              </Link>
            </li>
            <li>
              <Link to="/releases" className="inline-flex min-h-8 items-center">
                Releases
              </Link>
            </li>
            <li>
              <Link to="/shop" className="inline-flex min-h-8 items-center">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/dates" className="inline-flex min-h-8 items-center">
                Dates
              </Link>
            </li>
            <li>
              <Link to="/contact" className="inline-flex min-h-8 items-center">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Shop
          </h4>
          <ul className="space-y-1.5">
            <li>
              <Link to="/shop" className="inline-flex min-h-8 items-center">
                All
              </Link>
            </li>
            <li>
              <Link to="/shop" className="inline-flex min-h-8 items-center">
                Vinyl
              </Link>
            </li>
            <li>
              <Link to="/shop" className="inline-flex min-h-8 items-center">
                Cassette
              </Link>
            </li>
            <li>
              <Link to="/shop" className="inline-flex min-h-8 items-center">
                Apparel
              </Link>
            </li>
            <li>
              <Link to="/shop" className="inline-flex min-h-8 items-center">
                Caps
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Legal
          </h4>
          <ul className="space-y-1.5">
            <li>
              <Link to="/contact" className="inline-flex min-h-8 items-center">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="inline-flex min-h-8 items-center">
                Cookies
              </Link>
            </li>
            <li>
              <Link to="/contact" className="inline-flex min-h-8 items-center">
                Terms
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Follow
          </h4>
          <ul className="space-y-1.5">
            {artist.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <h4 className="mb-2 mt-5 text-[10px] uppercase tracking-[0.2em] text-paper/45">
            Newsletter
          </h4>
          {sent ? (
            <p className="text-[13px] text-paper/70">You’re in.</p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="flex border-b border-paper/25"
            >
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full bg-transparent py-2 text-[13px] text-paper outline-none placeholder:text-paper/35"
              />
              <button
                type="submit"
                className="min-h-9 px-1 text-[11px] uppercase tracking-[0.14em]"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </div>

      <p className="mt-8 border-t border-paper/10 pt-4 text-[10px] uppercase tracking-[0.2em] text-paper/40">
        {artist.tagline}
      </p>
    </footer>
  );
}
