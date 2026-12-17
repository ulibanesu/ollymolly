import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { VinylDisc } from "../components/VinylDisc";
import { releases } from "../data/content";
import { Reveal, SplitInView } from "../lib/fx";
import { absoluteUrl, breadcrumbJsonLd, site } from "../lib/site";

export function Releases() {
  return (
    <div className="side-clear bg-ink px-4 pb-24 pt-[max(7rem,calc(env(safe-area-inset-top)+5.5rem))] text-paper sm:px-5 md:px-10">
      <Seo
        title="Releases"
        description="Olly Molly Records catalogue — albums and singles. Deep house with global sounds. The Homecoming, Habibi, Bella Hadid, The Monopoly of Heart, and more."
        path="/releases"
        image="/images/covers/tmoh.png"
        imageAlt="The Monopoly of Heart album cover"
        jsonLd={[
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl("/releases")}#webpage`,
            name: "Olly Molly Releases",
            url: absoluteUrl("/releases"),
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#artist` },
            hasPart: releases.map((r) => ({
              "@type": r.type === "Album" ? "MusicAlbum" : "MusicRecording",
              name: r.title,
              url: absoluteUrl(`/releases/${r.slug}`),
              image: absoluteUrl(r.cover),
              genre: r.genre,
              byArtist: { "@id": `${site.url}/#artist` },
            })),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Releases", path: "/releases" },
          ]),
        ]}
      />
      <img
        src="/images/brand/logo-water.png"
        alt="Olly Molly"
        className="mb-6 h-20 w-auto max-w-[55vw] sm:mb-8 sm:h-24 md:h-32"
      />
      <p className="text-[11px] uppercase tracking-[0.32em] text-peach">
        Olly Molly Records
      </p>
      <h1 className="wordmark mt-4 text-[clamp(2.75rem,14vw,6rem)] sm:text-8xl">
        <SplitInView text="Releases" />
      </h1>
      <p className="serif mt-6 max-w-xl text-xl italic text-sand sm:text-2xl lg:max-w-[min(36rem,calc(50vw-12rem))]">
        Deep house with global sounds. Tap a sleeve — the disc comes out.
      </p>
      <div className="mt-12 grid gap-x-4 gap-y-12 sm:mt-16 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-20 lg:grid-cols-3">
        {releases.map((r, idx) => (
          <Reveal key={r.slug} delay={idx * 0.07}>
            <Link
              to={`/releases/${r.slug}`}
              className="group block overflow-hidden pr-[10%] sm:overflow-visible sm:pr-[18%]"
            >
              <VinylDisc cover={r.cover} title={r.title} />
              <div className="mt-5 flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-sand">
                    {r.type} · {r.date}
                  </p>
                  <h2 className="mt-1 text-lg leading-snug sm:text-2xl">
                    {r.title}
                  </h2>
                </div>
                <span className="shrink-0 pt-5 text-[10px] uppercase tracking-[0.2em] text-muted sm:pt-6 sm:text-[11px]">
                  {r.genre}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
