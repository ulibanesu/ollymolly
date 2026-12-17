import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { releases } from "../data/content";
import { VinylDisc } from "../components/VinylDisc";
import { Magnetic, ease } from "../lib/fx";
import { useRadio } from "../lib/radio";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  isoDuration,
  listenPath,
  site,
} from "../lib/site";

export function ReleaseDetail() {
  const { slug } = useParams();
  const release = releases.find((r) => r.slug === slug);
  const radio = useRadio();

  if (!release) {
    return (
      <div className="bg-ink px-5 py-40 text-paper">
        <Seo
          title="Release not found"
          description="This Olly Molly release could not be found."
          path={`/releases/${slug ?? ""}`}
          noindex
        />
        <p>Release not found.</p>
        <Link to="/releases" className="mt-4 block text-sand">
          Back to releases
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-paper pt-[max(7rem,calc(env(safe-area-inset-top)+5.5rem))] text-ink">
      <Seo
        title={release.title}
        description={release.blurb}
        path={`/releases/${release.slug}`}
        image={release.cover}
        imageAlt={`${release.title} — ${release.type} cover art`}
        type="music.album"
        jsonLd={[
          {
            "@type": release.type === "Album" ? "MusicAlbum" : "MusicRecording",
            "@id": absoluteUrl(`/releases/${release.slug}`),
            name: release.title,
            description: release.blurb,
            image: absoluteUrl(release.cover),
            genre: release.genre,
            datePublished: release.year,
            byArtist: { "@id": `${site.url}/#artist` },
            url: absoluteUrl(`/releases/${release.slug}`),
            ...(release.links?.length
              ? { sameAs: release.links.map((link) => link.href) }
              : {}),
            ...(release.type === "Album"
              ? {
                  numTracks: release.tracks.length,
                  track: release.tracks.map((t, i) => ({
                    "@type": "MusicRecording",
                    name: t.title,
                    position: i + 1,
                    ...(isoDuration(t.time)
                      ? { duration: isoDuration(t.time) }
                      : {}),
                  })),
                }
              : isoDuration(release.tracks[0]?.time)
                ? { duration: isoDuration(release.tracks[0]?.time) }
                : {}),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Releases", path: "/releases" },
            {
              name: release.title,
              path: `/releases/${release.slug}`,
            },
          ]),
        ]}
      />
      <div className="grid md:grid-cols-2">
        <div className="overflow-hidden px-4 pb-6 sm:px-5 sm:pb-8 md:px-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease }}
            className="vinyl-featured mx-auto max-w-lg overflow-hidden pr-[8%] sm:overflow-visible sm:pr-[10%]"
          >
            <VinylDisc cover={release.cover} title={release.title} />
          </motion.div>
        </div>
        <motion.div
          className="flex flex-col justify-center px-4 py-10 sm:px-5 sm:py-12 md:px-14"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <Link
            to="/releases"
            className="text-[11px] uppercase tracking-[0.28em] text-muted"
          >
            ← Releases
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-sunset sm:mt-8">
            {release.type} · {release.date}
          </p>
          <h1 className="wordmark mt-4 text-[clamp(2.5rem,12vw,4.5rem)] sm:text-7xl">
            {release.title}
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
            {release.blurb}
          </p>
          <p className="mt-6 text-sm text-muted">
            Olly Molly · {release.genre} · Olly Molly Records
          </p>
          {release.links && release.links.length > 0 && (
            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.28em] text-sunset">
                Listen
              </p>
              <ul className="mt-4 flex max-w-md flex-wrap gap-2">
                {release.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 border border-ink px-3 py-2 text-[11px] uppercase tracking-[0.18em]"
                    >
                      {link.logo && (
                        <img
                          src={link.logo}
                          alt=""
                          className="h-5 w-5 shrink-0 object-contain"
                        />
                      )}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[11px] uppercase tracking-[0.22em]">
                <Link to={listenPath(release.slug)} className="text-sunset">
                  Share link →
                </Link>
              </p>
            </div>
          )}
          {release.slug === "bella-hadid" && (
            <Magnetic>
              <button
                type="button"
                onClick={radio.toggle}
                className="btn-shine mt-8 min-h-12 w-fit border border-ink px-6 py-3 text-[11px] uppercase tracking-[0.3em]"
              >
                {radio.playing ? "Pause" : "Play"} Bella Hadid
              </button>
            </Magnetic>
          )}
        </motion.div>
      </div>

      <section className="border-t border-ink/10 px-4 py-12 sm:px-5 sm:py-16 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-sunset">
          Tracklist
        </p>
        <ol className="mt-6 sm:mt-8">
          {release.tracks.map((t, idx) => (
            <motion.li
              key={t.n}
              className="date-row flex items-center justify-between gap-3 border-b border-ink/10 px-1 py-3.5 sm:px-2 sm:py-4"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03, duration: 0.5, ease }}
            >
              <span className="flex min-w-0 gap-4 sm:gap-6">
                <span className="shrink-0 text-muted">{t.n}</span>
                <span className="truncate">{t.title}</span>
              </span>
              {t.time && (
                <span className="shrink-0 text-sm text-muted">{t.time}</span>
              )}
            </motion.li>
          ))}
        </ol>
      </section>
    </div>
  );
}
