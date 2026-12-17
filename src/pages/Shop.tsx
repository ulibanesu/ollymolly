import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { products } from "../data/content";
import { TiltCard } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function Shop() {

  return (
    <div className="side-clear bg-paper pb-24 pt-[max(7rem,calc(env(safe-area-inset-top)+5.5rem))] text-ink lg:pt-[max(13rem,calc(env(safe-area-inset-top)+11rem))]">
      <Seo
        title="Shop"
        description="Official Olly Molly shop — the albums on vinyl. The Homecoming and The Monopoly of Heart."
        path="/shop"
        image="/images/covers/the-homecoming.jpg"
        imageAlt="The Homecoming album cover"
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
                availability: p.soldOut
                  ? "https://schema.org/SoldOut"
                  : "https://schema.org/InStock",
              },
            })),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
          ]),
        ]}
      />
      <div className="px-4 sm:px-5 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.32em] text-sunset">Shop</p>
        <h1 className="wordmark mt-4 text-[clamp(2.75rem,14vw,6rem)] sm:text-8xl">
          The counter
        </h1>
        <p className="serif mt-6 max-w-xl text-xl italic text-muted sm:text-2xl">
          The albums, on vinyl.
        </p>
      </div>
      <div className="mt-12 grid gap-x-5 gap-y-10 px-4 sm:mt-16 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 sm:px-5 md:px-10 lg:max-w-5xl">
          {products.map((p) => (
            <div key={p.slug}>
              <Link to={`/shop/${p.slug}`}>
                <TiltCard className="relative overflow-hidden bg-cream">
                  <img src={p.image} alt={p.title} className="aspect-square w-full object-cover" />
                  {p.soldOut && (
                    <span
                      aria-hidden
                      className="absolute left-3 top-3 bg-ink px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-paper"
                    >
                      Sold out
                    </span>
                  )}
                </TiltCard>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    {(p.soldOut || p.tag) && (
                      <p className="text-[10px] uppercase tracking-[0.22em] text-sunset">
                        {p.soldOut ? "Sold out" : p.tag}
                      </p>
                    )}
                    <h2 className="mt-1 text-sm">{p.title}</h2>
                  </div>
                  <span className={`text-sm ${p.soldOut ? "text-muted line-through" : ""}`}>
                    €{p.price}
                  </span>
                </div>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}
