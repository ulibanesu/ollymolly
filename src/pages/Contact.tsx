import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { Seo } from "../components/Seo";
import { artist } from "../data/content";
import { VinylDisc } from "../components/VinylDisc";
import { Magnetic, ParallaxBlock, SplitInView, ease } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="side-clear bg-paper pt-[max(7rem,calc(env(safe-area-inset-top)+5.5rem))] text-ink">
      <Seo
        title="Contact"
        description={`Booking, press, and shop enquiries for Olly Molly. Write ${artist.email}.`}
        path="/contact"
        image="/images/brand/og-default.jpg"
        imageAlt="Olly Molly on stage"
        jsonLd={[
          {
            "@type": "ContactPage",
            "@id": `${absoluteUrl("/contact")}#webpage`,
            name: "Contact Olly Molly",
            url: absoluteUrl("/contact"),
            isPartOf: { "@id": `${site.url}/#website` },
            mainEntity: { "@id": `${site.url}/#organization` },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <div className="grid md:grid-cols-2">
        <div className="px-4 py-8 sm:px-5 sm:py-10 md:px-10 md:py-16">
          <p className="text-[11px] uppercase tracking-[0.32em] text-sunset">
            Contact
          </p>
          <h1 className="wordmark mt-4 text-[clamp(2.5rem,12vw,4.5rem)] sm:text-7xl">
            <SplitInView text="Write the house" />
          </h1>
          <p className="serif mt-6 max-w-md text-xl italic text-muted sm:text-2xl">
            Booking, press, shop, and everything that is not a DM.
          </p>
          <dl className="mt-10 space-y-6 text-sm sm:mt-12">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.24em] text-muted">
                Management
              </dt>
              <dd className="mt-1 break-all">
                <a href={`mailto:${artist.email}`}>{artist.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.24em] text-muted">
                Base
              </dt>
              <dd className="mt-1">{artist.origin}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.24em] text-muted">
                Label
              </dt>
              <dd className="mt-1">{artist.label}</dd>
            </div>
          </dl>
        </div>
        <div className="bg-cream px-4 py-8 sm:px-5 sm:py-10 md:px-12 md:py-16">
          {sent ? (
            <p className="serif text-3xl sm:text-4xl">Received. The house will write back.</p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-8">
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted">
                  Name
                </span>
                <input
                  required
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted">
                  Email
                </span>
                <input
                  type="email"
                  required
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted">
                  Subject
                </span>
                <select className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none">
                  <option>Booking</option>
                  <option>Press</option>
                  <option>Shop</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted">
                  Message
                </span>
                <textarea
                  required
                  rows={5}
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 outline-none"
                />
              </label>
              <Magnetic>
                <button
                  type="submit"
                  className="btn-shine min-h-12 bg-ink px-8 py-3 text-[11px] uppercase tracking-[0.3em] text-paper"
                >
                  Send
                </button>
              </Magnetic>
            </form>
          )}
        </div>
      </div>
      <div className="grid md:grid-cols-2">
        <ParallaxBlock className="h-[40svh] min-h-[240px] sm:h-[50vh]" speed={70}>
          <motion.img
            src="/images/atmosphere/stage.jpg"
            alt="Olly Molly on stage"
            className="h-full w-full object-cover"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.2, ease }}
          />
        </ParallaxBlock>
        <div className="flex items-center justify-center overflow-hidden bg-ink px-4 py-12 sm:px-10 sm:py-16">
          <div className="vinyl-featured w-full max-w-md pr-[6%] sm:pr-[8%]">
            <VinylDisc cover="/images/covers/jungle.png" title="Jungle" />
          </div>
        </div>
      </div>
    </div>
  );
}
