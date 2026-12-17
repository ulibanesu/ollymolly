import { motion } from "framer-motion";
import { Seo } from "../components/Seo";
import { dates } from "../data/content";
import { SplitInView, ease } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function Dates() {
  return (
    <div className="side-clear bg-paper text-ink">
      <Seo
        title="Dates"
        description="Olly Molly tour dates and selected rooms for 2026 — Ibiza, London, Paris, and more. Save the date. Get loose."
        path="/dates"
        image="/images/atmosphere/tour.jpg"
        imageAlt="Olly Molly on the road"
        jsonLd={[
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl("/dates")}#webpage`,
            name: "Olly Molly Dates",
            url: absoluteUrl("/dates"),
            isPartOf: { "@id": `${site.url}/#website` },
            mainEntity: {
              "@type": "ItemList",
              name: "Olly Molly tour dates",
              numberOfItems: dates.length,
              itemListElement: dates.map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "MusicEvent",
                  name: `Olly Molly — ${d.city}`,
                  startDate: `${d.year}-${monthToNum(d.month)}-${String(d.day).padStart(2, "0")}`,
                  eventStatus: "https://schema.org/EventScheduled",
                  eventAttendanceMode:
                    "https://schema.org/OfflineEventAttendanceMode",
                  location: {
                    "@type": "Place",
                    name: d.venue,
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: d.city,
                      addressCountry: d.country,
                    },
                  },
                  performer: { "@id": `${site.url}/#artist` },
                  image: absoluteUrl(d.image),
                  offers: {
                    "@type": "Offer",
                    availability:
                      d.status === "Sold out"
                        ? "https://schema.org/SoldOut"
                        : d.status === "Soon"
                          ? "https://schema.org/PreOrder"
                          : "https://schema.org/InStock",
                  },
                },
              })),
            },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Dates", path: "/dates" },
          ]),
        ]}
      />
      <section className="relative h-[48svh] min-h-[280px] overflow-hidden sm:h-[56vh] sm:min-h-[420px]">
        <img
          src="/images/atmosphere/tour.jpg"
          alt="Olly Molly on the road"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-ink/20 to-ink/40" />
        <header className="absolute inset-x-0 bottom-0 px-4 pb-8 pt-[max(5rem,env(safe-area-inset-top))] sm:px-5 sm:pb-12 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.32em] text-peach">Dates</p>
          <h1 className="wordmark mt-4 text-[clamp(2.75rem,14vw,6rem)] text-paper sm:text-8xl">
            <SplitInView text="Dates" />
          </h1>
          <p className="serif mt-4 max-w-xl text-lg italic text-paper/80 sm:mt-6 sm:text-2xl">
            Selected rooms for 2026. Save the date. Get loose.
          </p>
        </header>
      </section>
      <ul>
        {dates.map((d, idx) => (
          <motion.li
            key={d.id}
            className="date-row grid items-center gap-4 border-t border-ink/10 px-4 py-6 sm:gap-5 sm:px-5 sm:py-8 md:grid-cols-12 md:px-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05, duration: 0.7, ease }}
          >
            <div className="md:col-span-2">
              <img
                src={d.image}
                alt=""
                className="mb-3 aspect-square w-16 object-cover sm:mb-4 sm:w-20 md:mb-0 md:w-24"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-2">
              <p className="wordmark text-4xl leading-none sm:text-5xl">{d.day}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.22em] opacity-60">
                {d.weekday} {d.month} {d.year}
              </p>
            </div>
            <div className="md:col-span-5">
              <h2 className="text-xl sm:text-2xl md:text-3xl">{d.city}</h2>
              <p className="mt-1 text-sm opacity-60 sm:text-base">
                {d.venue}, {d.country}
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <span
                className={`inline-block border px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] ${
                  d.status === "Sold out" ? "border-current/20 opacity-50" : "border-current"
                }`}
              >
                {d.status}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
      <p className="px-4 py-12 text-sm text-muted sm:px-5 sm:py-16 md:px-10">
        Booking and press via{" "}
        <a href="mailto:mgmt@ollymollymusic.com" className="underline">
          mgmt@ollymollymusic.com
        </a>
        .
      </p>
    </div>
  );
}

function monthToNum(month: string): string {
  const map: Record<string, string> = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };
  return map[month] ?? "01";
}
