import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { releases } from "../data/content";
import { absoluteUrl, breadcrumbJsonLd, listenPath, site } from "../lib/site";

export function SmartLink() {
  const { slug } = useParams();
  const release = releases.find((r) => r.slug === slug);
  const links = release?.links ?? [];
  const path = release ? listenPath(release.slug) : `/listen/${slug ?? ""}`;
  const shareUrl = absoluteUrl(path);
  const [copied, setCopied] = useState(false);
  const album = release && links.length > 0 ? release : null;

  if (!album) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-ink px-6 text-center text-paper">
        <Seo
          title="Link not found"
          description="This Olly Molly smart link could not be found."
          path={path}
          noindex
        />
        <p>This link is not on the floor.</p>
        <Link to="/releases" className="mt-6 text-sand">
          Browse releases
        </Link>
      </div>
    );
  }

  const shareTitle = `${album.title} — ${site.name}`;
  const shareText = `${album.title} by Olly Molly. Out now.`;

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(shareUrl);
      ok = true;
    } catch {
      const input = document.createElement("textarea");
      input.value = shareUrl;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      ok = document.execCommand("copy");
      input.remove();
    }
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function share() {
    if (!navigator.share) {
      await copy();
      return;
    }
    try {
      await navigator.share({
        title: shareTitle,
        text: shareText,
        url: shareUrl,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      await copy();
    }
  }

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <Seo
        title={`${album.title} — Listen`}
        description={`${album.title} by Olly Molly is out now. Stream it on Spotify, Apple Music, Beatport, TIDAL, YouTube Music, Deezer, and Amazon Music.`}
        path={path}
        image={album.cover}
        imageAlt={`${album.title} cover art`}
        type="music.album"
        jsonLd={[
          {
            "@type": "MusicAlbum",
            "@id": `${shareUrl}#album`,
            name: album.title,
            description: album.blurb,
            image: absoluteUrl(album.cover),
            genre: album.genre,
            datePublished: album.year,
            byArtist: { "@id": `${site.url}/#artist` },
            url: shareUrl,
            sameAs: links.map((link) => link.href),
            numTracks: album.tracks.length,
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: album.title, path },
          ]),
        ]}
      />
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8 sm:py-12">
        <Link to="/" className="mx-auto block w-fit">
          <img
            src="/images/brand/logo-water.png"
            alt="Olly Molly"
            className="h-16 w-auto"
          />
        </Link>

        <img
          src={album.cover}
          alt={`${album.title} cover`}
          className="mx-auto mt-8 aspect-square w-full max-w-[280px] object-cover shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        />

        <p className="mt-8 text-center text-[11px] uppercase tracking-[0.32em] text-sunset">
          Out now
        </p>
        <h1 className="wordmark mt-3 text-center text-[clamp(2.4rem,10vw,3.4rem)] leading-none">
          {album.title}
        </h1>
        <p className="mt-3 text-center text-sm text-sand">
          {site.name} · {album.type}
        </p>

        <ul className="mt-8 flex flex-col gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-14 items-center gap-3 border border-paper/15 bg-paper/[0.04] px-3 transition hover:border-paper hover:bg-paper hover:text-ink"
              >
                {link.logo ? (
                  <img
                    src={link.logo}
                    alt=""
                    className="h-8 w-8 shrink-0 object-contain"
                  />
                ) : (
                  <span className="h-8 w-8 shrink-0" />
                )}
                <span className="min-w-0 flex-1 truncate text-[13px] uppercase tracking-[0.16em]">
                  {link.label}
                </span>
                <span aria-hidden className="text-sm">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 border border-paper/15 px-4 py-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sunset">
            Share this link
          </p>
          <p className="mt-3 break-all text-sm text-sand">{shareUrl}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={copy}
              className="min-h-11 border border-paper px-4 text-[11px] uppercase tracking-[0.22em]"
            >
              {copied ? "Copied" : "Copy link"}
            </button>
            <button
              type="button"
              onClick={share}
              className="min-h-11 border border-paper/40 px-4 text-[11px] uppercase tracking-[0.22em] text-sand"
            >
              Share
            </button>
          </div>
        </div>

        <Link
          to={`/releases/${album.slug}`}
          className="mt-6 text-center text-[11px] uppercase tracking-[0.28em] text-sand"
        >
          Full release →
        </Link>
      </div>
    </div>
  );
}
