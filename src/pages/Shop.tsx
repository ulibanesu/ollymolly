import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { products } from "../data/content";
import { Magnetic, SplitInView, TiltCard, ease } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

const filters = ["All", "Vinyl", "Cassette", "Apparel", "Object"] as const;

export function Shop() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = useMemo(
    () =>
      filter === "All" ? products : products.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <div className="bg-paper pb-24 pt-[max(7rem,calc(env(safe-area-inset-top)+5.5rem))] text-ink">
      <Seo
        title="Shop"
        description="Official Olly Molly shop — vinyl, cassettes, apparel, caps, and prints. Limited runs from the house."
        path="/shop"
        image="/images/shop/merch-4.png"
        imageAlt="Olly Molly merch lifestyle shot"
        jsonLd={[
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl("/shop")}#webpage`,
            name: "Olly Molly Shop",
            url: absoluteUrl("/shop"),
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#organization` },
            hasPart: products.map((p) => ({
              "@type": "Product",
              name: p.title,
              url: absoluteUrl(`/shop/${p.slug}`),
              image: absoluteUrl(p.image),
              offers: {
                "@type": "Offer",
                priceCurrency: "EUR",
                price: String(p.price),
                availability: "https://schema.org/InStock",
              },
            })),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
          ]),
        ]}
      />
      <div className="mb-8 grid grid-cols-2 gap-px bg-ink/10 sm:mb-10 sm:grid-cols-3 md:grid-cols-5">
        {[
          "/images/shop/merch-4.png",
          "/images/shop/merch-2.png",
          "/images/shop/merch-3.png",
          "/images/shop/merch-1.png",
          "/images/shop/merch-5.png",
        ].map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`aspect-[4/5] w-full object-cover sm:aspect-square ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
            loading="lazy"
          />
        ))}
      </div>
      <div className="flex flex-col justify-between gap-8 px-4 sm:px-5 md:flex-row md:items-end md:px-10">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.32em] text-sunset">Shop</p>
          <h1 className="wordmark mt-4 text-[clamp(2.75rem,14vw,6rem)] sm:text-8xl">
            <SplitInView text="The counter" />
          </h1>
        </div>
        <div className="-mx-4 flex gap-1 overflow-x-auto overscroll-x-contain px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] text-[11px] uppercase tracking-[0.2em] sm:mx-0 sm:flex-wrap sm:gap-4 sm:overflow-visible sm:px-0 sm:tracking-[0.24em] [&::-webkit-scrollbar]:hidden">
          {filters.map((f) => (
            <Magnetic key={f}>
              <button
                type="button"
                onClick={() => setFilter(f)}
                className={`min-h-11 shrink-0 px-3 ${f === filter ? "text-ink" : "text-muted"}`}
              >
                {f}
              </button>
            </Magnetic>
          ))}
        </div>
      </div>
      <motion.div
        layout
        className="mt-12 grid gap-x-5 gap-y-10 px-4 sm:mt-16 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 sm:px-5 md:px-10 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45, ease }}
            >
              <Link to={`/shop/${p.slug}`}>
                <TiltCard className="overflow-hidden bg-cream">
                  <img src={p.image} alt={p.title} className="aspect-square w-full object-cover" />
                </TiltCard>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    {p.tag && (
                      <p className="text-[10px] uppercase tracking-[0.22em] text-sunset">
                        {p.tag}
                      </p>
                    )}
                    <h2 className="mt-1 text-sm">{p.title}</h2>
                  </div>
                  <span className="text-sm">€{p.price}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
