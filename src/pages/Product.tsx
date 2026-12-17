import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { products } from "../data/content";
import { useCart } from "../lib/cart";
import { Magnetic, TiltCard, ease } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function Product() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { add } = useCart();

  if (!product) {
    return (
      <div className="side-clear bg-paper px-5 py-40 text-ink">
        <Seo
          title="Product not found"
          description="This Olly Molly shop item could not be found."
          path={`/shop/${slug ?? ""}`}
          noindex
        />
        <p>Piece not found.</p>
        <Link to="/shop" className="mt-4 block">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="side-clear bg-paper pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] text-ink lg:pt-[max(14rem,calc(env(safe-area-inset-top)+12rem))]">
      <Seo
        title={product.title}
        description={product.description}
        path={`/shop/${product.slug}`}
        image={product.image}
        imageAlt={product.title}
        type="product"
        jsonLd={[
          {
            "@type": "Product",
            "@id": absoluteUrl(`/shop/${product.slug}`),
            name: product.title,
            description: product.description,
            image: absoluteUrl(product.image),
            sku: product.slug,
            brand: { "@type": "Brand", name: "Olly Molly" },
            category: product.category,
            offers: {
              "@type": "Offer",
              url: absoluteUrl(`/shop/${product.slug}`),
              priceCurrency: "EUR",
              price: String(product.price),
              availability: product.soldOut
                ? "https://schema.org/SoldOut"
                : "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
              seller: { "@id": `${site.url}/#organization` },
            },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: product.title, path: `/shop/${product.slug}` },
          ]),
        ]}
      />
      <div className="grid items-center lg:grid-cols-2">
        <div className="min-w-0 overflow-hidden bg-cream">
          <TiltCard>
            <motion.img
              src={product.image}
              alt={product.title}
              className="w-full"
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease }}
            />
          </TiltCard>
        </div>
        <motion.div
          className="@container flex min-w-0 flex-col justify-center px-4 py-10 sm:px-5 sm:py-14 md:px-10 lg:px-12 xl:px-16"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          <Link
            to="/shop"
            className="text-[11px] uppercase tracking-[0.28em] text-muted"
          >
            ← Shop
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-sunset sm:mt-8">
            {product.category}
            {product.soldOut ? " · Sold out" : product.tag ? ` · ${product.tag}` : ""}
          </p>
          <h1 className="serif mt-4 max-w-full text-balance text-[clamp(1.75rem,8cqi,3rem)] leading-tight">
            {product.title}
          </h1>
          <p className={`mt-4 text-xl ${product.soldOut ? "text-muted line-through" : ""}`}>
            €{product.price}
          </p>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-muted sm:leading-8">
            {product.description}
          </p>
          {product.soldOut ? (
            <button
              type="button"
              disabled
              className="mt-8 min-h-12 w-full cursor-not-allowed border border-ink/20 px-8 py-3 text-[11px] uppercase tracking-[0.3em] text-muted sm:mt-10 sm:w-fit"
            >
              Sold out
            </button>
          ) : (
            <Magnetic>
              <button
                type="button"
                onClick={() => add(product.slug)}
                className="btn-shine mt-8 min-h-12 w-full bg-ink px-8 py-3 text-[11px] uppercase tracking-[0.3em] text-paper sm:mt-10 sm:w-fit"
              >
                Add to bag
              </button>
            </Magnetic>
          )}
        </motion.div>
      </div>
    </div>
  );
}
