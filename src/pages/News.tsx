import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { news } from "../data/content";
import { ClipImage, Reveal, SplitInView, ease } from "../lib/fx";
import { useRadio } from "../lib/radio";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function News() {
  const radio = useRadio();

  return (
    <div className="side-clear bg-paper pt-[max(7rem,calc(env(safe-area-inset-top)+5.5rem))] text-ink">
      <Seo
        title="News"
        description="News from the Olly Molly house — radio, dates, releases, and shop drops."
        path="/news"
        image={news[0]?.image ?? "/images/brand/og-default.jpg"}
        imageAlt="Olly Molly news"
        type="website"
        jsonLd={[
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl("/news")}#webpage`,
            name: "Olly Molly News",
            url: absoluteUrl("/news"),
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#artist` },
            hasPart: news.map((item) => ({
              "@type": "NewsArticle",
              headline: item.title,
              description: item.excerpt,
              datePublished: item.date,
              image: absoluteUrl(item.image),
              author: { "@id": `${site.url}/#artist` },
              publisher: { "@id": `${site.url}/#organization` },
            })),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "News", path: "/news" },
          ]),
        ]}
      />
      <header className="px-4 pb-10 sm:px-5 sm:pb-12 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.32em] text-sunset">News</p>
        <h1 className="wordmark mt-4 text-[clamp(2.5rem,12vw,6rem)] sm:text-8xl">
          <SplitInView text="From the house" />
        </h1>
      </header>
      <div>
        {news.map((item, idx) => (
          <motion.article
            key={item.slug}
            className="grid border-t border-ink/10 md:grid-cols-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, delay: idx * 0.04, ease }}
          >
            <ClipImage
              src={item.image}
              className="h-[55vw] min-h-[220px] max-h-[360px] md:col-span-5 md:h-full md:max-h-none"
            />
            <Reveal className="px-4 py-10 sm:px-5 sm:py-12 md:col-span-7 md:px-14 md:py-16" delay={0.08}>
              <p className="text-[11px] uppercase tracking-[0.28em] text-sunset">
                {item.kicker} · {item.date}
              </p>
              <h2 className="serif mt-4 text-[clamp(1.5rem,5vw,3rem)] leading-tight sm:text-5xl">
                {item.title}
              </h2>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                {item.body}
              </p>
              <div className="mt-8">
                {item.slug === "radio-bella-hadid" ? (
                  <button
                    type="button"
                    onClick={() => radio.setOpen(true)}
                    className="min-h-11 text-[11px] uppercase tracking-[0.28em]"
                  >
                    {item.cta} →
                  </button>
                ) : (
                  <Link
                    to={item.href ?? "/"}
                    className="inline-flex min-h-11 items-center text-[11px] uppercase tracking-[0.28em]"
                  >
                    {item.cta} →
                  </Link>
                )}
              </div>
            </Reveal>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
